import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DesignRoom from "@/components/DesignRoom";
import IdentityRoom from "@/components/IdentityRoom";
import { designs } from "@/data/designs";
import { SITE_URL, SITE_DESC, SHARE_IMAGE, SHARE_IMAGE_SIZE } from "@/lib/site";

// pages are fully static once params resolve; let the navigation wait for the slug
export const instant = false;

export function generateStaticParams() {
  return Object.keys(designs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = designs[slug];
  if (!work) return {};
  const desc = work.desc ?? SITE_DESC;
  const image = work.cover ?? SHARE_IMAGE;
  return {
    title: work.title,
    description: desc,
    openGraph: {
      type: "article",
      siteName: "czzzh",
      locale: "zh_CN",
      url: `${SITE_URL}/works/design/${work.slug}`,
      title: `${work.title} · czzzh`,
      description: desc,
      images: work.cover
        ? [{ url: image, alt: work.title }]
        : [{ url: image, ...SHARE_IMAGE_SIZE, alt: work.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${work.title} · czzzh`,
      description: desc,
      images: [image],
    },
  };
}

export default async function DesignDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = designs[slug];
  if (!work) notFound();
  // 个人 IP 搭建：整页是原生 DOM 长页（元素拆开直接排），不走图版灯箱那一套
  if (work.slug === "identity") return <IdentityRoom work={work} />;
  return <DesignRoom work={work} />;
}
