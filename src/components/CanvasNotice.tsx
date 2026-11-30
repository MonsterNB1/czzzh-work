"use client";

import { useEffect, useState } from "react";

const DISMISS_KEY = "czzzh-canvas-notice-v1";

/** 只认两种版式：电脑横屏、手机竖屏。其余尺寸都弹提示。 */
const isSupported = (w: number, h: number) =>
  (w >= 1024 && w > h) || (w < 600 && h > w);

export default function CanvasNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(DISMISS_KEY) === "off") return;
    } catch {}

    const check = () =>
      setShow(!isSupported(window.innerWidth, window.innerHeight));

    check();
    window.addEventListener("resize", check);
    window.addEventListener("orientationchange", check);
    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("orientationchange", check);
    };
  }, []);

  const dismiss = () => {
    setShow(false);
    try {
      localStorage.setItem(DISMISS_KEY, "off");
    } catch {}
  };

  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShow(false);
        try {
          localStorage.setItem(DISMISS_KEY, "off");
        } catch {}
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show]);

  if (!show) return null;

  return (
    <div
      className="canvas-note__backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="canvas-note-title"
      onClick={dismiss}
    >
      {/* 卡片本身不触发关闭，只有点背景才关 */}
      <div className="canvas-note" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="canvas-note__close"
          onClick={dismiss}
          aria-label="关闭提示"
        >
          ×
        </button>

        <p className="canvas-note__en" id="canvas-note-title">
          Please don&apos;t break my canvas. Two formats only — desktop
          landscape, mobile portrait.
        </p>

        <p className="canvas-note__cn">
          本站只做了两种版式：电脑横屏和手机竖屏。你现在这个窗口不在此列，建议调整后再逛；坚持看也行，歪掉几笔就当是画的。
        </p>

        <button type="button" className="canvas-note__act" onClick={dismiss}>
          照样看 <span aria-hidden>›</span>
        </button>
      </div>
    </div>
  );
}
