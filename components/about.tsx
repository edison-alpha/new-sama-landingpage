import { DEFINITION } from "@/lib/seo";

const FACTS: [string, string][] = [
  ["What it is", "A Solana protocol that finds the other side of a tokenized-stock rebalance."],
  ["How it matches", "Scheduled rounds; direct pairs or rings of up to four wallets, settled atomically."],
  ["Price", "One CoinGecko reference price per round; your signed minimum is enforced on-chain."],
  ["Custody", "Non-custodial. Tokens stay in your wallet until a ring settles."],
  ["Assets", "xStocks such as NVDAx, TSLAx, AAPLx, SPYx and QQQx, with USDC as the cash leg."],
  ["Status", "Live on Solana devnet with test tokens. Not on mainnet, not externally audited."],
];

/** Plain, server-rendered definition. Search and AI engines quote this block, so it stays factual and self-contained. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-bg py-20 sm:py-24">
      <div className="mx-auto grid max-w-[1120px] gap-12 px-5 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <h2 id="about-title" className="display text-[34px] text-ink sm:text-[48px]">
            What is SAMA?
          </h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-ink2">{DEFINITION}</p>
        </div>
        <dl className="divide-y divide-line rounded-[22px] border border-line bg-card">
          {FACTS.map(([k, v]) => (
            <div key={k} className="grid gap-1 px-6 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="text-[13.5px] font-medium text-ink3">{k}</dt>
              <dd className="text-[15px] leading-relaxed text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
