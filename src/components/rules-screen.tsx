import { COIN, LIP_OKB, SEATS } from "@/data/game";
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
            MrStock is a skate-shop character select in front of a meme coin.{" "}
            {COIN
              ? "The coin is live on Xeno, on X Layer, paired with OKB. The address on the plaque below is the only one."
              : "The coin opens on Xeno, on X Layer, paired with OKB. Until an address is on the plaque below, there is no coin."}
          </p>
        </section>

        <CaBox />

        <article className="slate rule">
          <h2>1 · The ramp</h2>
          <p>
            You buy with OKB, and OKB is also the gas on X Layer. The coin starts on a Xeno curve. At {LIP_OKB} OKB the
            curve is sold and the coin migrates. The meter on the desk reads that from the chain.
          </p>
        </article>

        <article className="slate rule">
          <h2>2 · The earlier coins</h2>
          <p>
            Two $MRSTOCK contracts went up in October 2026, one on Long and one on LetsCash. One $PROTRADER went up on
            Pons on 30 December 2026. All three are on Robinhood Chain and all three are retired. None of them turns
            into the coin on this page. Please do not buy them.
          </p>
        </article>

        <article className="slate rule">
          <h2>3 · The floor</h2>
          <p>
            Ten lines on the desk — {SEATS.map((s) => s.ticker).join(", ")} — are the riders’ parody tape. Practice
            prices. Not a live index, not seats you are owed.
          </p>
        </article>

        <article className="slate rule">
          <h2>4 · What this is not</h2>
          <ul className="rule-list">
            <li>Not Tony Hawk, not those investors, not those banks. Parody names, original riders.</li>
            <li>Not OKX, not X Layer, not Xeno. We only launch there.</li>
            <li>Not a fund, not an ETF, not a share. One meme.</li>
            <li>Not advice. You can lose the entire position.</li>
          </ul>
        </article>
      </div>
    </main>
  );
}
