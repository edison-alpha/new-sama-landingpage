import Link from "next/link";
import { GUIDES } from "@/lib/guides";

/** Server-rendered link block: gives every guide an internal link from the home page and gives crawlers real text. */
export function Guides() {
  const en = GUIDES.filter((g) => g.lang === "en");
  const id = GUIDES.filter((g) => g.lang === "id");
  return (
    <section id="guides" aria-labelledby="guides-title" className="scroll-mt-24 bg-bg pb-28 pt-4">
      <div className="mx-auto max-w-[1120px] px-5">
        <h2 id="guides-title" className="display text-[34px] text-ink sm:text-[48px]">
          Guides to rebalancing
          <br />
          tokenized stocks on Solana.
        </h2>
        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-ink2">
          How Solana portfolio rebalancing works, what bands and drift mean, and how SAMA swaps xStocks such as NVDAx,
          TSLAx and SPYx wallet to wallet.
        </p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {en.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/${g.slug}`}
                className="block h-full rounded-[20px] border border-line bg-card p-6 transition-colors hover:border-ac/40"
              >
                <span className="text-[12.5px] font-medium text-ink3">{g.kicker}</span>
                <span className="mt-2 block text-[18px] font-medium leading-snug tracking-[-0.025em] text-ink">{g.h1}</span>
                <span className="mt-2 block text-[14px] leading-relaxed text-ink2">{g.description}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[14.5px] text-ink3">
          Bahasa Indonesia:{" "}
          {id.map((g) => (
            <Link key={g.slug} href={`/${g.slug}`} lang="id" className="text-ink2 underline underline-offset-4 hover:text-ink">
              {g.h1}
            </Link>
          ))}
        </p>
      </div>
    </section>
  );
}
