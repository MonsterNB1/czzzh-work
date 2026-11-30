"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import FilmStrip from "@/components/effects/FilmStrip";
import { aigcOrder, animationOrder, videoOrder, works } from "@/data/works";
import { designOrder, designs } from "@/data/designs";

type Item = {
  title: string;
  cover?: string;
  slug?: string;
  en?: string;
  desc?: string;
  meta?: string[];
  shape?: "portrait" | "landscape";
  /** some sections open on their own page instead of the TV room */
  href?: string;
  /** explicit narrow-screen variant of the cover */
  thumb?: string;
  /** a brand mark that replaces the cover on the index card */
  logo?: string;
  /** the board the mark sits on: paper-white or ink */
  logoPlate?: "paper" | "ink";
  /** a softened crop of the key visual, laid under the mark */
  logoBg?: string;
  /** the tone pulled out of that key visual, the far end of the wash */
  logoTone?: string;
  /** replaces "打开电视 · 播放" when the entry opens onto something other than a player */
  cta?: string;
};

type Section = {
  key: string;
  title: string;
  en: string;
  groups: { label?: string; items: Item[] }[];
};

// the films read top to bottom in animationOrder, each carrying its own blurb
const animationItems: Item[] = animationOrder.map((slug) => {
  const w = works[slug];
  return {
    title: w.title,
    cover: w.cover,
    slug: w.slug,
    en: w.en,
    desc: w.desc,
    meta: w.meta,
    shape: w.shape,
  };
});

// the clips read top to bottom in videoOrder, same shape as the films
const videoItems: Item[] = videoOrder.map((slug) => {
  const w = works[slug];
  return {
    title: w.title,
    cover: w.cover,
    thumb: w.thumb,
    slug: w.slug,
    en: w.en,
    desc: w.desc,
    meta: w.meta,
    shape: w.shape,
    cta: w.wall ? "看封面墙" : w.gallery ? "看图集" : undefined,
  };
});

// stills-only projects, same card, a different thing behind it
const aigcItems: Item[] = aigcOrder.map((slug) => {
  const w = works[slug];
  return {
    title: w.title,
    cover: w.cover,
    thumb: w.thumb,
    slug: w.slug,
    en: w.en,
    desc: w.desc,
    meta: w.meta,
    shape: w.shape,
    cta: w.gallery ? "看图集" : undefined,
  };
});

const designItems: (Item & { group: string })[] = designOrder.map((slug) => {  const d = designs[slug];
  return {
    title: d.title,
    cover: d.cover,
    en: d.en,
    desc: d.desc,
    meta: d.meta,
    shape: d.shape,
    group: d.group,
    thumb: d.thumb,
    logo: d.logo,
    logoPlate: d.logoPlate,
    logoBg: d.logoBg,
    logoTone: d.logoTone,
    href: `/works/design/${d.slug}`,
  };
});

const sections: Section[] = [
  {
    key: "animation",
    title: "动画",
    en: "Animation",
    groups: [{ items: animationItems }],
  },
  {
    key: "design",
    title: "设计",
    en: "Design",
    groups: [
      { label: "游戏项目", items: designItems.filter((it) => it.group === "游戏项目") },
      { label: "其他项目", items: designItems.filter((it) => it.group === "其他项目") },
    ],
  },
  {
    key: "video",
    title: "视频",
    en: "Video",
    groups: [{ items: videoItems }],
  },
  {
    key: "aigc",
    title: "AIGC",
    en: "Generative",
    groups: [{ items: aigcItems }],
  },
];

/**
 * 打字机字形比手写汉字矮一截，混排时会显得英文缩写小一号。
 * 书名号里的作品名保持原大，书名以外的汉字收到和拉丁字母一样高。
 */
function TitleRun({ text }: { text: string }) {
  if (!/[A-Za-z]/.test(text)) return <>{text}</>;
  return (
    <>
      {text
        .split(/(《[^》]*》|[A-Za-z0-9]+)/g)
        .filter(Boolean)
        .map((chunk, i) =>
          /^《[^》]*》$/.test(chunk) || /^[A-Za-z0-9]+$/.test(chunk) ? (
            <span key={i}>{chunk}</span>
          ) : (
            <span key={i} className="text-[0.72em]">
              {chunk}
            </span>
          )
        )}
    </>
  );
}

/** the film index: a vertical cover on the left, blurb and play button on the right */
function AnimationIndex({
  items,
  open,
  mode,
  hideCover = false,
}: {
  items: Item[];
  open: (e: React.MouseEvent, it: Item) => void;
  mode: "phone" | "desktop";
  /** 上面已经有胶片条时，列表不再重复贴封面 */
  hideCover?: boolean;
}) {
  return (
    <div className="mt-7 md:mt-11 space-y-6 md:space-y-9">
      {items.map((it, i) => (
        <Link
          key={it.slug ?? it.title}
          href={it.slug ? `/works/${it.slug}` : "#"}
          data-sfx="turn"
          onClick={(e) => open(e, it)}
          className={`group flex gap-4 md:gap-7 items-start ${it.slug ? "cursor-pointer" : "cursor-default"}`}
        >
          {hideCover ? null : (
          <div className="shrink-0 w-[116px] md:w-[232px] flex justify-start">
            <div
              className={`relative bg-[#fbf9f1] shadow-[0_14px_26px_-14px_rgba(60,45,25,0.6)] transition-transform duration-300 ease-out group-hover:-translate-y-1 ${
                it.shape === "portrait"
                  ? "w-[92px] md:w-[158px] p-[5px] pb-[20px] md:p-2 md:pb-[26px]"
                  : "w-full p-[5px] pb-[16px] md:p-[7px] md:pb-[22px]"
              }`}
              style={{ rotate: `${[-1.6, 1.2, -0.9, 1.4][i % 4]}deg` }}
            >
              <span
                className="tape -top-2 left-1/2 -translate-x-1/2 rotate-[-2deg]"
                style={{ width: 44, height: 12 }}
              />
              <div className={`bg-[#f1eee3] border border-[#e2dccb] flex items-center justify-center overflow-hidden ${
                it.shape === "portrait" ? "aspect-[3/4]" : "aspect-[16/9]"
              }`}>
                {it.cover ? (
                  <picture className="block w-full h-full">
                    {mode === "phone" ? (
                      <source
                        media="(max-width: 767px)"
                        srcSet={it.thumb ?? (it.cover.startsWith("/") ? it.cover.replace(".webp", "-400.webp") : it.cover)}
                      />
                    ) : (
                      <source media="(min-width: 768px)" srcSet={it.cover} />
                    )}
                    <img
                      src="/assets/blank.svg"
                      alt={it.title}
                      loading={i < 2 ? "eager" : "lazy"}
                      decoding="async"
                      className="block w-full h-full object-contain"
                    />
                  </picture>
                ) : null}
              </div>
              <div className="hand type text-[10px] md:text-[11px] text-marker leading-none text-center absolute left-1 right-1 bottom-[6px] md:bottom-[8px]">
                NO.{i + 1}
              </div>
            </div>
          </div>
          )}

          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2 flex-wrap">
              <h2 className="hand text-[21px] md:text-[26px] font-bold text-ink-blue leading-none">
                <TitleRun text={it.title} />
              </h2>
              <span className="note type text-[11px] md:text-[12.5px] text-[#6f6f66]">{it.en}</span>
            </div>
            <p className="note text-[12px] md:text-[13.5px] leading-[1.65] text-[#2f2f2c] mt-2">
              {it.desc}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-0.5">
              {it.meta?.map((m) => (
                <span key={m} className="note text-[10px] md:text-[11px] text-[#7d7d73]">
                  · {m}
                </span>
              ))}
            </div>
            <div className="mt-3.5 flex justify-end">
            <span className="inline-flex items-center gap-1.5 hand text-[12px] md:text-[13px] text-marker ink-link pb-1 transition-colors group-hover:text-[#a52a2c]">
              <span
                className="inline-block w-0 h-0 border-y-[5px] border-y-transparent border-l-[8px] border-l-current"
                aria-hidden
              />
              {it.cta ?? (
                <>
                  打开电视<span className="zh"> · </span>播放
                </>
              )}
            </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** the design / stills index: one project per row, the cover blown up to the sheet width */
function ProjectIndex({
  groups,
  open,
  mode,
  preview,
}: {
  groups: { label?: string; items: Item[] }[];
  open: (e: React.MouseEvent, it: Item) => void;
  mode: "phone" | "desktop";
  /** B3：点封面先展开看大图，确认后再进项目 */
  preview?: (it: Item, e: React.MouseEvent) => void;
}) {
  const tilts = [-1.1, 0.8, -0.6, 1.2, -0.9];

  return (
    <div className="mt-8 md:mt-12 space-y-10 md:space-y-14">
      {groups.map((g, gi) => {
        const withCover = g.items.filter((it) => it.cover);
        const bare = g.items.filter((it) => !it.cover);
        return (
          <section key={g.label ?? gi}>
            {g.label ? (
              <div className="hand text-[13px] md:text-[15px] text-marker mb-4 md:mb-6">{g.label}</div>
            ) : null}
            <div className="space-y-9 md:space-y-12">
              {withCover.map((it, idx) => {
                const href = it.href ?? (it.slug ? `/works/${it.slug}` : undefined);
                const portrait = it.shape === "portrait";
                return (
                  <Link
                    key={it.title}
                    href={href ?? "#"}
                    data-sfx="turn"
                    onClick={(e) => open(e, it)}
                    className={`group block ${href ? "cursor-pointer" : "cursor-default"} ${
                      portrait ? "mx-auto w-full max-w-[400px] md:max-w-[460px]" : ""
                    }`}
                  >
                    <div
                      onClickCapture={(e) => {
                        if (!preview) return;
                        e.preventDefault();
                        e.stopPropagation();
                        preview(it, e);
                      }}
                      className={`relative bg-[#fbf9f1] p-[5px] pb-[26px] md:p-[9px] md:pb-[34px] shadow-[0_4px_10px_-4px_rgba(60,45,25,0.35),0_28px_50px_-30px_rgba(60,45,25,0.75)] transition-transform duration-300 ease-out group-hover:-translate-y-1 ${
                        preview ? "cursor-zoom-in" : ""
                      }`}
                      style={{ rotate: `${tilts[idx % tilts.length]}deg` }}
                    >
                      <span
                        className="tape -top-2 left-8 rotate-[-3deg]"
                        style={{ width: 46, height: 12 }}
                      />
                      {it.logo ? (
                        <div
                          className={`relative flex aspect-[2.3/1] items-center justify-center overflow-hidden border border-[#e2dccb] px-7 md:aspect-[3/1] md:px-10 ${
                            it.logoPlate === "ink" ? "bg-[#141310]" : "bg-white"
                          }`}
                        >
                          {it.logoBg ? (
                            <>
                              <div
                                className="pointer-events-none absolute inset-0"
                                style={{
                                  backgroundImage: `linear-gradient(112deg, ${
                                    it.logoTone ?? "#e9e5d8"
                                  } 0%, ${it.logoPlate === "ink" ? "#141310" : "#fbf9f1"} 76%)`,
                                }}
                              />
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={it.logoBg}
                                alt=""
                                aria-hidden="true"
                                decoding="async"
                                className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${
                                  it.logoPlate === "ink"
                                    ? "opacity-[0.22] mix-blend-screen"
                                    : "opacity-[0.14] mix-blend-multiply"
                                }`}
                              />
                              <div
                                className={`pointer-events-none absolute inset-0 ${
                                  it.logoPlate === "ink"
                                    ? "bg-[radial-gradient(120%_130%_at_50%_45%,rgba(20,19,16,0.0)_38%,rgba(20,19,16,0.72)_100%)]"
                                    : "bg-[radial-gradient(120%_130%_at_50%_45%,rgba(255,255,255,0.0)_36%,rgba(251,249,241,0.72)_100%)]"
                                }`}
                              />
                            </>
                          ) : null}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={it.logo}
                            alt={`${it.title} 标识`}
                            loading={gi === 0 && idx < 2 ? "eager" : "lazy"}
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-contain px-7 py-5 md:px-10 md:py-4 drop-shadow-[0_1px_2px_rgba(60,45,25,0.18)]"
                          />
                        </div>
                      ) : (
                        <div className="overflow-hidden bg-[#f1eee3] border border-[#e2dccb]">
                          <picture className="block w-full">
                            {mode === "phone" ? (
                              <source
                                media="(max-width: 767px)"
                                srcSet={
                                  it.thumb ??
                                  (it.cover!.startsWith("/")
                                    ? it.cover!.replace(".webp", "-400.webp")
                                    : it.cover)
                                }
                              />
                            ) : (
                              <source media="(min-width: 768px)" srcSet={it.cover} />
                            )}
                            <img
                              src="/assets/blank.svg"
                              alt={it.title}
                              loading={gi === 0 && idx < 2 ? "eager" : "lazy"}
                              decoding="async"
                              className="block w-full h-auto object-contain"
                            />
                          </picture>
                        </div>
                      )}
                      <div className="hand type text-[10px] md:text-[11px] text-marker leading-none text-center absolute left-2 right-2 bottom-[8px] md:bottom-[12px]">
                        NO.{String(idx + 1).padStart(2, "0")}
                      </div>
                    </div>

                    <div className="mt-4 md:mt-6">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h2 className="hand text-[24px] md:text-[32px] font-bold text-ink-blue leading-none">
                          {it.title}
                        </h2>
                        <span className="note type text-[11px] md:text-[12.5px] text-[#6f6f66]">
                          {it.en}
                        </span>
                      </div>
                      <p className="note mt-2.5 max-w-[640px] text-[12.5px] leading-[1.7] text-[#2f2f2c] md:text-[14px]">
                        {it.desc}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
                        {it.meta?.map((m) => (
                          <span key={m} className="note text-[10.5px] text-[#7d7d73] md:text-[11.5px]">
                            · {m}
                          </span>
                        ))}
                      </div>
                      {href ? (
                        <div className="mt-3.5 flex justify-end">
                          <span className="inline-flex items-center gap-1.5 hand text-[12px] md:text-[13px] text-marker ink-link pb-1 transition-colors group-hover:text-[#a52a2c]">
                            <span
                              className="inline-block w-0 h-0 border-y-[5px] border-y-transparent border-l-[8px] border-l-current"
                              aria-hidden
                            />
                            {it.cta ?? "进入项目"}
                          </span>
                        </div>
                      ) : null}
                    </div>
                  </Link>
                );
              })}
            </div>

            {bare.length ? (
              <div className="mt-6 md:mt-8 divide-y divide-dashed divide-[#d9d2bd] border-t border-dashed border-[#d9d2bd]">
                {bare.map((it) => {
                  const href = it.href ?? (it.slug ? `/works/${it.slug}` : undefined);
                  return (
                    <Link
                      key={it.title}
                      href={href ?? "#"}
                      data-sfx="turn"
                      onClick={(e) => open(e, it)}
                      className={`group flex items-baseline gap-3 py-3.5 md:gap-4 md:py-4 ${
                        href ? "cursor-pointer" : "cursor-default"
                      }`}
                    >
                      <h2 className="hand text-[22px] md:text-[26px] font-bold text-ink-blue leading-none">
                        {it.title}
                      </h2>
                      <span className="note type text-[11px] md:text-[12px] text-[#6f6f66]">{it.en}</span>
                      {href ? (
                        <span className="ml-auto hand text-[11.5px] md:text-[12.5px] text-marker transition-colors group-hover:text-[#a52a2c]">
                          {it.cta ?? "查看"} →
                        </span>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}

const TABS_DROP = 30; // idle cards dip down; the active one is pulled back up

export default function WorksPage() {
  // the home page's four disciplines open the matching tab via ?tab=video etc.
  // read the query once on mount so the initial tab matches the link that opened it
  // 首帧固定在第 0 个 tab，等服务端渲染完再读 ?tab=：
  // 否则 SSR 和客户端各算一次，会撞出 hydration mismatch
  const [active, setActive] = useState(0);
  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get("tab");
    const idx = sections.findIndex((s) => s.key === tab);
    if (idx > 0) setActive(idx);
  }, []);

  const current = sections[active];
  const router = useRouter();

  // B3：封面先展开成大图，位置从被点的那一角长出来，确认后才进项目
  const [preview, setPreview] = useState<{ item: Item; ox: string; oy: string } | null>(null);

  const openPreview = (it: Item, e: React.MouseEvent) => {
    const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setPreview({
      item: it,
      ox: `${Math.max(4, Math.min(96, ((e.clientX - box.left) / box.width) * 100))}%`,
      oy: `${Math.max(4, Math.min(96, ((e.clientY - box.top) / box.height) * 100))}%`,
    });
  };

  useEffect(() => {
    if (!preview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  // 换页的纸页抬起由全局 PaperTurn 接管，这里只负责跳转
  const open = (e: React.MouseEvent, it: Item) => {
    const href = it.href ?? (it.slug ? `/works/${it.slug}` : undefined);
    if (!href) return;
    e.preventDefault();
    router.push(href);
  };

  return (
    <>
      {/* =================== phone / narrow screens =================== */}
      <div className="md:hidden grid-bg min-h-screen px-4 pt-24 pb-16 page-type">
        {/* the four tabs become a row of paper tabs across the top */}
        <div className="flex gap-2 justify-center">
          {sections.map((s, i) => (
            <button
              key={s.key}
              onClick={() => setActive(i)}
              className={`hand zh px-3 py-2.5 text-[13px] leading-none bg-[#fbf9f1] shadow-[0_6px_14px_-8px_rgba(60,45,25,0.5)] transition-transform ${
                i === active
                  ? "text-marker -translate-y-1.5 border-b-2 border-marker"
                  : "text-[#5c5c5c] rotate-[0.6deg]"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        <div key={current.key} className="mt-5 bg-[#f9faf5] border border-[#e6e0cf] shadow-[0_18px_40px_-20px_rgba(60,45,25,0.45)] px-4 pt-8 pb-10 sheet-content">
          <div className="flex items-baseline justify-center gap-2.5">
            <h1 className="hand text-[34px] font-bold text-ink-blue leading-none">{current.title}</h1>
            <span className="note type text-[11px] text-[#6f6f66]">{current.en}</span>
          </div>

          {current.key === "animation" || current.key === "video" ? (
            <AnimationIndex items={current.groups[0].items} open={open} mode="phone" />
          ) : (
            <ProjectIndex groups={current.groups} open={open} mode="phone" preview={openPreview} />
          )}

        </div>

        <Link href="/" className="mt-8 flex items-center gap-2 note text-[13px] text-ink-soft">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/scrapbook/arrow-red.webp" alt="" className="h-6 w-auto rotate-180" />
          回到首页
        </Link>

        <div className="mt-14 flex justify-between note text-[12px] text-ink-soft">
          <span className="type">© 2026 Czzzh</span>
          <span className="type">Hangzhou -- China</span>
        </div>
      </div>

      {/* =================== tablet and up: the standing notebook =================== */}
      <div
        className="hidden md:block grid-bg fixed inset-0 overflow-hidden page-type"
        style={{ "--wb": "min(calc(100vw - 32px), 1280px)" } as React.CSSProperties}
      >
      {/* ===== the notebook: rotates 90° clockwise into the standing view ===== */}
      <div className="absolute left-1/2 top-0 w-[calc(100%-2rem)] max-w-7xl -translate-x-1/2 mt-[88px] pointer-events-none">
        <div className="book-rotate">
          <picture className="block w-full">
            <source media="(min-width: 768px)" srcSet="/assets/scrapbook/notebook-open.webp" />
            <img
              src="/assets/blank.svg"
              alt=""
              width={1888}
              height={971}
              className="w-full h-auto block"
              fetchPriority="high"
              draggable={false}
            />
          </picture>
        </div>
      </div>

      {/* ===== index tabs: dropped half, active card pulled back up ===== */}
      <div
        className="absolute z-10 flex gap-5"
        style={{
          right: "calc(50vw - 0.3675 * var(--wb) + 15px)",
          top: "calc(88px + 0.068 * var(--wb) + " + TABS_DROP + "px)",
        }}
      >
        {sections.map((s, i) => (
          <div
            key={s.key}
            className="transition-transform duration-300 ease-out"
            style={{
              transform: i === active ? `translateY(-${TABS_DROP}px)` : "none",
              zIndex: i === active ? 2 : 1,
            }}
          >
            <button
              onClick={() => setActive(i)}
              className={`tab-card ${i === active ? "tab-card-active" : ""}`}
              style={{ animationDelay: `${1.0 + i * 0.05}s` }}
            >
              <span className="note zh text-[11px] text-[#5c5c5c]">{s.title}</span>
            </button>
          </div>
        ))}
      </div>

      {/* ===== the white sheet ===== */}
      <div
        className="absolute z-20 overflow-y-auto sheet-paper"
        style={{
          left: "calc(50vw - 0.3675 * var(--wb))",
          width: "calc(0.735 * var(--wb))",
          top: "calc(88px + 0.141 * var(--wb))",
          bottom: "0",
        }}
      >
        <div className="skew-layer">
        <div key={current.key} className="pt-16 pb-28 px-16 sheet-content mx-auto max-w-[820px]">
          {/* category as the page title */}
          <div className="flex items-baseline justify-center gap-3">
            <h1 className="hand text-5xl sm:text-6xl font-bold text-ink-blue">{current.title}</h1>
            <span className="note type text-[13px] text-[#6f6f66]">{current.en}</span>
          </div>

          {current.key === "animation" || current.key === "video" ? (
            <FilmStrip
              items={current.groups[0].items
                .filter((it) => it.cover)
                .map((it) => ({
                  key: it.slug ?? it.title,
                  title: it.title,
                  cover: it.cover,
                  thumb: it.thumb,
                  en: it.en,
                  href: it.slug ? `/works/${it.slug}` : it.href,
                }))}
            />
          ) : null}

          {current.key === "animation" || current.key === "video" ? (
            <AnimationIndex items={current.groups[0].items} open={open} mode="desktop" hideCover />
          ) : (
            <ProjectIndex groups={current.groups} open={open} mode="desktop" preview={openPreview} />
          )}

        </div>
        </div>
      </div>


      {/* back arrow */}
      <Link
        href="/"
        className="absolute z-30 hidden md:block group arrow-in"
        style={{ left: "5%", bottom: "6%" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/scrapbook/arrow-red.webp"
          alt="back"
          className="h-8 w-auto photo-shadow group-hover:-translate-x-1 transition-transform"
        />
      </Link>
      </div>

      {/* ===== 纸页抬起转场由 layout 里的 PaperTurn 统一处理 ===== */}

      {/* B3：封面展开 */}
      <AnimatePresence>
        {preview ? (
          <motion.div
            key="preview"
            className="fixed inset-0 z-[9600] flex items-center justify-center p-4 md:p-10"
            style={{ background: "rgb(22 20 18 / 0.46)", backdropFilter: "blur(4px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setPreview(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={preview.item.title}
              className="relative max-h-full w-full max-w-[900px] overflow-y-auto bg-[#fbf9f1] p-2.5 pb-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] md:p-4 md:pb-7"
              style={{ transformOrigin: `${preview.ox} ${preview.oy}` }}
              initial={{ scale: 0.34, opacity: 0.55 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 210, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <span className="tape -top-2 left-8 rotate-[-3deg]" style={{ width: 52, height: 13 }} />
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="关闭"
                className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center bg-[#fbf9f1]/85 text-[18px] leading-none text-[#6b6557] hover:text-marker md:right-3 md:top-3"
              >
                ×
              </button>

              {preview.item.cover ? (
                <picture className="block overflow-hidden bg-[#f1eee3]">
                  <source media="(max-width: 767px)" srcSet={preview.item.thumb ?? preview.item.cover} />
                  <img
                    src={preview.item.cover}
                    alt={preview.item.title}
                    decoding="async"
                    className="block max-h-[58vh] w-full object-contain"
                  />
                </picture>
              ) : null}

              <div className="px-3 pt-4 md:px-4 md:pt-5">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="hand text-[26px] font-bold text-ink-blue leading-none md:text-[34px]">
                    {preview.item.title}
                  </h2>
                  <span className="note type text-[11px] text-[#6f6f66] md:text-[12.5px]">
                    {preview.item.en}
                  </span>
                </div>
                {preview.item.desc ? (
                  <p className="note mt-2.5 max-w-[620px] text-[13px] leading-[1.7] text-[#2f2f2c] md:text-[14px]">
                    {preview.item.desc}
                  </p>
                ) : null}
                <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
                  {preview.item.meta?.map((m) => (
                    <span key={m} className="note text-[11px] text-[#7d7d73]">
                      · {m}
                    </span>
                  ))}
                </div>

                {(() => {
                  const href = preview.item.href ?? (preview.item.slug ? `/works/${preview.item.slug}` : undefined);
                  if (!href) return null;
                  return (
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={href}
                        data-sfx="turn"
                        className="inline-flex items-center gap-2 bg-marker px-4 py-2.5 hand text-[13px] font-bold text-[#fbf9f1] shadow-[3px_3px_0_rgba(43,43,43,0.85)] transition-transform hover:-translate-y-0.5 md:text-[14px]"
                      >
                        <span
                          className="inline-block h-0 w-0 border-y-[5px] border-y-transparent border-l-[8px] border-l-current"
                          aria-hidden
                        />
                        {preview.item.cta ?? "进入项目"}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setPreview(null)}
                        className="note text-[12px] text-[#6b6557] underline underline-offset-4 hover:text-marker"
                      >
                        先看看，关掉
                      </button>
                    </div>
                  );
                })()}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
