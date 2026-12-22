"use client";

import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import type { DesignData } from "@/data/designs";

const thumbOf = (src: string) => src.replace(/\.webp$/, "-600.webp");

/** plate grids: posters run 2–3 across, small assets 4 or 6 */
const gridClass = (cols: number = 3) =>
  cols === 1
    ? "grid grid-cols-1 gap-3 items-start"
    : cols >= 8
    ? "grid grid-cols-4 gap-2 md:grid-cols-8 md:gap-2.5 items-start"
    : cols >= 6
    ? "grid grid-cols-4 gap-2 md:grid-cols-6 md:gap-3 items-start"
    : cols === 4
      ? "grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-3 items-start"
      : cols === 2
        ? "grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 items-start"
        : "grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 items-start";

/** a design project is a sheet on the table: brief, numbers, then the plates */
export default function DesignRoom({ work }: { work: DesignData }) {
  const hero = work.heroHidden ? null : (work.hero ?? work.cover);

  // the plates, minus the case where the only plate is the hero already pinned at the top
  const rawGroups = work.plates?.length
    ? work.plates
    : work.cover && work.cover !== hero
      ? [{ label: "作品", shots: [work.cover] }]
      : [];
  const groups =
    rawGroups.length === 1 && rawGroups[0].shots.length === 1 && rawGroups[0].shots[0] === hero
      ? []
      : rawGroups;

  // the plate being looked at up close, as [groupIndex, shotIndex]
  // 黑白稿只在填了素材时才渲染，这里收窄一次类型
  const mono = work.mono?.shots.length ? work.mono : null;

  const [focus, setFocus] = useState<[number, number] | null>(null);
  // a ranking screenshot opened on its own
  const [board, setBoard] = useState<string | null>(null);

  const total = groups.length ? groups.reduce((n, g) => n + g.shots.length, 0) : 0;

  /** 图集目录：滚到对应图版，地址栏跟着换锚点 */
  const jump = (e: MouseEvent<HTMLAnchorElement>, gi: number) => {
    e.preventDefault();
    const el = document.getElementById(`plate-${gi + 1}`);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#plate-${gi + 1}`);
  };

  const step = (d: number) => {
    if (!focus || !total) return;
    setFocus((prev) => {
      if (!prev) return prev;
      let [g, s] = prev;
      s = s + d;
      if (s < 0) {
        g = (g - 1 + groups.length) % groups.length;
        s = groups[g].shots.length - 1;
      } else if (s >= groups[g].shots.length) {
        g = (g + 1) % groups.length;
        s = 0;
      }
      return [g, s];
    });
  };

  useEffect(() => {
    if (!focus) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFocus(null);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // step closes over the current focus; the effect re-runs whenever focus changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus]);

  const focused = focus ? groups[focus[0]]?.shots[focus[1]] : undefined;
  const focusedNumber = focus
    ? groups.slice(0, focus[0]).reduce((n, g) => n + g.shots.length, 0) + focus[1] + 1
    : 0;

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
          {/* ===== the printed key visual, pinned on the sheet ===== */}
          {hero ? (
            <figure className="relative w-fit max-w-full mx-auto bg-white p-[5px] shadow-[0_16px_30px_-18px_rgba(60,45,25,0.65)] -rotate-[0.5deg] outline outline-1 outline-[#efe9d8] md:p-2 md:-rotate-[0.8deg]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={hero}
                srcSet={work.heroSmall ? `${work.heroSmall} 1280w, ${hero} 2880w` : undefined}
                sizes={work.heroSmall ? "(min-width: 1024px) 62vw, 94vw" : undefined}
                alt={`${work.title} 主视觉`}
                className="block w-auto max-w-full mx-auto h-auto max-h-[440px] md:max-h-[600px] object-contain"
              />
              <span className="tape absolute -top-2 left-8 rotate-[-3deg]" />
              <span className="tape absolute -top-2 right-10 rotate-[4deg]" />
              {work.heroNote ? (
                <figcaption className="mt-1 flex justify-end pr-0.5">
                  <span className="note text-[9px] md:text-[10px] text-[#8f8a7c]">{work.heroNote}</span>
                </figcaption>
              ) : null}
            </figure>
          ) : null}

          {/* ===== title block ===== */}
          <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <div className="flex items-baseline gap-3 flex-wrap">
                <h1 className="hand text-[32px] md:text-[52px] font-bold text-ink-blue leading-none">
                  {work.title}
                </h1>
                {work.en ? (
                  <span className="note type text-[10.5px] md:text-[12px] text-[#7d7d73]">
                    {work.en}
                  </span>
                ) : null}
              </div>
              {work.sub ? (
                <p className="note text-[16px] md:text-[24px] text-[#26261f] mt-2.5 tracking-wide leading-[1.35]">{work.sub}</p>
              ) : null}
            </div>
            {work.credit ? (
              <span className="hand text-[12px] md:text-[13px] text-marker">{work.credit}</span>
            ) : null}
          </div>

          {work.desc ? (
            <p className="note mt-3 text-[12.5px] md:text-[14px] leading-[1.75] text-[#2f2f2c]">
              {work.desc}
            </p>
          ) : null}

          {/* ===== 游戏介绍：官方 KV 挂在介绍上，自己的物料从这之后才开始 ===== */}
          {work.intro ? (
            <section className="mt-8">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="hand text-[13px] md:text-[15px] text-marker leading-none">
                  游戏介绍
                </span>
                <span className="flex-1 h-px bg-[#e4dfd0]" />
                {work.intro.source ? (
                  <span className="note text-[10px] md:text-[11px] text-[#8b8779]">
                    {work.intro.source}
                  </span>
                ) : null}
              </div>

              <figure className="relative bg-white p-[4px] md:p-[6px] border border-[#e8e3d4] shadow-[0_16px_32px_-24px_rgba(60,45,25,0.7)] rotate-[0.4deg]">
                <span className="tape absolute -top-2 left-8 rotate-[-2.5deg]" />
                <span className="tape absolute -top-2 right-10 rotate-[3deg]" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.intro.image}
                  srcSet={
                    work.intro.imageSmall
                      ? `${work.intro.imageSmall} 900w, ${work.intro.image} 1800w`
                      : undefined
                  }
                  sizes={work.intro.imageSmall ? "(min-width: 768px) 70vw, 94vw" : undefined}
                  alt={`${work.title} 官方主视觉`}
                  loading="lazy"
                  decoding="async"
                  className="block w-full h-auto aspect-[2/1] object-cover"
                />
                <figcaption className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 px-0.5">
                  <span className="note text-[10px] md:text-[11px] text-[#8b8779]">
                    {work.intro.label}
                  </span>
                  {work.intro.note ? (
                    <span className="note text-[9px] md:text-[10px] text-[#a8a49a]">
                      {work.intro.note}
                    </span>
                  ) : null}
                </figcaption>
              </figure>

              {work.intro.text ? (
                <p className="note mt-3 text-[12px] md:text-[13px] leading-[1.8] text-[#3b3b36] max-w-[72ch]">
                  {work.intro.text}
                </p>
              ) : null}
            </section>
          ) : null}

          {/* ===== 项目 / 主题 / 定位 / 思路, hung on a cross ===== */}
          {work.brief?.length ? (
            <div className="relative mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-12 md:gap-y-8">
              <span className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[#ded8c6]" />
              <span className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-[#ded8c6]" />
              {work.brief.map((item, i) => (
                <div
                  key={item.label}
                  className={`relative ${i >= 2 ? "md:pt-7" : ""}`}
                >
                  <div className="hand text-[17px] md:text-[21px] text-marker leading-none mb-3">
                    {item.label}
                  </div>
                  <ul className="space-y-1">
                    {item.lines.map((line) => (
                      <li
                        key={line}
                        className="note text-[13px] md:text-[14px] leading-[1.75] text-[#4a4a44]"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : null}

          {/* ===== 关键词：两圈叠在一起，交叉的那块才是题 ===== */}
          {work.keywords ? (
            <section className="mt-9">
              <div className="flex items-center gap-2 mb-2">
                <span className="hand text-[13px] md:text-[15px] text-marker leading-none">关键词提取</span>
                <span className="flex-1 h-px bg-[#e4dfd0]" />
              </div>
              <p className="note text-[11px] md:text-[12px] leading-relaxed text-[#8b8779]">
                左边是人物，右边是街，两圈叠住的那块才是这张 KV 的题。
              </p>

              <div className="relative mt-4 mx-auto w-full max-w-[520px] aspect-[100/62]">
                <div className="absolute left-0 md:left-[1%] top-1/2 -translate-y-1/2 w-[58%] aspect-square rounded-full border border-[#d8d0ba] bg-[#f2e7cf]/55" />
                <div className="absolute right-0 md:right-[1%] top-1/2 -translate-y-1/2 w-[58%] aspect-square rounded-full border border-[#d8d0ba] bg-[#e3eae4]/55" />

                {work.keywords.leftLabel ? (
                  <span className="absolute left-[10%] top-[19%] hand text-[9.5px] md:text-[10.5px] text-[#a39d8d] leading-none">
                    {work.keywords.leftLabel}
                  </span>
                ) : null}
                {work.keywords.rightLabel ? (
                  <span className="absolute right-[10%] top-[19%] hand text-[9.5px] md:text-[10.5px] text-[#a39d8d] leading-none">
                    {work.keywords.rightLabel}
                  </span>
                ) : null}

                <ul className="absolute left-[8%] top-[31%] bottom-[31%] w-[27%] flex flex-col justify-between text-left">
                  {work.keywords.left.map((w) => (
                    <li key={w} className="note text-[11px] md:text-[13.5px] leading-[1.2] text-[#3f3f39]">
                      {w}
                    </li>
                  ))}
                </ul>

                <ul className="absolute right-[8%] top-[31%] bottom-[31%] w-[27%] flex flex-col justify-between text-right">
                  {work.keywords.right.map((w) => (
                    <li key={w} className="note text-[11px] md:text-[13.5px] leading-[1.2] text-[#3f3f39]">
                      {w}
                    </li>
                  ))}
                </ul>

                <ul className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[24%] md:w-[20%] space-y-1.5 md:space-y-2 text-center">
                  {work.keywords.cross.map((w, i) => (
                    <li
                      key={w}
                      className={`hand leading-[1.2] ${
                        i === 0
                          ? "text-[13px] md:text-[16px] text-marker"
                          : "text-[9.5px] md:text-[11px] text-[#6f6a5e]"
                      }`}
                    >
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}

          {/* ===== 四个方向：机位先在纸上试一遍 ===== */}
          {work.directions?.length ? (
            <section className="mt-9">
              <div className="flex items-center gap-2 mb-2">
                <span className="hand text-[13px] md:text-[15px] text-marker leading-none">四个方向</span>
                <span className="hand type text-[10px] text-[#a8a49a]">{work.directions.length}</span>
                <span className="flex-1 h-px bg-[#e4dfd0]" />
                <span className="note text-[10px] md:text-[11px] text-[#8b8779]">手绘草稿 · 定机位</span>
              </div>
              {work.directionNote ? (
                <p className="note text-[11px] md:text-[12px] leading-relaxed text-[#8b8779]">
                  {work.directionNote}
                </p>
              ) : null}

              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-x-5 md:gap-y-6">
                {work.directions.map((d, i) => (
                  <figure key={d.label}>
                    <button
                      onClick={() => setBoard(d.image)}
                      className={`relative block w-full overflow-hidden border transition-transform duration-300 hover:-translate-y-0.5 ${
                        d.chosen ? "border-marker" : "border-[#ded8c8]"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={d.image.replace(/\.webp$/, "-800.webp")}
                        srcSet={`${d.image.replace(/\.webp$/, "-800.webp")} 800w, ${d.image} 1600w`}
                        sizes="(min-width: 640px) 46vw, 92vw"
                        alt={`${work.title} 方向草稿 ${i + 1} ${d.label}`}
                        width={1600}
                        height={900}
                        loading="lazy"
                        decoding="async"
                        className={`block w-full h-auto ${d.chosen ? "" : "opacity-[0.92]"}`}
                      />
                      <span className="hand absolute left-1.5 top-[5px] text-[10px] md:text-[11px] leading-none text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.8)]">
                        {d.label}
                      </span>
                      {d.chosen ? (
                        <span className="note absolute right-1 top-1 border border-marker/60 bg-[#fbf9f1]/90 px-1.5 py-[3px] text-[9px] md:text-[10px] leading-none text-marker">
                          定稿
                        </span>
                      ) : null}
                    </button>
                    <figcaption className="note mt-1.5 text-[10px] md:text-[10.5px] leading-[1.55] text-[#8b8779]">
                      {d.note}
                    </figcaption>
                  </figure>
                ))}

              </div>
            </section>
          ) : null}

          {/* ===== 黑白稿：上色前，线稿和明暗各走一遍 ===== */}
          {mono ? (
            <section className="mt-9">
              <div className="flex items-center gap-2 mb-2">
                <span className="hand text-[13px] md:text-[15px] text-marker leading-none">黑白稿</span>
                <span className="hand type text-[10px] text-[#a8a49a]">{mono.shots.length}</span>
                <span className="flex-1 h-px bg-[#e4dfd0]" />
                <span className="note text-[10px] md:text-[11px] text-[#8b8779]">上色前的结构</span>
              </div>
              {mono.intro ? (
                <p className="note text-[11px] md:text-[12px] leading-relaxed text-[#8b8779]">
                  {mono.intro}
                </p>
              ) : null}

              <div
                className={`mt-3 grid grid-cols-1 gap-x-4 gap-y-5 ${
                  mono.shots.length > 1
                    ? "md:grid-cols-2"
                    : mono.points?.length
                      ? "md:grid-cols-[1.6fr_1fr] md:items-start"
                      : ""
                }`}
              >
                {mono.shots.map((m, i) => (
                  <figure key={m.label}>
                    <button
                      onClick={() => setBoard(m.image)}
                      className="block w-full bg-white p-[4px] md:p-[5px] border border-[#e8e3d4] shadow-[0_12px_26px_-20px_rgba(60,45,25,0.7)] transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={m.image.replace(/\.webp$/, "-800.webp")}
                        srcSet={`${m.image.replace(/\.webp$/, "-800.webp")} 800w, ${m.image} 1600w`}
                        sizes={`(min-width: 768px) ${mono.shots.length > 1 ? 46 : 58}vw, 92vw`}
                        alt={`${work.title} 黑白稿 ${i + 1} ${m.label}`}
                        width={1600}
                        height={900}
                        loading="lazy"
                        decoding="async"
                        className="block w-full h-auto"
                      />
                    </button>
                    <figcaption className="mt-2 flex items-start gap-2">
                      <span className="hand text-[11px] md:text-[12px] text-marker leading-none mt-[3px]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <div className="hand text-[12px] md:text-[13px] text-[#2f2f2c] leading-none">
                          {m.label}
                        </div>
                        <p className="note text-[10.5px] md:text-[11.5px] text-[#8b8779] leading-[1.6] mt-1">
                          {m.note}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                ))}

                {mono.points?.length ? (
                  <aside className="md:pt-1">
                    <div className="hand mb-2.5 text-[11px] md:text-[12px] leading-none text-[#2f2f2c]">
                      看这三处
                    </div>
                    <ul className="space-y-2.5">
                      {mono.points.map((pt) => (
                        <li key={pt} className="flex gap-2">
                          <span className="hand text-[11px] text-marker leading-none mt-[3px]">·</span>
                          <span className="note text-[11px] md:text-[11.5px] leading-[1.65] text-[#6f6a5e]">
                            {pt}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </aside>
                ) : null}
              </div>
            </section>
          ) : null}

          {/* ===== 过程稿：从层结构倒推的四步合成 ===== */}
          {work.steps?.length ? (
            <section className="mt-9">
              <div className="flex items-center gap-2 mb-2">
                <span className="hand text-[13px] md:text-[15px] text-marker leading-none">过程稿</span>
                <span className="hand type text-[10px] text-[#a8a49a]">{work.steps.length}</span>
                <span className="flex-1 h-px bg-[#e4dfd0]" />
                <span className="note text-[10px] md:text-[11px] text-[#8b8779]">逐组打开，04 就是页首那张定稿</span>
              </div>

              <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2">
                {work.steps.map((st, i) => (
                  <figure key={st.label}>
                    <button
                      onClick={() => setBoard(st.shot)}
                      className="block w-full bg-white p-[4px] md:p-[5px] border border-[#e8e3d4] shadow-[0_12px_26px_-20px_rgba(60,45,25,0.7)] transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={st.shot.replace(/\.webp$/, "-800.webp")}
                        srcSet={`${st.shot.replace(/\.webp$/, "-800.webp")} 800w, ${st.shot} 1600w`}
                        sizes="(min-width: 768px) 46vw, 92vw"
                        alt={`${work.title} 过程稿 ${i + 1} ${st.label}`}
                        width={1600}
                        height={900}
                        loading="lazy"
                        decoding="async"
                        className="block w-full h-auto"
                      />
                    </button>
                    <figcaption className="mt-2 flex items-start gap-2">
                      <span className="hand text-[11px] md:text-[12px] text-marker leading-none mt-[3px]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <div className="hand text-[12px] md:text-[13px] text-[#2f2f2c] leading-none">
                          {st.label}
                        </div>
                        <p className="note text-[10.5px] md:text-[11.5px] text-[#8b8779] leading-[1.6] mt-1">
                          {st.note}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                ))}

              </div>
            </section>
          ) : null}

          {/* ===== 字标：夜里单独亮出来的一块牌 ===== */}
          {work.slogan ? (
            <section className="mt-10 -mx-5 md:-mx-10">
              <div className="relative bg-[#16120f] border-y border-[#2b241c] px-4 py-7 md:px-9 md:py-9 overflow-hidden">
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(255,255,255,0.7) 0 1px, transparent 1px 3px)",
                  }}
                />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="hand text-[12px] md:text-[13px] text-[#e8d9ae] leading-none">SLOGAN</span>
                    <span className="flex-1 h-px bg-[#3a3128]" />
                    <span className="hand type text-[9.5px] md:text-[10px] text-[#7d7365]">定稿字标</span>
                  </div>

                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={work.slogan.image}
                    alt={work.slogan.headline}
                    width={2000}
                    height={733}
                    loading="lazy"
                    decoding="async"
                    className="block mx-auto mt-5 w-full max-w-[600px] h-auto"
                  />

                  {work.slogan.line ? (
                    <p className="note mt-4 text-center text-[10.5px] md:text-[12px] text-[#cdbfa0] leading-[1.8]">
                      {work.slogan.line}
                    </p>
                  ) : null}

                  {work.slogan.variants?.length ? (
                    <>
                      <div className="mt-7 flex items-center gap-2">
                        <span className="hand text-[11px] md:text-[12px] text-[#a99c7f] leading-none">换掉的几稿</span>
                        <span className="flex-1 h-px bg-[#332c24]" />
                      </div>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-4">
                        {work.slogan.variants.map((v) => (
                          <div key={v.title}>
                            <div className="flex h-[86px] md:h-[112px] items-center justify-center bg-[#0e0c0a] border border-[#2e261d] p-1.5 md:p-2">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={v.image.replace(/\.webp$/, "-600.webp")}
                                alt={`${work.title} 字标 ${v.title}`}
                                loading="lazy"
                                decoding="async"
                                className="block max-h-full max-w-full w-auto h-auto opacity-85"
                              />
                            </div>
                            <div className="note mt-1.5 text-[10px] md:text-[11px] text-[#a2967f] leading-[1.4]">
                              {v.title}
                            </div>
                            <div className="hand text-[9px] md:text-[10px] text-[#6b6156] leading-none mt-1">
                              {v.note}
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : null}

                  {work.slogan.note ? (
                    <p className="note mt-6 max-w-[52ch] text-[11px] md:text-[12px] leading-[1.75] text-[#948a7b]">
                      {work.slogan.note}
                    </p>
                  ) : null}
                </div>
              </div>
            </section>
          ) : null}

          {/* ===== the numbers, then where it shipped ===== */}
          {work.stats?.length || work.platforms?.length ? (
            <div className="mt-8 border-t border-dashed border-[#ded8c6] pt-5">
              {work.stats?.length ? (
                <>
                  <div className="hand text-[13px] text-marker leading-none">游戏宣发数据</div>
                  <div className="mt-3 flex flex-wrap gap-x-10 gap-y-4 md:gap-x-14">
                    {work.stats.map((st) => (
                      <div key={st.label} className="min-w-[86px]">
                        <div className="hand text-[26px] md:text-[32px] text-ink-blue leading-none">
                          {st.value}
                        </div>
                        <div className="note text-[10px] md:text-[11px] text-[#8b8779] mt-1.5">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : null}

              {work.platforms?.length ? (
                <>
                  <div className="hand text-[13px] text-marker leading-none mt-6">合作平台</div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {work.platforms.map((p) => (
                      <span
                        key={p}
                        className="note text-[10.5px] md:text-[11px] text-[#5f5f57] border border-[#e0dac8] bg-white/40 px-1.5 py-[4px] leading-none"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </>
              ) : null}

              {work.boards?.length ? (
                <>
                  <div className="hand text-[13px] text-marker leading-none mt-6">平台榜单</div>
                  <div className="mt-2.5 space-y-2">
                    {work.boards.map((b) => (
                      <button
                        key={b}
                        onClick={() => setBoard(b)}
                        className="block w-full bg-white border border-[#e8e3d4] p-1.5 text-left shadow-[0_10px_24px_-18px_rgba(60,45,25,0.55)] transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={b}
                          alt={`${work.title} 平台榜单`}
                          loading="lazy"
                          decoding="async"
                          className="block w-full h-auto"
                        />
                      </button>
                    ))}
                  </div>
                </>
              ) : null}
            </div>
          ) : null}

          {/* ===== 长图目录：6 段，点击跳到那一段 ===== */}
          {work.gallery && groups.length > 1 ? (
            <nav aria-label="图版目录" className="mt-7 border-t border-dashed border-[#ded8c6] pt-4">
              <div className="mb-2.5 flex items-center gap-2">
                <span className="hand text-[13px] leading-none text-marker md:text-[15px]">目录</span>
                <span className="hand type text-[10px] text-[#a8a49a]">{groups.length}</span>
                <span className="h-px flex-1 bg-[#e4dfd0]" />
              </div>
              <ol className="grid grid-cols-2 gap-x-5 md:grid-cols-3 md:gap-x-8">
                {groups.map((g, gi) => (
                  <li key={`${g.label}-${gi}`}>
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
          ) : null}

          {/* ===== the plates, one section per kind ===== */}
          {groups.length === 0 ? (
            hero ? (
              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="hand text-[13px] md:text-[15px] text-marker whitespace-nowrap">主视觉</span>
                <span className="hidden h-px bg-[#e4dfd0] md:block md:flex-1" />
                <span className="note text-[10.5px] leading-relaxed text-[#8b8779] md:text-[11px]">
                  这一项只有一张主视觉，上面那版就是完整原稿
                </span>
              </div>
            ) : (
              <div className="mt-6 aspect-[4/3] flex flex-col items-center justify-center gap-2 bg-[#f4f1e7] border border-[#e8e3d4]">
                <span className="note text-[13px] text-[#8b8779]">这一页还在整理</span>
              </div>
            )
          ) : work.gallery ? (
            /* ===== 长图模式：六段原图首尾相接，页面上看就是一张连续长图 ===== */
            <div className="mt-7">
              {groups.map((g, gi) => {
                const s = g.shots[0];
                return (
                  <div
                    key={`${g.label}-${gi}`}
                    id={`plate-${gi + 1}`}
                    className="scroll-mt-[84px] md:scroll-mt-[118px]"
                    style={gi ? { marginTop: "-1px" } : undefined}
                  >
                    <button
                      type="button"
                      onClick={() => setFocus([gi, 0])}
                      aria-label={`放大查看：${g.label}`}
                      style={g.ratio ? { aspectRatio: g.ratio } : undefined}
                      className="block w-full cursor-zoom-in text-left"
                    >
                      {/* 直接给原图，640 宽的缩略图撑不满长图 */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={s}
                        srcSet={`${s.replace(/\.webp$/, "-960.webp")} 960w, ${s} 1920w`}
                        sizes="(min-width: 1064px) 920px, 94vw"
                        width={1920}
                        height={1080}
                        alt={`${work.title} ${g.label}`}
                        loading="eager"
                        decoding="async"
                        className="block h-full w-full object-cover"
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 space-y-9">
              {groups.map((g, gi) => (
                <div key={`${g.label}-${gi}`} id={`plate-${gi + 1}`} className="scroll-mt-[84px] md:scroll-mt-[118px]">
                  <div className="flex items-center gap-2 mb-3">
                    {g.full ? (
                      <>
                        <span className="hand type text-[11px] md:text-[12px] text-marker">{String(gi + 1).padStart(2, "0")}</span>
                        <span className="hand text-[13px] md:text-[15px] text-marker">{g.label}</span>
                        <span className="flex-1 h-px bg-[#e4dfd0]" />
                        <span className="note text-[10px] md:text-[11px] text-[#a8a49a]">点图放大</span>
                      </>
                    ) : (
                      <>
                        <span className="hand text-[13px] md:text-[15px] text-marker">{g.label}</span>
                        <span className="hand type text-[10px] text-[#a8a49a]">{g.shots.length}</span>
                        <span className="flex-1 h-px bg-[#e4dfd0]" />
                      </>
                    )}
                  </div>
                  <div className={gridClass(g.cols)}>
                    {g.shots.map((s, si) => {
                      const big = g.full || (g.lead && si === 0);
                      return (
                        <button
                          key={s}
                          onClick={() => setFocus([gi, si])}
                          style={g.frame ? { aspectRatio: g.frame } : undefined}
                          className={`group relative block w-full break-inside-avoid text-left bg-white border border-[#e8e3d4] shadow-[0_10px_26px_-18px_rgba(60,45,25,0.6)] overflow-hidden transition-transform duration-300 hover:-translate-y-0.5 ${
                            g.lead && si === 0 ? "col-span-full" : ""
                          } ${g.crop ? "aspect-[5/4]" : ""} ${g.frame ? "p-2 md:p-3" : ""}`}
                        >
                          {/* 通栏首图 / 整幅图版：600 缩略图放大就糊，这里直接给原图（或 -960 小图） */}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={big ? s : thumbOf(s)}
                            srcSet={
                              g.full
                                ? `${s.replace(/\.webp$/, "-960.webp")} 960w, ${s} 1920w`
                                : g.lead && si === 0
                                  ? `${thumbOf(s)} 600w, ${s} 1600w`
                                  : undefined
                            }
                            sizes={big ? "(min-width: 1064px) 920px, 94vw" : undefined}
                            width={g.full ? 1920 : undefined}
                            height={g.full ? 1080 : undefined}
                            alt={`${work.title} ${g.label} ${si + 1}`}
                            loading="lazy"
                            decoding="async"
                            className={`block w-full ${
                              g.crop ? "h-full object-cover" : g.frame ? "h-full object-contain" : "h-auto"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                  {/* 目录式「更多」：整条可点，像书末的索引行 */}
                  {g.more ? (
                    <Link
                      href={g.more.href}
                      className="group mt-3 flex items-center gap-2.5 border-y border-[#e4dfd0] px-1.5 py-2.5 text-marker transition-colors duration-300 hover:bg-[#d9303a]/[0.055] md:py-3"
                    >
                      <span className="hand whitespace-nowrap text-[12.5px] md:text-[13.5px]">
                        {g.more.label}
                      </span>
                      <span className="h-0 flex-1 border-b border-dotted border-[#c9c2ae]" />
                      <span className="hand inline-flex items-center gap-1 whitespace-nowrap text-[12.5px] md:text-[13.5px]">
                        看完整本
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </span>
                    </Link>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ===== a ranking screenshot, full size ===== */}
      {board ? (
        <div
          className="fixed inset-0 z-50 bg-[#1b1714]/94 backdrop-blur-[2px] flex items-center justify-center p-4 md:p-10"
          onClick={() => setBoard(null)}
          role="dialog"
          aria-modal="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={board}
            alt={`${work.title} 大图`}
            className="block max-h-[85vh] max-w-full w-auto h-auto object-contain shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]"
          />
        </div>
      ) : null}

      {/* ===== the light table: one plate, everything else dimmed ===== */}
      {focus && focused ? (
        <div
          className="fixed inset-0 z-50 bg-[#1b1714]/94 backdrop-blur-[2px] flex items-center justify-center p-4 md:p-10"
          onClick={() => setFocus(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={`relative max-h-full flex flex-col items-center ${work.gallery ? "max-w-[1360px]" : "max-w-[1200px]"}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={focused}
              alt={`${work.title} ${groups[focus[0]].label}`}
              className="block max-h-[80vh] max-w-full w-auto h-auto object-contain shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]"
            />
            <div className="mt-3 flex items-center gap-4">
              <span className="note type text-[11px] text-[#e7e2d4]/70">
                {groups[focus[0]].label}
              </span>
              {total > 1 ? (
                <span className="hand type text-[11px] text-[#e7e2d4]/50">
                  {focusedNumber} / {total}
                </span>
              ) : null}
            </div>
          </div>

          {total > 1 ? (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="上一张"
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[#fbf9f1]/90 border border-[#ded8c6] hand text-marker text-[17px]"
              >
                ←
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="下一张"
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[#fbf9f1]/90 border border-[#ded8c6] hand text-marker text-[17px]"
              >
                →
              </button>
            </>
          ) : null}

          <button
            onClick={() => setFocus(null)}
            aria-label="关闭"
            className="absolute right-3 top-3 md:right-6 md:top-6 w-9 h-9 flex items-center justify-center hand text-[#e7e2d4]/70 hover:text-[#e7e2d4] text-[16px] border border-[#e7e2d4]/30"
          >
            ✕
          </button>
        </div>
      ) : null}
    </div>
  );
}
