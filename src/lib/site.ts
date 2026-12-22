import type { Metadata } from "next";

export const SITE_URL = "https://www.czzzh.work";
export const SITE_NAME = "czzzh — 蔡振昊作品集";
export const SITE_DESC = "蔡振昊 — 动画 / 设计 / 后期 / AIGC 作品集";
export const SHARE_IMAGE = "/assets/og/share-card.jpg";
export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

/** metadata for a plain page: browser title follows the root template, share card is the site default */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} · czzzh`;
  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: "czzzh",
      locale: "zh_CN",
      url: `${SITE_URL}${path}`,
      title: fullTitle,
      description,
      images: [{ url: SHARE_IMAGE, ...SHARE_IMAGE_SIZE, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
  };
}