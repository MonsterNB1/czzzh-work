"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { R2_MEDIA_BASE } from "@/lib/site";
import "./share.css";

const CARD_HTML = `<img id="c1" alt="" decoding="async" src="${R2_MEDIA_BASE}/og/paper-1.png">
<img id="c2" alt="" decoding="async" src="${R2_MEDIA_BASE}/og/paper-2.png">
<img id="c3" alt="" decoding="async" src="${R2_MEDIA_BASE}/og/paper-3.png">
<div class="pn" id="c1txt">
  <div style="left:648px;top:130px;font-size:46px;letter-spacing:0.04em">XXX</div>
  <div style="left:652px;top:184px;font-size:22px;letter-spacing:0.18em">xxx · xxx · xxx</div>
  <div style="left:654px;top:222px;font-size:14px;letter-spacing:0.26em">xxx xxx xx xxx xxx</div>
</div>
<div class="pn" id="c2txt">
  <div style="left:239px;top:71px;font-size:42px;letter-spacing:0.04em">XXX</div>
  <div style="left:242px;top:121px;font-size:21px;letter-spacing:0.18em">xxx · xxx · xxx</div>
  <div style="left:244px;top:157px;font-size:14px;letter-spacing:0.26em">xxx xxx xx xxx xxx</div>
</div>
<div class="pn" id="c3txt">
  <div style="left:20px;top:257px;font-size:44px;letter-spacing:0.04em">XXX</div>
  <div style="left:24px;top:311px;font-size:22px;letter-spacing:0.18em">xxx · xxx · xxx</div>
  <div style="left:26px;top:349px;font-size:14px;letter-spacing:0.26em">xxx xxx xx xxx xxx</div>
</div>
<div id="pshadow"></div>
<img id="tw" alt="" decoding="async" src="${R2_MEDIA_BASE}/og/typewriter-4k.webp">
<img id="ruler" alt="" decoding="async" src="${R2_MEDIA_BASE}/og/ruler-4k.png">
<img id="ptrL" alt="" decoding="async" src="${R2_MEDIA_BASE}/og/pointer-l-4k.png">
<img id="ptrR" alt="" decoding="async" src="${R2_MEDIA_BASE}/og/pointer-r-4k.png">
<div id="tshadow"></div>
<div id="sheet">
<div id="paper"></div>
<div id="txt">
  <div class="t" id="k">PORTFOLIO</div>
  <div class="t" id="b">czzzh</div>
  <div class="t" id="n">蔡振昊作品集</div>
  <div class="t" id="s">动画 · 视觉设计 · 后期 · AIGC</div>
</div>
<div id="url">www.czzzh.work</div>
<svg id="stamp" width="152" height="184" viewBox="0 0 152 184">
  <defs><mask id="perf"><rect width="152" height="184" fill="#fff"/><g fill="#000"><circle cx="7.6" cy="0.0" r="4.6"/><circle cx="7.6" cy="184.0" r="4.6"/><circle cx="22.8" cy="0.0" r="4.6"/><circle cx="22.8" cy="184.0" r="4.6"/><circle cx="38.0" cy="0.0" r="4.6"/><circle cx="38.0" cy="184.0" r="4.6"/><circle cx="53.2" cy="0.0" r="4.6"/><circle cx="53.2" cy="184.0" r="4.6"/><circle cx="68.4" cy="0.0" r="4.6"/><circle cx="68.4" cy="184.0" r="4.6"/><circle cx="83.6" cy="0.0" r="4.6"/><circle cx="83.6" cy="184.0" r="4.6"/><circle cx="98.8" cy="0.0" r="4.6"/><circle cx="98.8" cy="184.0" r="4.6"/><circle cx="114.0" cy="0.0" r="4.6"/><circle cx="114.0" cy="184.0" r="4.6"/><circle cx="129.2" cy="0.0" r="4.6"/><circle cx="129.2" cy="184.0" r="4.6"/><circle cx="144.4" cy="0.0" r="4.6"/><circle cx="144.4" cy="184.0" r="4.6"/><circle cx="0.0" cy="7.7" r="4.6"/><circle cx="152.0" cy="7.7" r="4.6"/><circle cx="0.0" cy="23.0" r="4.6"/><circle cx="152.0" cy="23.0" r="4.6"/><circle cx="0.0" cy="38.3" r="4.6"/><circle cx="152.0" cy="38.3" r="4.6"/><circle cx="0.0" cy="53.7" r="4.6"/><circle cx="152.0" cy="53.7" r="4.6"/><circle cx="0.0" cy="69.0" r="4.6"/><circle cx="152.0" cy="69.0" r="4.6"/><circle cx="0.0" cy="84.3" r="4.6"/><circle cx="152.0" cy="84.3" r="4.6"/><circle cx="0.0" cy="99.7" r="4.6"/><circle cx="152.0" cy="99.7" r="4.6"/><circle cx="0.0" cy="115.0" r="4.6"/><circle cx="152.0" cy="115.0" r="4.6"/><circle cx="0.0" cy="130.3" r="4.6"/><circle cx="152.0" cy="130.3" r="4.6"/><circle cx="0.0" cy="145.7" r="4.6"/><circle cx="152.0" cy="145.7" r="4.6"/><circle cx="0.0" cy="161.0" r="4.6"/><circle cx="152.0" cy="161.0" r="4.6"/><circle cx="0.0" cy="176.3" r="4.6"/><circle cx="152.0" cy="176.3" r="4.6"/></g></mask></defs>
  <g mask="url(#perf)">
    <rect width="152" height="184" fill="#fbf6e8"/>
    <rect x="12" y="12" width="128" height="160" fill="none" stroke="#2b4bd8" stroke-width="2.6"/>
    <rect x="17.5" y="17.5" width="117" height="149" fill="none" stroke="#2b4bd8" stroke-width="1" opacity="0.5"/>
    <text x="76.0" y="44" text-anchor="middle" font-family="SharePT" font-size="8.6" letter-spacing="2.1" fill="#2b4bd8">PORTFOLIO</text>
    <path d="M 0 -8 C 1.6 -3 3 -1.6 8 0 C 3 1.6 1.6 3 0 8 C -1.6 3 -3 1.6 -8 0 C -3 -1.6 -1.6 -3 0 -8 Z" transform="translate(76.0,96) scale(2.0)" fill="#d9303a"/>
        <line x1="32" y1="139" x2="120" y2="139" stroke="#2b4bd8" stroke-width="1" opacity="0.5"/>
    <text x="76.0" y="157" text-anchor="middle" font-family="SharePT" font-size="7.6" letter-spacing="1.5" fill="#777263">HANGZHOU · 2026</text>
  </g>
</svg>
<svg id="postmark" width="540" height="240" viewBox="0 0 540 240">
  <defs>
    <path id="arcTop" d="M 40,118 A 78,78 0 0 1 196,118"/>
    <path id="arcBot" d="M 28,118 A 90,90 0 0 0 208,118"/>
  </defs>
  <g fill="none" stroke="#2b4bd8">
    <circle cx="118" cy="118" r="96" stroke-width="4.6"/>
    <circle cx="118" cy="118" r="64" stroke-width="1.8"/>
    <g stroke-width="4.4" opacity="0.78" fill="none"><path d="M 222.0,98.0 L 226.0,101.8 L 230.0,104.0 L 234.0,103.7 L 238.0,101.0 L 242.0,97.0 L 246.0,93.4 L 250.0,91.8 L 254.0,92.8 L 258.0,96.0 L 262.0,100.0 L 266.0,103.2 L 270.0,104.2 L 274.0,102.6 L 278.0,99.0 L 282.0,95.0 L 286.0,92.3 L 290.0,92.0 L 294.0,94.2 L 298.0,98.0 L 302.0,101.8 L 306.0,104.0 L 310.0,103.7 L 314.0,101.0 L 318.0,97.0 L 322.0,93.4 L 326.0,91.8 L 330.0,92.8 L 334.0,96.0 L 338.0,100.0 L 342.0,103.2 L 346.0,104.2 L 350.0,102.6 L 354.0,99.0 L 358.0,95.0 L 362.0,92.3 L 366.0,92.0 L 370.0,94.2 L 374.0,98.0 L 378.0,101.8 L 382.0,104.0 L 386.0,103.7 L 390.0,101.0 L 394.0,97.0 L 398.0,93.4 L 402.0,91.8 L 406.0,92.8 L 410.0,96.0 L 414.0,100.0 L 418.0,103.2 L 422.0,104.2 L 426.0,102.6 L 430.0,99.0"/> <path d="M 222.0,118.0 L 226.0,121.8 L 230.0,124.0 L 234.0,123.7 L 238.0,121.0 L 242.0,117.0 L 246.0,113.4 L 250.0,111.8 L 254.0,112.8 L 258.0,116.0 L 262.0,120.0 L 266.0,123.2 L 270.0,124.2 L 274.0,122.6 L 278.0,119.0 L 282.0,115.0 L 286.0,112.3 L 290.0,112.0 L 294.0,114.2 L 298.0,118.0 L 302.0,121.8 L 306.0,124.0 L 310.0,123.7 L 314.0,121.0 L 318.0,117.0 L 322.0,113.4 L 326.0,111.8 L 330.0,112.8 L 334.0,116.0 L 338.0,120.0 L 342.0,123.2 L 346.0,124.2 L 350.0,122.6 L 354.0,119.0 L 358.0,115.0 L 362.0,112.3 L 366.0,112.0 L 370.0,114.2 L 374.0,118.0 L 378.0,121.8 L 382.0,124.0 L 386.0,123.7 L 390.0,121.0 L 394.0,117.0 L 398.0,113.4 L 402.0,111.8 L 406.0,112.8 L 410.0,116.0 L 414.0,120.0 L 418.0,123.2 L 422.0,124.2 L 426.0,122.6 L 430.0,119.0"/> <path d="M 222.0,138.0 L 226.0,141.8 L 230.0,144.0 L 234.0,143.7 L 238.0,141.0 L 242.0,137.0 L 246.0,133.4 L 250.0,131.8 L 254.0,132.8 L 258.0,136.0 L 262.0,140.0 L 266.0,143.2 L 270.0,144.2 L 274.0,142.6 L 278.0,139.0 L 282.0,135.0 L 286.0,132.3 L 290.0,132.0 L 294.0,134.2 L 298.0,138.0 L 302.0,141.8 L 306.0,144.0 L 310.0,143.7 L 314.0,141.0 L 318.0,137.0 L 322.0,133.4 L 326.0,131.8 L 330.0,132.8 L 334.0,136.0 L 338.0,140.0 L 342.0,143.2 L 346.0,144.2 L 350.0,142.6 L 354.0,139.0 L 358.0,135.0 L 362.0,132.3 L 366.0,132.0 L 370.0,134.2 L 374.0,138.0 L 378.0,141.8 L 382.0,144.0 L 386.0,143.7 L 390.0,141.0 L 394.0,137.0 L 398.0,133.4 L 402.0,131.8 L 406.0,132.8 L 410.0,136.0 L 414.0,140.0 L 418.0,143.2 L 422.0,144.2 L 426.0,142.6 L 430.0,139.0"/></g>
  </g>
  <g fill="#2b4bd8">
    <text font-family="SharePT" font-size="13.4" letter-spacing="2.1"><textPath href="#arcTop" startOffset="50%" text-anchor="middle">PORTFOLIO · VISUAL DESIGN</textPath></text>
    <text font-family="SharePT" font-size="13.4" letter-spacing="2.2"><textPath href="#arcBot" startOffset="50%" text-anchor="middle">HANGZHOU · CHINA · 2026</textPath></text>
    <text x="118" y="126" text-anchor="middle" font-family="SharePT" font-size="25" letter-spacing="2">2026</text>
  </g>
  <g stroke="#2b4bd8" stroke-width="1.8" opacity="0.8">
    <line x1="76" y1="96" x2="160" y2="96"/>
    <line x1="76" y1="140" x2="160" y2="140"/>
  </g>
</svg>
</div>`;

export default function ShareCard() {
  const pageRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fit = () => {
      const view = viewRef.current;
      const stage = stageRef.current;
      if (!view || !stage) return;
      const w = view.clientWidth;
      const h = view.clientHeight;
      // Always fit the whole 1920x1080 stage by width; the spare space shows a continuous
      // cream grid on .share-page whose spacing/offset is synced to the scaled stage,
      // so any window ratio is filled seamlessly with no letterbox bars and no cropping.
      const k = w / 1920;
      const ty = (h - 1080 * k) / 2;
      stage.style.transform = `translate(0px, ${ty}px) scale(${k})`;
      const page = pageRef.current;
      if (page) {
        const cell = 30.9444 * k;
        page.style.backgroundSize = `${cell}px ${cell}px`;
        page.style.backgroundPosition = `${29 * k}px ${ty + 29 * k}px`;
      }
    };
    fit();
    window.addEventListener("resize", fit);

    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("resize", fit);
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, []);

  return (
    <div className="share-page" ref={pageRef}>
      <Link href="/" className="share-back" aria-label="返回主页">
        <span aria-hidden>←</span> 返回主页
      </Link>
      <div className="share-view" ref={viewRef}>
        <div
          className="share-stage"
          ref={stageRef}
          dangerouslySetInnerHTML={{ __html: CARD_HTML }}
        />
      </div>
    </div>
  );
}
