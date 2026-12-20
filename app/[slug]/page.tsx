import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuidePage } from "@/components/guide-page";
import { GUIDES, guideBySlug } from "@/lib/guides";
import { BRAND, absolute } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return {};
  const url = absolute(`/${guide.slug}`);
  return {
    title: { absolute: `${guide.title} | ${BRAND}` },
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: guide.title,
      description: guide.description,
      siteName: BRAND,
      locale: guide.lang === "id" ? "id_ID" : "en_US",
    },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.description },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();
  return <GuidePage guide={guide} />;
}
