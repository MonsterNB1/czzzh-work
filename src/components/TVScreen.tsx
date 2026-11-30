"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// 轮播素材池：后续其他作品的视频直接把地址追加到这个数组即可，
// 电视机会从池子里随机挑一段播放。
// 用站内八秒切片（540p，单段 200–800KB），不走 R2 原片：
// 原片每集 60MB、托管在美国节点，国内首帧要等十几秒，屏幕会长时间空白。
const VIDEO_POOL: string[] = [
  ...Array.from({ length: 12 }, (_, i) => `/monster-diner/ep${i + 1}.mp4`),
];

const CLIP_MIN = 4; // seconds
const CLIP_MAX = 6;
const SNOW_MS = 900;

function randomSrc(exclude?: string): string {
  const pool = VIDEO_POOL.filter((s) => s !== exclude);
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function TVScreen({ mobile = false }: { mobile?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const [docVisible, setDocVisible] = useState(false);
  const [src, setSrc] = useState<string>(VIDEO_POOL[0]);
  const [phase, setPhase] = useState<"loading" | "play" | "snow">("loading");
  const clipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const snowTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seeded = useRef(false);
  // single source of truth: nothing plays or schedules work unless this is true
  const running = useRef(false);

  const clearTimers = useCallback(() => {
    if (clipTimer.current) clearTimeout(clipTimer.current);
    if (snowTimer.current) clearTimeout(snowTimer.current);
  }, []);

  const stopAll = useCallback(() => {
    running.current = false;
    clearTimers();
    videoRef.current?.pause();
  }, [clearTimers]);

  // only the TV visible at the current breakpoint should load a video
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => setActive(mobile ? !mq.matches : mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [mobile]);

  // don't play (or fetch) while the tab sits in the background
  useEffect(() => {
    const apply = () => {
      const visible = document.visibilityState === "visible";
      setDocVisible(visible);
      if (!visible) stopAll();
    };
    apply();
    document.addEventListener("visibilitychange", apply);
    return () => document.removeEventListener("visibilitychange", apply);
  }, [stopAll]);

  const startClip = useCallback(() => {
    const v = videoRef.current;
    if (!v || !running.current) return;
    setPhase("loading");
    v.load();
    v.onloadedmetadata = () => {
      // the tab may have gone to the background while metadata was loading
      if (!running.current || !v) return;
      // the web clips are already cut from the middle of each episode, so play from the head
      v.currentTime = 0;
      v.muted = true;
      v.play().catch(() => {});

      const len = CLIP_MIN + Math.random() * (CLIP_MAX - CLIP_MIN);
      clipTimer.current = setTimeout(() => {
        if (!running.current) return;
        // cut to snow, then swap to the next clip
        setPhase("snow");
        v.pause();
        snowTimer.current = setTimeout(() => {
          if (!running.current) return;
          setSrc((prev) => randomSrc(prev));
        }, SNOW_MS);
      }, len * 1000);
    };
  }, []);

  // pick a random clip once this screen becomes active
  useEffect(() => {
    const shouldRun = active && docVisible;
    running.current = shouldRun;
    if (!shouldRun) {
      stopAll();
      return;
    }
    if (!seeded.current) {
      seeded.current = true;
      running.current = true;
      setSrc(randomSrc());
      return;
    }
    running.current = true;
    startClip();
    return clearTimers;
  }, [active, docVisible, src, startClip, stopAll, clearTimers]);

  if (!active) return <div className="absolute inset-0" />;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* playing clip */}
      <video
        ref={videoRef}
        key={src}
        muted
        playsInline
        preload="metadata"
        onPlay={() => {
          // hard guard: nothing keeps playing while hidden or off-breakpoint
          if (!running.current) videoRef.current?.pause();
        }}
        onPlaying={() => {
          // only lift the snow once a real frame is on the glass
          if (running.current) setPhase("play");
        }}
        onTimeUpdate={(e) => {
          if (running.current && e.currentTarget.currentTime > 0 && phase !== "play") {
            setPhase("play");
          }
        }}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          phase === "play" ? "opacity-100" : "opacity-0"
        }`}
        src={src}
      />

      {/* snow / static — held through loading too, so the glass never shows a blank white face */}
      <div
        className={`absolute inset-0 transition-opacity duration-200 ${
          phase === "play" ? "opacity-0" : "opacity-100"
        }`}
        style={{ backgroundColor: "#000" }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' fill='%23000'/%3E%3C/svg%3E\")",
            backgroundSize: "160px 160px",
            opacity: 0.62,
            mixBlendMode: "screen",
            animation: "tv-snow 0.18s steps(3) infinite",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='m'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.55' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23m)' fill='%23000'/%3E%3C/svg%3E\")",
            backgroundSize: "240px 240px",
            backgroundPosition: "-40px 30px",
            opacity: 0.3,
            mixBlendMode: "screen",
            animation: "tv-snow 0.12s steps(4) infinite",
          }}
        />
      </div>

      {/* CRT scanlines + vignette over the glass */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0.18) 0 1px, transparent 1px 3px)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.35) 100%)",
        }}
      />
    </div>
  );
}
