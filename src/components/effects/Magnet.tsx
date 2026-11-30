"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * A3 — 纸片磁吸。
 * 鼠标在纸片附近时，纸片朝指针方向轻轻挪一点、角度也跟着偏一点；
 * 离开后弹回原位。触屏没有 hover，直接不启用。
 */
export default function Magnet({
  children,
  className,
  strength = 0.22,
  max = 13,
  swing = 2.2,
  baseRotate = 0,
}: {
  children: ReactNode;
  className?: string;
  /** 指针离中心多远，纸片走多远（0.22 约为四分之一） */
  strength?: number;
  /** 最大位移，像素 */
  max?: number;
  /** 最大角度偏移，度 */
  swing?: number;
  /** 纸片原本的倾角，磁吸偏移会叠加在它上面 */
  baseRotate?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const mr = useMotionValue(0);

  const spring = { stiffness: 180, damping: 17, mass: 0.5 };
  const x = useSpring(mx, spring);
  const y = useSpring(my, spring);
  const rotation = useSpring(mr, spring);
  const rotate = useTransform(rotation, (v) => baseRotate + v);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    const dx = e.clientX - (box.left + box.width / 2);
    const dy = e.clientY - (box.top + box.height / 2);
    const clamp = (v: number) => Math.max(-max, Math.min(max, v));
    mx.set(clamp(dx * strength));
    my.set(clamp(dy * strength));
    const lean = Math.max(-swing, Math.min(swing, (dx / box.width) * swing * 2));
    mr.set(-lean);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
    mr.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y, rotate }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onBlur={reset}
    >
      {children}
    </motion.div>
  );
}
