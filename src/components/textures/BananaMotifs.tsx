"use client";
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import type { Diet } from "@/types/kitchen";

export const ease = [0.22, 1, 0.36, 1] as const;
export const Motion = ({ children }: { children: ReactNode }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;

export const Unfurl = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div className={className} style={{ originX: 0, originY: 1 }} initial={{ opacity: 0, rotate: -2.5, y: 24, scale: 0.97 }}
    whileInView={{ opacity: 1, rotate: 0, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease }}>{children}</motion.div>
);

export const Leaf = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 200" className={className} aria-hidden="true">
    <path d="M50 2C92 40 100 130 52 186C4 140 6 45 50 2Z" fill="currentColor" />
    <path d="M50 8Q56 100 50 198" stroke="#F2B729" strokeWidth="1.6" fill="none" />
    {[40, 65, 90, 115, 140].map((y) => <path key={y} d={`M52 ${y + 15}L84 ${y - 8}M52 ${y + 15}L18 ${y - 8}`} stroke="#FAF9F4" strokeOpacity=".22" fill="none" />)}
  </svg>
);

export function DriftLeaf({ className }: { className: string }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 400]);
  return <motion.div style={{ y }} className={`pointer-events-none absolute ${className}`} aria-hidden="true"><Leaf className="h-full w-full rotate-[32deg]" /></motion.div>;
}

export const Steam = () => (
  <svg viewBox="0 0 30 24" className="steam h-6 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    {[5, 15, 25].map((x) => <path key={x} d={`M${x} 20c-5-5 5-9 0-16`} />)}
  </svg>
);

export const Midrib = ({ from, to }: { from: string; to: string }) => (
  <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="block h-10 w-full" style={{ background: from }} aria-hidden="true">
    <path d="M0 34Q600-12 1200 34V60H0Z" fill={to} /><path d="M0 34Q600-12 1200 34" stroke="#F2B729" strokeWidth="2" fill="none" />
  </svg>
);

const marks: Record<Diet, string> = { veg: "#2F6B33", egg: "#B7820A", "non-veg": "#B4472B" };
export const DietMark = ({ diet }: { diet: Diet }) => (
  <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 rounded-sm bg-white" role="img" aria-label={diet}>
    <rect x="1" y="1" width="14" height="14" fill="none" stroke={marks[diet]} strokeWidth="1.5" />
    {diet === "non-veg" ? <path d="M8 4l4 7H4z" fill={marks[diet]} /> : <circle cx="8" cy="8" r="3.5" fill={marks[diet]} />}
  </svg>
);
