import type { Metadata } from "next";
import { Poppins, Noto_Sans_SC } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import PaperClicks from "@/components/PaperClicks";
import PaperTurn from "@/components/PaperTurn";
import CanvasNotice from "@/components/CanvasNotice";
import { SITE_URL, SITE_NAME, SITE_DESC, SHARE_IMAGE, SHARE_IMAGE_SIZE } from "@/lib/site";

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
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s · czzzh",
  },
  description: SITE_DESC,
  openGraph: {
    type: "website",
    siteName: "czzzh",
    locale: "zh_CN",
    url: SITE_URL,
    title: SITE_NAME,
    description: SITE_DESC,
    images: [{ url: SHARE_IMAGE, ...SHARE_IMAGE_SIZE, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESC,
    images: [SHARE_IMAGE],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-CN"
      className={`${poppins.variable} ${notoSc.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f5f1e6] text-[#2b2b2b]">
        <Navbar />
        <PaperClicks />
        <PaperTurn />
        <main className="flex-1">{children}</main>
        <CanvasNotice />
      </body>
    </html>
  );
}
