"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { DesignData } from "@/data/designs";
import {
  IDENTITY_CSS,
  IDENTITY_H,
  IDENTITY_HTML,
  IDENTITY_SECTIONS,
  IDENTITY_W,
} from "@/data/identityDom";

/**
 * 个人 IP 搭建：整页是一张原生 DOM 长页（不是图片）。
 * 内容由源文件/make_site_dom.py 生成到 @/data/identityDom，1920 宽的舞台按容器宽度等比缩放，
 * 目录 6 项跳转到对应段。
 */
export default function IdentityRoom({ work }: { work: DesignData }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  const hashDone = useRef(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const fit = () => setK(el.clientWidth / IDENTITY_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scrollToSection = useCallback((gi: number, smooth: boolean) => {
    const el = wrapRef.current;
    const sec = IDENTITY_SECTIONS[gi];
    if (!el || !sec) return;
    const off = window.innerWidth >= 768 ? 118 : 84;
    const top = el.getBoundingClientRect().top + window.scrollY + sec.y0 * (el.clientWidth / IDENTITY_W) - off;
    window.scrollTo({ top: Math.max(0, top), behavior: smooth ? "smooth" : "auto" });
  }, []);

  const jump = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, gi: number) => {
      e.preventDefault();
      scrollToSection(gi, true);
      history.replaceState(null, "", `#plate-${gi + 1}`);
    },
    [scrollToSection]
  );

  // 带 #plate-N 进来时，等缩放算好再跳
  useEffect(() => {
    if (!k || hashDone.current) return;
    hashDone.current = true;
    const m = /^#plate-(\d+)$/.exec(window.location.hash);
    if (m) scrollToSection(Number(m[1]) - 1, false);
  }, [k, scrollToSection]);

  return (
    <div className="min-h-screen grid-bg page-type px-4 pt-20 pb-16 md:px-8 md:py-24">
      {/* this page scrolls a long way, so keep the fixed nav readable */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[70px] md:h-[92px]"
        style={{
          background:
            "linear-gradient(to bottom, #f5f1e6 0%, #f5f1e6 64%, rgba(245,241,230,0.86) 82%, rgba(245,241,230,0) 100%)",
        }}
      />
      <div className="mx-auto max-w-[1000px]">
        <Link href="/works" className="note text-[13px] text-ink-soft inline-flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/scrapbook/arrow-red.webp" alt="" className="h-6 w-auto rotate-180" />
          回作品集
        </Link>

        <div className="mt-5 min-h-[calc(100vh-9rem)] bg-[#fbf9f1] border border-[#e6e0cf] shadow-[0_26px_64px_-30px_rgba(60,45,25,0.55)] px-5 pt-6 pb-8 rotate-[-0.3deg] md:min-h-[calc(100vh-13rem)] md:px-10 md:pt-9 md:pb-10">
          {/* ===== title block ===== */}
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <div className="flex items-baseline gap-3 flex-wrap">
                <h1 className="hand text-[32px] md:text-[52px] font-bold text-ink-blue leading-none">
                  {/* 英文单词放大到和汉字字面一样高（Poppins 大写字高 ÷ 思源黑体字面 ≈ 1.333），再下沉 0.055em 让字脚对齐 */}
                  {work.title.split(/([A-Za-z]+)/).map((part, i) =>
                    /^[A-Za-z]+$/.test(part) ? (
                      <span key={i} className="inline-block align-baseline text-[1.333em] leading-none translate-y-[0.055em]">
                        {part}
                      </span>
                    ) : (
                      <span key={i}>{part}</span>
                    )
                  )}
                </h1>
                {work.en ? (
                  <span className="note type text-[10.5px] md:text-[12px] text-[#7d7d73]">{work.en}</span>
                ) : null}
              </div>
              {work.sub ? (
                <p className="note text-[16px] md:text-[24px] text-[#26261f] mt-2.5 tracking-wide leading-[1.35]">
                  {work.sub}
                </p>
              ) : null}
            </div>
            {work.credit ? (
              <span className="hand text-[12px] md:text-[13px] text-marker">{work.credit}</span>
            ) : null}
          </div>

          {work.desc ? (
            <p className="note mt-3 text-[12.5px] md:text-[14px] leading-[1.75] text-[#2f2f2c]">{work.desc}</p>
          ) : null}

          {/* ===== 长页目录：6 段，点击跳到那一段 ===== */}
          <nav aria-label="图版目录" className="mt-7 border-t border-dashed border-[#ded8c6] pt-4">
            <div className="mb-2.5 flex items-center gap-2">
              <span className="hand text-[13px] leading-none text-marker md:text-[15px]">目录</span>
              <span className="hand type text-[10px] text-[#a8a49a]">{IDENTITY_SECTIONS.length}</span>
              <span className="h-px flex-1 bg-[#e4dfd0]" />
            </div>
            <ol className="grid grid-cols-2 gap-x-5 md:grid-cols-3 md:gap-x-8">
              {IDENTITY_SECTIONS.map((g, gi) => (
                <li key={g.id}>
                  <a
                    href={`#plate-${gi + 1}`}
                    onClick={(e) => jump(e, gi)}
                    className="flex items-baseline gap-2 border-b border-dotted border-[#d5cdb8] py-2 text-[#3f3f39] transition-colors hover:text-marker"
                  >
                    <span className="hand type text-[10px] leading-none text-marker">
                      {String(gi + 1).padStart(2, "0")}
                    </span>
                    <span className="note text-[11.5px] leading-tight md:text-[12.5px]">{g.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* ===== 长页本体：6 段元素直接排在一个 1920 宽的舞台上，按容器宽度等比缩放 ===== */}
          <div className="mt-7">
            <style dangerouslySetInnerHTML={{ __html: IDENTITY_CSS }} />
            <div
              ref={wrapRef}
              id="identity-long"
              style={{ aspectRatio: `${IDENTITY_W} / ${IDENTITY_H}` }}
              className="relative w-full overflow-hidden"
            >
              <div
                className="identity-stage"
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: IDENTITY_W,
                  height: IDENTITY_H,
                  transform: `scale(${k})`,
                  transformOrigin: "0 0",
                  visibility: k ? "visible" : "hidden",
                }}
                dangerouslySetInnerHTML={{ __html: IDENTITY_HTML }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}