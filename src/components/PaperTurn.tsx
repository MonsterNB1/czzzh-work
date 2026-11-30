"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

/**
 * 换页时不再压黑场：一张纸从桌面上抬起，露出下面的新页面。
 * 只在路由真正变化时播，首次进入不响。
 */
export default function PaperTurn() {
  const pathname = usePathname();
  const first = useRef(true);
  const [turn, setTurn] = useState(false);

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setTurn(true);
    const timer = window.setTimeout(() => setTurn(false), 700);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!turn) return null;

  return (
    <div
      key={pathname}
      aria-hidden="true"
      className="paper-lift fixed inset-0 z-[9998] pointer-events-none"
    />
  );
}
