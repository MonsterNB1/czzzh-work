"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

/**
 * D — 换页转场。
 * 章节之间（首页 ↔ 作品 ↔ 关于 ↔ 联系）：本子合上——两片纸从两侧朝中缝合拢，
 * 压出一道折痕，再重新打开，落回新的一页。
 * 章节内部（作品列表 → 项目详情）：保留原来那张纸被抬起来的老动作，
 * 不重复第三套语汇。
 * 首次进入不响。
 */
export default function PaperTurn() {
  const pathname = usePathname();
  const first = useRef(true);
  const prev = useRef<string>("");
  const [mode, setMode] = useState<"lift" | "close" | null>(null);

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      prev.current = pathname;
      return;
    }

    const section = (p: string) => p.split("/")[1] ?? "";
    const closing = section(pathname) !== section(prev.current);
    prev.current = pathname;

    setMode(closing ? "close" : "lift");
    const timer = window.setTimeout(() => setMode(null), closing ? 700 : 520);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!mode) return null;

  if (mode === "close") {
    return (
      <div key={pathname} aria-hidden="true" className="book-close">
        <span className="book-close__side book-close__side--left" />
        <span className="book-close__side book-close__side--right" />
        <span className="book-close__spine" />
      </div>
    );
  }

  return (
    <div
      key={pathname}
      aria-hidden="true"
      className="paper-lift fixed inset-0 z-[9998] pointer-events-none"
    />
  );
}
