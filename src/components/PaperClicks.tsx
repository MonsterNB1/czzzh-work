"use client";

import { useEffect } from "react";
import { playInk, playPaper, playTap, prefetchPaperSfx, unlockAudio } from "@/lib/sfx";

/**
 * E3 — 声音分三层：
 *   data-sfx="turn" → 翻纸，进项目那一下；
 *   data-sfx="tap"  → 纸标签被按下，轻闷响；
 *   data-sfx="ink"  → 笔尖擦纸，只给悬停时描边/划线用。
 * data-sfx="off" 的子树整段静音。
 */
export default function PaperClicks() {
  useEffect(() => {
    prefetchPaperSfx();

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-sfx='off']")) return;

      if (target.closest("[data-sfx='tap']")) {
        playTap();
        return;
      }

      const link = target.closest("a[data-sfx='turn']") as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href") ?? "";
      if (!href || href === "#") return;

      playPaper();
    };

    // 只在真正移到新元素时响一次；同一块里挪动不重复
    let lastInkEl: Element | null = null;
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-sfx='off']")) return;
      const hit = target.closest("[data-sfx='ink']");
      if (!hit || hit === lastInkEl) return;
      lastInkEl = hit;
      playInk(0.9);
    };
    const onOut = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const hit = target.closest("[data-sfx='ink']");
      if (hit && hit === lastInkEl && !hit.contains(e.relatedTarget as Node | null)) {
        lastInkEl = null;
      }
    };

    // 第一次按下时补一次预取 + 解锁，防止页面加载时网络被别的资源占满
    const prime = () => {
      prefetchPaperSfx();
      unlockAudio();
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", onOver, true);
    document.addEventListener("pointerout", onOut, true);
    window.addEventListener("pointerdown", prime, { once: true, capture: true });
    window.addEventListener("keydown", prime, { once: true, capture: true });

    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", onOver, true);
      document.removeEventListener("pointerout", onOut, true);
      window.removeEventListener("pointerdown", prime, true);
      window.removeEventListener("keydown", prime, true);
    };
  }, []);

  return null;
}
