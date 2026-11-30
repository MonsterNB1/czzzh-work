"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * C2 — 分层视差 + 速度倾斜。
 * 纸面跟着滚动速度轻微 skewY：往下滑时上沿往后倒，停手会自己回正。
 * 同时给首页的贴纸层写入 --plx-a / --plx-b，两层用不同系数上下错动。
 * 全部走 rAF + CSS 变量，不触发 React 重渲染。
 */
export default function ScrollSkew() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    let layer: HTMLElement | null = null;
    let last = 0;
    let target = 0;
    let current = 0;
    let raf = 0;
    let lastT = performance.now();

    const paper = () => document.querySelector<HTMLElement>(".sheet-paper");
    const top = () => {
      const sheet = paper();
      return sheet && sheet.scrollHeight > sheet.clientHeight + 4 ? sheet.scrollTop : window.scrollY;
    };

    const find = () => {
      layer = document.querySelector<HTMLElement>(".skew-layer");
      last = top();
      lastT = performance.now();
    };

    const paint = () => {
      raf = 0;
      current += (target - current) * 0.18;
      target *= 0.92; // 没有新的滚动事件时，速度自己衰减回 0
      const skew = Math.max(-2.4, Math.min(2.4, -current * 0.55));
      if (!layer) layer = document.querySelector<HTMLElement>(".skew-layer");
      if (layer) layer.style.setProperty("--skew", `${skew.toFixed(2)}deg`);
      if (Math.abs(current) > 0.04 || Math.abs(target) > 0.04) {
        raf = window.requestAnimationFrame(paint);
      } else {
        current = 0;
        if (layer) layer.style.setProperty("--skew", "0deg");
      }
    };

    const kick = () => {
      if (!raf) raf = window.requestAnimationFrame(paint);
    };

    const onScroll = () => {
      const now = performance.now();
      const y = top();
      const dy = y - last;
      const dt = Math.max(4, now - lastT) / 16;
      last = y;
      lastT = now;
      target = Math.max(-4.2, Math.min(4.2, dy / dt));
      kick();
    };

    const onHomeScroll = () => {
      const y = window.scrollY;
      root.style.setProperty("--plx-a", `${(-y * 0.05).toFixed(1)}px`);
      root.style.setProperty("--plx-b", `${(-y * 0.11).toFixed(1)}px`);
    };

    find();
    if (pathname === "/") onHomeScroll();

    // capture 监听：纸面自己的滚动不会冒到 window，这样两种容器都能收到
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    if (pathname === "/") window.addEventListener("scroll", onHomeScroll, { passive: true });

    const relayout = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      target = current = 0;
      find();
    };
    window.addEventListener("resize", relayout);
    const timer = window.setTimeout(relayout, 500);

    return () => {
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("scroll", onHomeScroll);
      window.removeEventListener("resize", relayout);
      window.clearTimeout(timer);
      if (raf) window.cancelAnimationFrame(raf);
      root.style.removeProperty("--plx-a");
      root.style.removeProperty("--plx-b");
      if (layer) layer.style.removeProperty("--skew");
    };
  }, [pathname]);

  return null;
}
