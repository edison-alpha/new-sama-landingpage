import { FAQ } from "@/lib/faq";
import { APP_ORIGIN, BRAND, DEFINITION, GITHUB_URL, DOCS_ORIGIN, HOME_DESCRIPTION, KEYWORDS, SITE_URL, SUPPORT_EMAIL, absolute } from "@/lib/seo";

/** schema.org graph for the home page: organization, website, the app itself and the FAQ. */
export function homeSchema() {
  const org = `${SITE_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: BRAND,
        alternateName: ["SAMA Finance", "SAMA Solana", "samafi"],
        url: SITE_URL,
        logo: absolute("/brand/sama-mark-orange.svg"),
        email: SUPPORT_EMAIL,
        sameAs: [GITHUB_URL, DOCS_ORIGIN, APP_ORIGIN],
        slogan: "Find the other side of your rebalance",
        description: DEFINITION,
        knowsAbout: [
          "Portfolio rebalancing",
          "Solana",
          "Tokenized stocks",
          "xStocks",
          "Peer-to-peer swaps",
          "Batch auctions",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND,
        description: HOME_DESCRIPTION,
        publisher: { "@id": org },
        inLanguage: ["en", "id"],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#app`,
        name: "SAMA",
        alternateName: "SAMA Solana portfolio rebalancer",
        applicationCategory: "FinanceApplication",
        applicationSubCategory: "Portfolio rebalancing",
        operatingSystem: "Web",
        url: APP_ORIGIN,
        installUrl: APP_ORIGIN,
        softwareHelp: DOCS_ORIGIN,
        description: DEFINITION,
        keywords: KEYWORDS.slice(0, 40).join(", "),
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@id": org },
        featureList: [
          "Solana portfolio rebalancing with tolerance bands",
          "Swap one tokenized stock for another with one signature",
          "Wallet-to-wallet matching at one reference price",
          "Atomic ring settlement between up to four wallets",
          "Non-custodial: tokens stay in your wallet",
          "AI portfolio assistant that cannot sign or trade",
          "TypeScript SDK and public Explorer",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
