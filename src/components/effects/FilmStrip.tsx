"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type Frame = {
  key: string;
  title: string;
  cover?: string;
  thumb?: string;
  href?: string;
  en?: string;
};

/**
 * B1 — 胶片条。
 * 一排 35mm 画格横着排开，按住往左右拖，松手会顺着惯性滑一段再停下；
 * 拖的过程中点击不跳转，免得手一抖就开了项目。
 */
export default function FilmStrip({ items }: { items: Frame[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState(0);
  const dragged = useRef({ x: 0, y: 0, moved: false });

  const measure = useCallback(() => {
    const v = viewport.current;
    const t = track.current;
    if (!v || !t) return;
    setLimit(Math.max(0, t.scrollWidth - v.clientWidth));
  }, []);

  useEffect(() => {
    measure();
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    if (viewport.current) ro.observe(viewport.current);
    if (track.current) ro.observe(track.current);
    return () => {
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, [measure]);

  return (
    <div className="mt-6 md:mt-8 select-none">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="hand text-[12px] md:text-[13px] text-[#5c5c5c]">胶片条</span>
        <span className="note text-[10.5px] md:text-[11px] text-[#8a8375]">按住左右拖动 ↔</span>
      </div>

      <div
        ref={viewport}
        className="overflow-hidden border-y-[6px] border-[#151310] bg-[#1c1a16] px-1"
      >
        <div className="film-sprocket film-sprocket--top" aria-hidden />
        <motion.div
          ref={track}
          drag={limit > 0 ? "x" : false}
          dragConstraints={{ left: -limit, right: 0 }}
          dragElastic={0.06}
          dragMomentum
          dragTransition={{ power: 0.18, timeConstant: 260, bounceStiffness: 240, bounceDamping: 32 }}
          className="flex items-stretch gap-3 px-3 py-3 cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            dragged.current = { x: e.clientX, y: e.clientY, moved: false };
          }}
          onPointerMove={(e) => {
            const d = dragged.current;
            if (Math.abs(e.clientX - d.x) > 6 || Math.abs(e.clientY - d.y) > 6) d.moved = true;
          }}
        >
          {items.map((it, i) => (
            <Link
              key={it.key}
              href={it.href ?? "#"}
              data-sfx="turn"
              onClickCapture={(e) => {
                if (dragged.current.moved) {
                  e.preventDefault();
                  e.stopPropagation();
                }
              }}
              className="group relative block w-[150px] md:w-[186px] shrink-0 bg-[#f4f0e3] p-[5px] pb-[16px] md:p-[6px] md:pb-[18px] shadow-[0_10px_18px_-12px_rgba(0,0,0,0.8)]"
              style={{ rotate: `${[-1.2, 0.9, -0.7, 1.1][i % 4]}deg` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e3d2]">
                {it.cover ? (
                  <picture className="block h-full w-full">
                    <source media="(max-width: 767px)" srcSet={it.thumb ?? it.cover} />
                    <img
                      src={it.cover}
                      alt={it.title}
                      loading={i < 3 ? "eager" : "lazy"}
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </picture>
                ) : null}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_0%,transparent_55%,rgba(60,45,25,0.22)_100%)]" />
              </div>
              <div className="mt-1.5 flex items-baseline justify-between gap-1">
                <span className="hand text-[11px] md:text-[12px] text-[#2b2b2b] truncate">{it.title}</span>
                <span className="hand text-[9px] text-marker leading-none">NO.{String(i + 1).padStart(2, "0")}</span>
              </div>
            </Link>
          ))}
        </motion.div>
        <div className="film-sprocket film-sprocket--bottom" aria-hidden />
      </div>
    </div>
  );
}
