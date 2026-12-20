import Link from "next/link";
import { JsonLd } from "@/components/jsonld";
import { GUIDES, guideBySlug, type Guide } from "@/lib/guides";
import { APP_ORIGIN, BRAND, DOCS_ORIGIN, SITE_URL, UPDATED, absolute } from "@/lib/seo";

/** A static, server-rendered guide: plain HTML that crawlers read in full. */
export function GuidePage({ guide }: { guide: Guide }) {
  const url = absolute(`/${guide.slug}`);
  const related = guide.related.map(guideBySlug).filter((g): g is Guide => Boolean(g));
  const id = guide.lang === "id";

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.h1,
      description: guide.description,
      inLanguage: guide.lang,
      datePublished: UPDATED,
      dateModified: UPDATED,
      mainEntityOfPage: url,
      keywords: guide.keywords.join(", "),
      author: { "@type": "Organization", name: BRAND, url: SITE_URL },
      publisher: {
        "@type": "Organization",
        name: BRAND,
        logo: { "@type": "ImageObject", url: absolute("/brand/sama-mark-orange.svg") },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: BRAND, item: SITE_URL },
        { "@type": "ListItem", position: 2, name: guide.kicker, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: guide.lang,
      mainEntity: guide.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-[820px] items-center justify-between px-5">
          <Link href="/" aria-label="SAMA home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/sama-logo-color-on-dark.svg" alt="SAMA" className="h-[22px] w-auto" />
          </Link>
          <a
            href={APP_ORIGIN}
            className="inline-flex h-10 items-center rounded-full bg-ac px-5 text-[14px] font-semibold text-white transition-colors hover:bg-acdeep"
          >
            {id ? "Buka aplikasi" : "Launch app"}
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[820px] px-5 pb-24 pt-14 sm:pt-20">
        <nav aria-label="Breadcrumb" className="text-[13.5px] text-ink3">
          <Link href="/" className="hover:text-ink">
            {BRAND}
          </Link>
          <span className="px-2">/</span>
          <span>{guide.kicker}</span>
        </nav>

        <article lang={guide.lang}>
          <h1 className="display mt-5 text-[38px] text-ink sm:text-[56px]">{guide.h1}</h1>
          <div className="mt-6 rounded-[20px] border border-ac/30 bg-acsoft p-6">
            <p className="text-[12.5px] font-semibold uppercase tracking-wide text-acdeep">{id ? "Jawaban singkat" : "Short answer"}</p>
            <p className="mt-2 text-[18px] leading-relaxed text-ink">{guide.intro}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={APP_ORIGIN}
              className="inline-flex h-12 items-center rounded-full bg-ac px-6 text-[15px] font-semibold text-white transition-colors hover:bg-acdeep"
            >
              {id ? "Coba SAMA di devnet" : "Try SAMA on devnet"}
            </a>
            <a
              href={DOCS_ORIGIN}
              className="inline-flex h-12 items-center rounded-full border border-line px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-wash"
            >
              {id ? "Baca dokumentasi" : "Read the docs"}
            </a>
          </div>

          {guide.sections.map((s) => (
            <section key={s.h} className="mt-14">
              <h2 className="text-[26px] font-medium tracking-[-0.03em] text-ink sm:text-[30px]">{s.h}</h2>
              {s.p.map((t) => (
                <p key={t} className="mt-4 text-[16.5px] leading-[1.75] text-ink2">
                  {t}
                </p>
              ))}
              {s.list && (
                <ul className="mt-4 list-disc space-y-2.5 pl-6 text-[16.5px] leading-[1.7] text-ink2 marker:text-ac">
                  {s.list.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="mt-16">
            <h2 className="text-[26px] font-medium tracking-[-0.03em] text-ink sm:text-[30px]">
              {id ? "Pertanyaan umum" : "Frequently asked questions"}
            </h2>
            <dl className="mt-6 space-y-3">
              {guide.faq.map((f) => (
                <div key={f.q} className="rounded-[20px] border border-line bg-card p-6">
                  <dt className="text-[17px] font-medium tracking-[-0.02em] text-ink">{f.q}</dt>
                  <dd className="mt-2 text-[15.5px] leading-relaxed text-ink2">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        </article>

        <aside className="mt-16 border-t border-line pt-10">
          <h2 className="text-[15px] font-medium text-ink3">{id ? "Baca juga" : "Keep reading"}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/${r.slug}`}
                  className="block h-full rounded-[18px] border border-line bg-card p-5 text-[15.5px] font-medium leading-snug tracking-[-0.02em] text-ink transition-colors hover:border-ac/40"
                >
                  {r.h1}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[13.5px] leading-relaxed text-ink3">
            <Link href="/" className="underline underline-offset-4 hover:text-ink">
              SAMA
            </Link>{" "}
            {id
              ? "berjalan di Solana devnet. Token di sana adalah token uji tanpa nilai pasar. Konten ini bukan nasihat investasi."
              : "runs on Solana devnet. Tokens there are test tokens with no market value. Nothing here is investment advice."}
          </p>
        </aside>
      </main>
    </>
  );
}

export { GUIDES };
