import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { COIN, xenoUrl, tokenUrl } from "@/data/game";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "brand brand-compact" : "brand"} aria-label="Tony Stock Pro Trader">
      <div className="brand-oval">
        <span className="brand-top">Tony Stock</span>
        <span className="brand-bot">Pro Trader</span>
        <svg className="brand-line" viewBox="0 0 220 40" aria-hidden="true">
          <path d="M6 30 C 28 28, 40 16, 62 18 S 96 6, 118 14 S 160 8, 206 12" />
          <path d="M176 10 L208 6 L196 18" className="brand-arrow" />
        </svg>
      </div>
    </div>
  );
}

export function ModeNav({ current }: { current: "ride" | "desk" | "rules" }) {
  const items = [
    { id: "ride" as const, to: "/", label: "Ride" },
    { id: "desk" as const, to: "/desk", label: "Desk" },
    { id: "rules" as const, to: "/rules", label: "Rules" },
  ];
  return (
    <nav className="mode-nav" aria-label="Sections">
      {items.map((item) => (
        <Link
          key={item.id}
          to={item.to}
          className={item.id === current ? "mode-link on" : "mode-link"}
          aria-current={item.id === current ? "page" : undefined}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function CaBox({ tone = "metal" }: { tone?: "metal" | "inset" }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className={tone === "metal" ? "metal ca-box" : "ca-box inset"} aria-label="Coin contract">
      <span className="ca-label">CA</span>
      {COIN ? (
        <>
          <button
            type="button"
            className="ca-soon ca-addr"
            onClick={() => {
              navigator.clipboard.writeText(COIN).then(
                () => setCopied(true),
                () => setCopied(false),
              );
            }}
          >
            {copied ? "Copied" : COIN}
          </button>
          <a className="ca-x" href={xenoUrl(COIN)} target="_blank" rel="noreferrer">
            Xeno
          </a>
          <a className="ca-x" href={tokenUrl(COIN)} target="_blank" rel="noreferrer">
            Explorer
          </a>
        </>
      ) : (
        <span className="ca-soon">Not live on Xeno yet. Any address you see is not ours.</span>
      )}
      <span className="ca-x">X: soon</span>
    </div>
  );
}

export function GlobeMark() {
  return (
    <svg className="globe" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="15" />
      <ellipse cx="24" cy="24" rx="6.5" ry="15" />
      <path d="M9 24h30M11 17h26M11 31h26" />
    </svg>
  );
}

export function Spark({ values }: { values: number[] }) {
  if (values.length < 2) return <svg className="spark" viewBox="0 0 120 32" aria-hidden="true" />;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(1, max - min);
  const d = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * 120;
      const y = 28 - ((v - min) / span) * 24;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg className="spark" viewBox="0 0 120 32" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function Meter({ value }: { value: number }) {
  return (
    <span className="meter" aria-label={`${value} of 10`}>
      {Array.from({ length: 10 }, (_, i) => {
        let tone = "off";
        if (i < value) {
          const t = i / 9;
          tone = t < 0.45 ? "blue" : t < 0.72 ? "gold" : "go";
        }
        return <i key={i} className={tone} />;
      })}
    </span>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Twenty-six weekly closes of OKB. */
export function OkbChart({ weeks }: { weeks: { t: number; close: number }[] }) {
  const closes = weeks.map((w) => w.close);
  const ready = closes.length > 1;
  const low = ready ? Math.floor(Math.min(...closes) / 10) * 10 : 0;
  const high = ready ? Math.ceil(Math.max(...closes) / 10) * 10 : 1;
  const line = closes
    .map((v, i) => {
      const x = (i / (closes.length - 1)) * 200;
      const y = 92 - ((v - low) / (high - low || 1)) * 84;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
  const months = weeks
    .map((w) => new Date(w.t).getUTCMonth())
    .filter((m, i, all) => i === 0 || m !== all[i - 1])
    .slice(-6);
  return (
    <>
      <p className="chart-title">
        <span>OKB / USDT</span>
        <span>26 weeks</span>
      </p>
      <div className="chart-plot">
        <svg
          className="mini-chart"
          viewBox="0 0 200 100"
          preserveAspectRatio="none"
          role="img"
          aria-label="OKB price, last 26 weeks"
        >
          {[8, 36, 64, 92].map((y) => (
            <line key={y} x1="0" y1={y} x2="200" y2={y} className="grid" />
          ))}
          {ready ? (
            <>
              <path d={`${line} L200 100 L0 100 Z`} className="area" />
              <path d={line} className="line" vectorEffect="non-scaling-stroke" />
            </>
          ) : null}
        </svg>
        {ready ? (
          <div className="chart-axis" aria-hidden="true">
            <span>${high}</span>
            <span>${low}</span>
          </div>
        ) : null}
      </div>
      <div className="chart-months">
        {months.map((m) => (
          <span key={m}>{MONTHS[m]}</span>
        ))}
      </div>
    </>
  );
}

/** The Xeno curve drawn as what it is: a quarter pipe. Progress is OKB in, from the pool itself. */
export function Ramp({ progress, migrated }: { progress: number; migrated: boolean }) {
  // Quarter circle, centre (330, 20), radius 200, from the flat (330, 220) up to the lip (530, 20).
  const p = migrated ? 1 : progress;
  const FLAT = 210;
  const total = FLAT + (Math.PI / 2) * 200;
  const run = p * total;
  const onFlat = run <= FLAT;
  const a = onFlat ? 0 : (run - FLAT) / 200;
  const x = onFlat ? 120 + run : 330 + 200 * Math.sin(a);
  const y = onFlat ? 220 : 20 + 200 * Math.cos(a);
  const deg = (-a * 180) / Math.PI;
  return (
    <svg className="ramp" viewBox="0 0 640 262" role="img" aria-label={`${(p * 100).toFixed(1)}% of the way to the lip`}>
      <defs>
        <linearGradient id="ramp-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5f8fa" />
          <stop offset="0.5" stopColor="#d5dee5" />
          <stop offset="1" stopColor="#8f9ca6" />
        </linearGradient>
      </defs>
      <path d="M40 220 H330 A200 200 0 0 0 530 20 H610 V252 H40 Z" fill="url(#ramp-steel)" />
      <path d="M120 220 H330 A200 200 0 0 0 530 20" fill="none" stroke="#121418" strokeOpacity="0.35" strokeWidth="6" />
      <path
        d="M120 220 H330 A200 200 0 0 0 530 20"
        fill="none"
        stroke="#127a45"
        strokeWidth="6"
        pathLength={1}
        strokeDasharray={`${p} 1`}
      />
      <circle cx="530" cy="20" r="8" fill="#e2b43a" stroke="#121418" strokeWidth="3" />
      <text x="548" y="52" className="ramp-ink">Lip</text>
      <text x="548" y="78" className="ramp-ink big">60 OKB</text>
      <text x="52" y="244" className="ramp-ink">Drop in</text>
      <g transform={`translate(${x} ${y}) rotate(${deg})`}>
        <circle cx="-16" cy="-9" r="6" fill="#e23b3b" />
        <circle cx="16" cy="-9" r="6" fill="#e23b3b" />
        <path d="M-34 -26 Q-30 -18 -22 -18 H22 Q30 -18 34 -26" fill="none" stroke="#f4f1e8" strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  );
}
