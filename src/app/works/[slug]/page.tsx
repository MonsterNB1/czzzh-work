import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WorkRoom, { type Work } from "@/components/WorkRoom";
import WorkWall from "@/components/WorkWall";
import WorkGallery from "@/components/WorkGallery";
import { works, type WorkData } from "@/data/works";
import { SITE_URL } from "@/lib/site";

// pages are fully static once params resolve; let the navigation wait for the slug
export const instant = false;

export function generateStaticParams() {
  return Object.keys(works).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const found = works[slug];
  if (!found) return {};
  const desc = found.desc;
  return {
    title: found.title,
    description: desc,
    openGraph: {
      type: "article",
      siteName: "czzzh",
      locale: "zh_CN",
      url: `${SITE_URL}/works/${found.slug}`,
      title: `${found.title} · czzzh`,
      description: desc,
      images: [{ url: found.cover, alt: found.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${found.title} · czzzh`,
      description: desc,
      images: [found.cover],
    },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const found: WorkData | undefined = works[slug];
  if (!found) notFound();
  const work: Work = found;

  // a series published elsewhere has no clip to put in the TV: hang the covers instead
  if (found?.wall) return <WorkWall work={found} />;

  // a project that only exists as stills gets a wall of prints
  if (found?.gallery) return <WorkGallery work={found} />;

  return <WorkRoom work={work} />;
}
