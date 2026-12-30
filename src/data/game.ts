/** Empty until the coin opens. Set it together with COIN. */
export const TICKER = "OKBOARD";
/** The coin on Xeno, X Layer. Empty until it opens; every text on the site follows it. */
export const COIN = "0x8A9CeceE18F7AF10d55E19e1B5e5b85776162bA1";
/** Where the Xeno curve ends and the coin migrates. */
export const LIP_OKB = 60;

export function xenoUrl(address: string): string {
  return `https://xeno.cash/token/${address}`;
}

export function tokenUrl(address: string): string {
  return `https://web3.okx.com/explorer/x-layer/evm/address/${address}`;
}

export type Stat = { label: string; value: number };

export type Trader = {
  id: string;
  name: string;
  code: string;
  photo: string;
  face: string;
  signature: string;
  stance: "GOOFY" | "REGULAR";
  bio: string;
  line: string;
  /** The move only this rider has. */
  special: string;
  stats: Stat[];
};

const STATS = [
  "Market vision",
  "Risk tolerance",
  "Technical analysis",
  "Fundamentals",
  "Hang time",
  "Portfolio diversity",
  "Leverage",
  "Discipline",
  "Chaos",
] as const;

function stats(values: number[]): Stat[] {
  return STATS.map((label, i) => ({ label, value: values[i] ?? 0 }));
}

export const TRADERS: Trader[] = [
  {
    id: "bear",
    name: "Bear Stearns",
    code: "BRS-001",
    photo: "/riders/bear-jump.jpg",
    face: "/riders/bear-face.jpg?v=frame",
    signature: "Bear Stearns",
    stance: "REGULAR",
    bio: "Lives for the next trade. If there's a loophole, he'll find it, leverage it, and double it. Discipline is for other people. It worked yesterday, it'll work again.",
    line: "Loophole. Leverage. Double. Next trade.",
    special: "Triple-leverage Burnside",
    stats: stats([8, 9, 6, 5, 4, 3, 9, 2, 8]),
  },
  {
    id: "tony",
    name: "Tony Stock",
    code: "TST-001",
    photo: "/riders/tony.jpg?v=frame",
    face: "/riders/tony-face.jpg?v=frame",
    signature: "Tony Stock",
    stance: "GOOFY",
    bio: "Wall Street legend. Markets, maneuvers, and massive returns. Tony Stock blends precision, risk and creativity like no one else. Numbers are just another line to ride.",
    line: "Numbers are just another line. Drop in.",
    special: "60 OKB lip stall",
    stats: stats([7, 5, 6, 4, 8, 5, 3, 6, 7]),
  },
  {
    id: "ray",
    name: "Ray D'Ollie-O",
    code: "RDO-013",
    photo: "/riders/ray.jpg?v=frame",
    face: "/riders/ray-face.jpg?v=frame",
    signature: "Ray D'Ollie-O",
    stance: "REGULAR",
    bio: "Has a principle for every trick and a 400-page explanation for every fall. Before he drops in, everyone must agree on what a ramp is.",
    line: "Agree on the ramp. Then we drop.",
    special: "Principled gas grind",
    stats: stats([8, 4, 5, 9, 6, 8, 3, 9, 2]),
  },
  {
    id: "warren",
    name: "Warren Shreddit",
    code: "WSR-011",
    photo: "/riders/warren.jpg?v=frame",
    face: "/riders/warren-face.jpg?v=frame",
    signature: "Warren Shreddit",
    stance: "GOOFY",
    bio: "Half trader, half shredder. Finds alpha in unexpected places. Same lines on a mountain or a chart — discipline, flow, and conviction. Warren Shreddit believes the best trades (and runs) come from thinking differently.",
    line: "Think differently. Then push.",
    special: "21M forever hold",
    stats: stats([9, 3, 4, 8, 5, 7, 2, 9, 3]),
  },
  {
    id: "wolf",
    name: "Wolf of Wall Ride",
    code: "WWR-007",
    photo: "/riders/wolf.jpg?v=frame",
    face: "/riders/wolf-face.jpg?v=frame",
    signature: "Wolf of Wall Ride",
    stance: "REGULAR",
    bio: "Part trader, part skater, all momentum. The Wolf of Wall Ride turns volatility into a playground. He sees markets like spots — lines everywhere, opportunity in motion. Buy low, pop high, never stop rolling.",
    line: "Street, Mr. Stock. Big doll. One shot, big doll. Level one. Blockbusters up.",
    special: "One-second wallride",
    stats: stats([6, 8, 5, 3, 9, 4, 8, 3, 9]),
  },
];

export type Seat = {
  ticker: string;
  name: string;
  rider: string;
  face: string;
  base: number;
  blurb: string;
};

export const SEATS: Seat[] = [
  {
    ticker: "SIXTY",
    name: "The lip",
    rider: "Tony Stock",
    face: "/riders/tony-face.jpg?v=frame",
    base: 456.7,
    blurb: "Sixty OKB to the top of the ramp. Everyone stares at it.",
  },
  {
    ticker: "ONESEC",
    name: "The one-second block",
    rider: "Wolf of Wall Ride",
    face: "/riders/wolf-face.jpg?v=frame",
    base: 142.36,
    blurb: "X Layer lands a block about every second. Blink and you missed the trick.",
  },
  {
    ticker: "GASGRIND",
    name: "Gas grind",
    rider: "Ray D'Ollie-O",
    face: "/riders/ray-face.jpg?v=frame",
    base: 356.78,
    blurb: "Every push on X Layer costs a little OKB. Ray wants that in writing.",
  },
  {
    ticker: "BURNSIDE",
    name: "The big burn",
    rider: "Bear Stearns",
    face: "/riders/bear-face.jpg?v=frame",
    base: 18.4,
    blurb: "65 million OKB gone in one go. Bear calls that a warm-up.",
  },
  {
    ticker: "CAP21",
    name: "Twenty-one million",
    rider: "Tony Stock",
    face: "/riders/tony-face.jpg?v=frame",
    base: 88.2,
    blurb: "That is all the OKB there will ever be. No more decks get pressed.",
  },
  {
    ticker: "BEARPUT",
    name: "The briefcase",
    rider: "Bear Stearns",
    face: "/riders/bear-face.jpg?v=frame",
    base: 64.5,
    blurb: "Loophole, leverage, the other side of the ramp.",
  },
  {
    ticker: "SHRED",
    name: "Unexpected alpha",
    rider: "Warren Shreddit",
    face: "/riders/warren-face.jpg?v=frame",
    base: 27.15,
    blurb: "Same line on a mountain or a chart. Think differently.",
  },
  {
    ticker: "WOLFR",
    name: "Never stop rolling",
    rider: "Wolf of Wall Ride",
    face: "/riders/wolf-face.jpg?v=frame",
    base: 33.9,
    blurb: "Buy low, pop high. Level one. Blockbusters up.",
  },
  {
    ticker: "TONY",
    name: "Goofy line",
    rider: "Tony Stock",
    face: "/riders/tony-face.jpg?v=frame",
    base: 12.48,
    blurb: "Numbers are a line. Ride it regular or goofy.",
  },
  {
    ticker: "BLOCK",
    name: "Level one",
    rider: "Warren Shreddit",
    face: "/riders/warren-face.jpg?v=frame",
    base: 9.71,
    blurb: "One shot, big doll. The seat that pays for the clip.",
  },
];

export function oppositeStance(stance: "GOOFY" | "REGULAR"): "GOOFY" | "REGULAR" {
  return stance === "GOOFY" ? "REGULAR" : "GOOFY";
}

export function practicePrice(base: number, seed: number, now: number): number {
  const t = now / 1000;
  const wave = Math.sin(t / 16 + seed) * 0.018 + Math.sin(t / 4.2 + seed * 1.7) * 0.006;
  return base * (1 + wave);
}

export function formatUsd(n: number): string {
  if (n >= 1000) {
    return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  }
  if (n >= 1) {
    return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
  }
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 4 });
}

export function formatNum(n: number): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: 0 });
}
