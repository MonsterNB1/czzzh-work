import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "作品",
  description: "蔡振昊的作品：动画、设计、视频、AIGC 四个栏目，从短片、PV 到宣发物料与设定。",
  path: "/works",
});

export default function WorksLayout({ children }: { children: React.ReactNode }) {
  return children;
}