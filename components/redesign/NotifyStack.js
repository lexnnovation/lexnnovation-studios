"use client";

import { useEffect, useState } from "react";
import { FeatureIcon } from "@/components/Icons";

// A notification stack that keeps receiving leads: every few seconds a new one
// swipes down onto the front, and the older ones slide back and fade behind it.
// Sample leads only, one per use-case vertical.
const leads = [
  { name: "Kofi", detail: "2-bed, East Legon" },
  { name: "Ama", detail: "Black sneakers, size 42" },
  { name: "Yaw", detail: "Dental cleaning, Friday 10am" },
  { name: "Efua", detail: "New brand website" },
  { name: "Kwame", detail: "3-bed house, Airport Hills" },
  { name: "Abena", detail: "Braids appointment, Saturday" },
];

const DEPTHS = 3; // cards kept in the stack (front + 2 behind)

export default function NotifyStack() {
  // Each arrival gets a unique id so React keeps the same element as it moves
  // back through the stack, which lets the CSS transitions animate it.
  const [count, setCount] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setCount((c) => c + 1), 1800);
    return () => clearInterval(t);
  }, []);

  // newest first: ids count-1, count-2, ... (one extra so the leaving card can fade out)
  const items = [];
  for (let d = 0; d <= DEPTHS; d++) {
    const id = count - 1 - d;
    if (id < 0) break;
    items.push({ id, depth: d, lead: leads[id % leads.length] });
  }

  return (
    <div className="relative h-36" aria-live="off">
      {items.map(({ id, depth, lead }) => (
        <div
          key={id}
          className={`absolute inset-x-0 top-7 transition-all duration-[125ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${depth === 0 && id > 0 ? "notify-in" : ""}`}
          style={{
            transform: `translateY(${-depth * 12}px) scale(${1 - depth * 0.05})`,
            opacity: depth >= DEPTHS ? 0 : 1,
            zIndex: 10 - depth,
          }}
        >
          <div
            className={`flex items-center gap-3 rounded-2xl border p-3.5 transition-colors duration-[125ms] ${
              depth === 0
                ? "border-ink-900/[0.06] bg-white shadow-[0_12px_30px_-12px_rgba(7,11,18,0.25)] dark:border-white/10 dark:bg-ink-800"
                : depth === 1
                  ? "border-transparent bg-ink-50 shadow-sm dark:bg-ink-700"
                  : "border-transparent bg-ink-100 dark:bg-ink-800/80"
            }`}
          >
            <div className={`flex min-w-0 items-center gap-3 transition-opacity duration-75 ${depth === 0 ? "opacity-100" : "opacity-0"}`}>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-500 text-white">
                <FeatureIcon name="lead" className="[&_svg]:h-5 [&_svg]:w-5" />
              </span>
              <div className="min-w-0 leading-tight">
                <div className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-900 dark:text-white">
                  New qualified lead
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                </div>
                <div className="truncate text-xs text-ink-400">
                  {lead.name} · {lead.detail} · now
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
