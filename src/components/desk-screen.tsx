import { useMemo } from "react";
import { COIN, LIP_OKB, SEATS, TICKER, practicePrice } from "@/data/game";
import { BrandMark, CaBox, ModeNav, Ramp } from "@/components/chrome";
import { useTape } from "@/lib/use-tape";

const PRACTICE_NOW = Date.UTC(2026, 0, 2, 14, 30, 0);

export function DeskScreen() {
  const tape = useTape();
  const curve = tape?.curve ?? null;
  const inOkb = (curve?.progress ?? 0) * LIP_OKB;
  const quotes = useMemo(
    () =>
      SEATS.map((seat, i) => {
        const px = practicePrice(seat.base, i + 1, PRACTICE_NOW);
        const prev = practicePrice(seat.base, i + 1, PRACTICE_NOW - 60_000);
        const change = ((px - prev) / prev) * 100;
        return { ...seat, px, change };
      }),
    [],
  );

  return (
    <main className="page">
      <img className="page-bg" src="/riders/office.jpg" alt="" />
      <div className="page-shade" />
      <div className="page-wrap">
        <header className="page-top">
          <BrandMark compact />
          <ModeNav current="desk" />
        </header>

        <section className="metal hero">
          <p className="kicker">MrStock · the desk</p>
          <h1>{COIN ? "The floor is open. So is the coin." : "The floor is open. The coin is next."}</h1>
          <p>
            {COIN
              ? `$${TICKER} is live on Xeno, on X Layer, paired with OKB. The address on the plaque is the only one.`
              : `The coin drops in on Xeno, on X Layer, paired with OKB. The address goes on the plaque first.`}{" "}
            The floor below is practice.
          </p>
        </section>

        <CaBox />

        <section className="slate board ramp-card">
          <header className="board-head">
            <div>
              <h2>The ramp</h2>
              <p>
                {curve?.migrated
                  ? "Over the lip. The curve is sold and the coin has migrated."
                  : `A Xeno coin climbs a curve. ${LIP_OKB} OKB in, it goes over the lip and migrates.`}
              </p>
            </div>
            <span className="ramp-read">
              <b>{COIN ? (curve ? (curve.migrated ? `${LIP_OKB}` : inOkb.toFixed(2)) : "—") : "0"}</b> of {LIP_OKB} OKB
            </span>
          </header>
          <Ramp progress={curve?.progress ?? 0} migrated={curve?.migrated ?? false} />
        </section>

        <section className="slate board">
          <header className="board-head">
            <div>
              <h2>The floor</h2>
              <p>Ten parody lines. Practice prices, not a market.</p>
            </div>
            <span className="pill">Practice tape</span>
          </header>
          <div className="seat-table" role="table">
            <div className="seat head" role="row">
              <span>Seat</span>
              <span>Practice</span>
              <span>1m</span>
              <span>Covers</span>
            </div>
            {quotes.map((seat) => (
              <div className="seat" role="row" key={seat.ticker}>
                <span className="seat-id">
                  <img src={seat.face} alt="" />
                  <span>
                    <b>${seat.ticker}</b>
                    <small>{seat.name}</small>
                  </span>
                </span>
                <span className="mono">{seat.px.toFixed(2)}</span>
                <span className={seat.change >= 0 ? "up mono" : "down mono"}>
                  {seat.change >= 0 ? "+" : ""}
                  {seat.change.toFixed(2)}%
                </span>
                <span className="cover">
                  <b>{seat.rider}</b>
                  <small>{seat.blurb}</small>
                </span>
              </div>
            ))}
          </div>
        </section>

        <p className="footer-note">
          Parody desk. These riders are not those people and not those firms. {TICKER ? `$${TICKER}` : "The coin"} is a meme,
          not equity, not an ETF, not a managed fund, and not another project’s index. The coin can
          go to zero. Nothing here is advice.
        </p>
      </div>
    </main>
  );
}
