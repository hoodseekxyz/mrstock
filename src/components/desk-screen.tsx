import { useMemo } from "react";
import { SEATS, TICKER, practicePrice } from "@/data/game";
import { BrandMark, CaBox, ModeNav } from "@/components/chrome";

const PRACTICE_NOW = Date.UTC(2026, 0, 2, 14, 30, 0);

export function DeskScreen() {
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
          <h1>The floor is open. The coin is not.</h1>
          <p>
            ${TICKER} is not live. It launches on Pons, on Robinhood Chain. What a trade costs goes on the
            rules page before the address goes on the plaque. Until then this is a skate shop with a trading floor in it.
          </p>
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
              <span>Weight</span>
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
                <span className="mono">—</span>
                <span className="cover">
                  <b>{seat.rider}</b>
                  <small>{seat.blurb}</small>
                </span>
              </div>
            ))}
          </div>
        </section>

        <CaBox />

        <p className="footer-note">
          Parody desk. These riders are not those people and not those firms. ${TICKER} is a meme,
          not equity, not an ETF, not a managed fund, and not another project’s index. The coin can
          go to zero. Nothing here is advice.
        </p>
      </div>
    </main>
  );
}
