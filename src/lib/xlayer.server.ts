import { keccak_256 } from "@noble/hashes/sha3.js";

const RPCS = ["https://rpc.xlayer.tech", "https://xlayerrpc.okx.com"];
const OKX = "https://www.okx.com/api/v5/market";
const XENO_HOOK = "0xe6962A9523Ae386C231B195892F0C6CD478AE8Ec";
const POOL_MANAGER = "0x360E68faCcca8cA495c1B759Fd9EEe466db9FB32";

export type Tape = {
  okb: { last: number; change: number } | null;
  day: number[];
  weeks: { t: number; close: number }[];
  block: number | null;
  gasGwei: number | null;
  curve: { progress: number; migrated: boolean } | null;
};

const utf8 = (s: string) => new TextEncoder().encode(s);
const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
const bytes = (h: string) => Uint8Array.from(h.match(/../g) ?? [], (x) => parseInt(x, 16));
const selector = (sig: string) => hex(keccak_256(utf8(sig))).slice(0, 8);
const word = (data: string, i: number) => BigInt("0x" + data.slice(2 + i * 64, 2 + (i + 1) * 64));
const signed = (v: bigint) => Number(BigInt.asIntN(256, v));

async function getJson(url: string, init?: RequestInit): Promise<unknown> {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

async function rpc(method: string, params: unknown[]): Promise<string> {
  let last: unknown;
  for (const url of RPCS) {
    try {
      const out = (await getJson(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
      })) as { result?: string };
      if (typeof out.result === "string") return out.result;
      last = new Error("no result");
    } catch (e) {
      last = e;
    }
  }
  throw last;
}

const call = (to: string, data: string) => rpc("eth_call", [{ to, data }, "latest"]);

async function okx(path: string): Promise<string[][] | Record<string, string>[]> {
  const out = (await getJson(`${OKX}/${path}`)) as { code: string; data: string[][] };
  if (out.code !== "0" || !out.data?.length) throw new Error("okx");
  return out.data;
}

/** How much of the Xeno curve is filled, by OKB in: 0 at the start tick, 1 at the lip. */
export async function readCurve(token: string): Promise<Tape["curve"]> {
  const arg = token.slice(2).toLowerCase().padStart(64, "0");
  const launch = await call(XENO_HOOK, "0x" + selector("launchOf(address)") + arg);
  const quote = word(launch, 0);
  const start = signed(word(launch, 3));
  const target = signed(word(launch, 4));
  if (word(launch, 5) === 1n) return { progress: 1, migrated: true };
  const key = await call(XENO_HOOK, "0x" + selector("poolKeyOf(address)") + arg);
  const poolId = keccak_256(bytes(key.slice(2, 2 + 64 * 5)));
  const slot = keccak_256(bytes(hex(poolId) + "6".padStart(64, "0")));
  const slot0 = BigInt(await call(POOL_MANAGER, "0x" + selector("extsload(bytes32)") + hex(slot)));
  const sqrt = Number(slot0 & ((1n << 160n) - 1n)) / 2 ** 96;
  // OKB in the range is L·Δ(1/√P) when OKB is currency0 and L·Δ√P when it is currency1.
  const quoteIsFirst = quote === word(key, 0);
  const at = (s: number) => (quoteIsFirst ? 1 / s : s);
  const a = at(1.0001 ** (start / 2));
  const b = at(1.0001 ** (target / 2));
  const progress = (at(sqrt) - a) / (b - a);
  return { progress: Math.min(1, Math.max(0, progress)), migrated: false };
}

const orNull = <T,>(p: Promise<T>) => p.catch(() => null);

export async function readTape(token: string): Promise<Tape> {
  const [ticker, day, weeks, block, gas, curve] = await Promise.all([
    orNull(okx("ticker?instId=OKB-USDT")),
    orNull(okx("candles?instId=OKB-USDT&bar=1H&limit=24")),
    orNull(okx("candles?instId=OKB-USDT&bar=1Wutc&limit=26")),
    orNull(rpc("eth_blockNumber", [])),
    orNull(rpc("eth_gasPrice", [])),
    token ? orNull(readCurve(token)) : null,
  ]);
  const t = ticker?.[0] as Record<string, string> | undefined;
  const last = Number(t?.last);
  const open = Number(t?.open24h);
  return {
    okb: last > 0 && open > 0 ? { last, change: (last / open - 1) * 100 } : null,
    day: ((day ?? []) as string[][]).map((c) => Number(c[4])).reverse(),
    weeks: ((weeks ?? []) as string[][]).map((c) => ({ t: Number(c[0]), close: Number(c[4]) })).reverse(),
    block: block ? Number(block) : null,
    gasGwei: gas ? Number(gas) / 1e9 : null,
    curve,
  };
}
