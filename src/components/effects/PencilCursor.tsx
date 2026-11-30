"use client";

import { useEffect, useRef } from "react";

/**
 * E2 — 铅笔光标。
 * 只在「有精确指针 + 没开减弱动效」的设备上接管，触屏/低配一律不出现，
 * 所以手机上看到的是原来的手指，不会有半截铅笔跟着。
 * 笔尖始终压在指针坐标上，笔身按移动速度轻微摆头；按下时笔尖压纸。
 */
export default function PencilCursor() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    const el = ref.current;
    if (!el) return;

    let px = window.innerWidth / 2;
    let py = window.innerHeight / 2;
    let x = px;
    let y = py;
    let tilt = 0;
    let lastX = px;
    let raf = 0;
    let idle = 0;

    const paint = () => {
      raf = 0;
      // 轻微跟随延迟，笔走得比指针慢半拍，像被手拖着
      x += (px - x) * 0.22;
      y += (py - y) * 0.22;
      // 横向速度决定笔身倾斜，停下来会自己回正
      const vx = px - lastX;
      lastX = px;
      tilt += (Math.max(-9, Math.min(9, vx * 0.5)) - tilt) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;

      if (Math.abs(px - x) > 0.2 || Math.abs(py - y) > 0.2 || Math.abs(tilt) > 0.05) {
        raf = window.requestAnimationFrame(paint);
      } else {
        idle = 0;
      }
    };

    const kick = () => {
      if (!raf) raf = window.requestAnimationFrame(paint);
    };

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (idle === 0) {
        el.dataset.visible = "true";
        idle = 1;
      }
      kick();
    };
    const onLeave = () => {
      el.dataset.visible = "false";
    };
    const onDown = () => el.classList.add("pencil-tip__press");
    const onUp = () => el.classList.remove("pencil-tip__press");

    el.dataset.visible = "false";
    document.documentElement.classList.add("pencil-on");
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      document.documentElement.classList.remove("pencil-on");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <span ref={ref} className="pencil-tip" aria-hidden="true">
      <svg viewBox="0 0 26 26" width="26" height="26" fill="none">
        {/* 笔杆 */}
        <path d="M9 2.5h8v13.2H9z" fill="#f3c356" stroke="#2b2b2b" strokeWidth="1" strokeLinejoin="round" />
        <path d="M9 2.5h3.4v13.2H9z" fill="#e9a93c" stroke="#2b2b2b" strokeWidth="1" strokeLinejoin="round" />
        {/* 橡皮头 */}
        <path d="M9 2.5h8v2.6H9z" fill="#e5797f" stroke="#2b2b2b" strokeWidth="1" strokeLinejoin="round" />
        {/* 削出的木尖 */}
        <path d="M9 15.7h8L13 24 9 15.7z" fill="#f0d3a4" stroke="#2b2b2b" strokeWidth="1" strokeLinejoin="round" />
        {/* 石墨尖 */}
        <path d="M11.6 20.2h2.8L13 24z" fill="#2b2b2b" />
      </svg>
    </span>
  );
}
