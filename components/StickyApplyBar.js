"use client";
import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";

// Hidden while the #apply form itself is on screen, so it never covers a field.
export default function StickyApplyBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("apply");
    if (!target) return;
    const obs = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting));
    obs.observe(target);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white/95 p-3 backdrop-blur transition-transform duration-300 dark:border-zinc-800 dark:bg-zinc-950/95 lg:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <a
        href="#apply"
        onClick={() => track("free_support_cta_click", { placement: "sticky_bar" })}
        className="block w-full rounded-full bg-zinc-950 px-6 py-3.5 text-center text-base font-semibold text-white shadow-lg transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
      >
        Get Free Support
      </a>
    </div>
  );
}
