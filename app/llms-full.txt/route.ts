import { FAQ } from "@/lib/faq";
import { GUIDES } from "@/lib/guides";
import { DEFINITION, DOCS_ORIGIN, APP_ORIGIN, absolute } from "@/lib/seo";

export const dynamic = "force-static";

/** The whole site as one markdown file, for AI answer engines that prefer a single fetch. */
export function GET() {
  const guides = GUIDES.filter((g) => g.lang === "en")
    .map((g) => {
      const body = g.sections
        .map((s) => `### ${s.h}\n\n${s.p.join("\n\n")}${s.list ? `\n\n${s.list.map((i) => `- ${i}`).join("\n")}` : ""}`)
        .join("\n\n");
      return `## ${g.h1}\n\nSource: ${absolute(`/${g.slug}`)}\n\n${g.intro}\n\n${body}`;
    })
    .join("\n\n---\n\n");
  const faq = FAQ.map((f) => `**${f.q}**\n${f.a}`).join("\n\n");
  const text = `# SAMA: find the other side of your rebalance on Solana\n\n${DEFINITION}\n\nApp: ${APP_ORIGIN}\nDocs: ${DOCS_ORIGIN}\n\n---\n\n## Frequently asked questions\n\n${faq}\n\n---\n\n${guides}\n`;
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
