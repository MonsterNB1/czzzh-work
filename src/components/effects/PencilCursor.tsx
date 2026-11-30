"use client";

import { useEffect, useRef } from "react";

/**
 * E2 — 白色手绘笔光标。
 * 笔尖精准压在指针上，笔身朝右下延伸，方向和普通鼠标指针一致（尖在左上）；
 * 移动时笔身顺着横向速度再偏一点，按下时笔尖压纸。
 * 只在「有精确指针 + 没开减弱动效」的设备上接管，触屏一律用原来的手指。
 */
const BASE_TILT = 135;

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
    let painted = false;

    const paint = () => {
      raf = 0;
      // 轻微跟随延迟，笔走得比指针慢半拍，像被手拖着
      x += (px - x) * 0.22;
      y += (py - y) * 0.22;
      // 横向速度决定笔身摆头，停下来回到 24°
      const vx = px - lastX;
      lastX = px;
      tilt += (Math.max(-8, Math.min(8, vx * 0.45)) - tilt) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${(BASE_TILT + tilt).toFixed(2)}deg)`;

      if (Math.abs(px - x) > 0.2 || Math.abs(py - y) > 0.2 || Math.abs(tilt) > 0.05) {
        raf = window.requestAnimationFrame(paint);
      }
    };

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!painted) {
        el.dataset.visible = "true";
        painted = true;
      }
      if (!raf) raf = window.requestAnimationFrame(paint);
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
      <svg viewBox="0 0 28 28" width="42" height="42" fill="none">
        {/* 笔杆：白纸色、墨线勾边，边缘故意有点歪 */}
        <path
          d="M9.6 3.2 L18.2 2.6 L19.4 15.6 L10.6 16.2 Z"
          fill="#fdfcf7"
          stroke="#2b2b2b"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* 侧面一道灰，让白色有体积 */}
        <path d="M16.6 2.8 L18.2 2.6 L19.4 15.6 L17.8 15.7 Z" fill="#e6e0cf" />
        {/* 红色笔帽圈 */}
        <path
          d="M9.5 4.9 L18.1 4.3 L18.3 6.6 L9.7 7.2 Z"
          fill="#d9303a"
          stroke="#2b2b2b"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* 削出的木尖 */}
        <path
          d="M10.6 16.2 L19.4 15.6 L14.4 25.6 Z"
          fill="#f3e6cd"
          stroke="#2b2b2b"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* 墨芯 */}
        <path d="M12.7 21.4 L16.2 21.1 L14.4 25.6 Z" fill="#2b2b2b" />
      </svg>
    </span>
  );
}
