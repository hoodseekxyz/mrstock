import { TICKER } from "@/data/game";
import { BrandMark, CaBox, ModeNav } from "@/components/chrome";

export function RulesScreen() {
  return (
    <main className="page">
      <img className="page-bg" src="/riders/office.jpg" alt="" />
      <div className="page-shade" />
      <div className="page-wrap rules">
        <header className="page-top">
          <BrandMark compact />
          <ModeNav current="rules" />
        </header>

        <section className="metal hero">
          <p className="kicker">House rules</p>
          <h1>Read this before you drop in.</h1>
          <p>
            MrStock is a skate-shop character select in front of a meme coin. The coin is not live.
            It launches on Pons, on Robinhood Chain. What a trade costs and who gets it go up here
            before the address does.
          </p>
        </section>

        <CaBox />

        <article className="slate rule">
          <h2>1 · The earlier coins</h2>
          <p>
            Two ${TICKER} contracts went up in October 2026, one on Long and one on LetsCash. Both
            are retired. We do not use them, and the next coin has nothing to do with them. Please
            do not buy either one.
          </p>
        </article>

        <article className="slate rule">
          <h2>2 · The floor</h2>
          <p>
            Ten lines on the desk — SPYLINE, NASPOP, DOWOLLIE, VIXKICK, BULLRUN, BEARPUT, SHRED,
            WOLFR, TONY, BLOCK — are the riders’ parody tape. Practice prices. Not a copy of any live index, not seats you are owed.
          </p>
        </article>

        <article className="slate rule">
          <h2>3 · What this is not</h2>
          <ul className="rule-list">
            <li>Not Tony Hawk, not those investors, not those banks. Parody names, original riders.</li>
            <li>Not a fund, not an ETF, not a share. One meme.</li>
            <li>Not advice. You can lose the entire position.</li>
          </ul>
        </article>
      </div>
    </main>
  );
}
