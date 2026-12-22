import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import ShareCard from "./ShareCard";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "分享卡",
    description: "czzzh 蔡振昊作品集的动态分享卡：薄荷绿打字机、微微晃动的纸页与缓慢滑动的金属指针。",
    path: "/share",
  }),
  robots: { index: false, follow: false },
};

export default function SharePage() {
  return <ShareCard />;
}