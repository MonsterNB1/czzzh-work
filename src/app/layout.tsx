import type { Metadata } from "next";
import { Poppins, Noto_Sans_SC } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import PaperClicks from "@/components/PaperClicks";
import PaperTurn from "@/components/PaperTurn";

// Latin / geometric sans — Poppins
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-poppins",
});

// Chinese — Noto Sans SC (Source Han Sans)
const notoSc = Noto_Sans_SC({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-sc",
});

export const metadata: Metadata = {
  title: {
    default: "czzzh — 蔡振昊作品集",
    template: "%s · czzzh",
  },
  description: "蔡振昊 — 动画 / 设计 / 后期 / AIGC 作品集",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-CN"
      className={`${poppins.variable} ${notoSc.variable} h-full antialiased`}
    >
      <head>
        {/* the notebook faces carry most of the text — start them early */}
        <link
          rel="preload"
          href="/fonts/smileysans.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/mengqi-cp.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#f5f1e6] text-[#2b2b2b]">
        <Navbar />
        <PaperClicks />
        <PaperTurn />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
