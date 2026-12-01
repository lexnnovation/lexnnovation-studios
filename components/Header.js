"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, app, site } from "@/lib/site";
import { RecivaLogo } from "@/components/Icons";

function SunIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function ThemeButton({ isDark, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid h-10 w-10 place-items-center rounded-full text-ink-500 transition hover:bg-ink-900/5 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-white/10 dark:hover:text-white"
    >
      {isDark ? <SunIcon className="h-[18px] w-[18px]" /> : <MoonIcon className="h-[18px] w-[18px]" />}
    </button>
  );
}

// The bar itself. `floating` = the fixed site header (goes glassy once scrolled);
// otherwise it renders in place, which the design preview uses to show each theme.
export function NavBar({ floating = false, scrolled = true, isDark = false, onToggleTheme, onOpenMenu, pathname = "/" }) {
  return (
    <div
      className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-3 py-2.5 transition-all duration-300 sm:px-4 ${
        scrolled
          ? "border-ink-900/[0.07] bg-white shadow-[0_8px_30px_-12px_rgba(7,11,18,0.18)] md:bg-white/75 md:backdrop-blur-xl dark:border-white/10 dark:bg-ink-900 dark:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] md:dark:bg-ink-900/70"
          : "border-transparent bg-transparent"
      } ${floating ? "" : "relative"}`}
    >
      <Link href="/" aria-label="Reciva AI home" className="flex items-center gap-2 pl-1 text-ink-900 dark:text-white">
        <RecivaLogo markClassName="h-7 w-auto" />
      </Link>

      {/* Links sit in a soft segmented track; hover lifts a pill behind the label. */}
      <nav className="hidden items-center gap-1 rounded-full bg-ink-900/[0.04] p-1 lg:flex dark:bg-white/[0.06]">
        {navLinks.map((l) => {
          const isActive = !l.href.startsWith("/#") && l.href === pathname;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                isActive
                  ? "bg-white text-ink-900 shadow-sm dark:bg-ink-700 dark:text-white"
                  : "text-ink-500 hover:bg-white hover:text-ink-900 hover:shadow-sm dark:text-ink-300 dark:hover:bg-ink-700 dark:hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-1 sm:gap-1.5">
        <ThemeButton isDark={isDark} onClick={onToggleTheme} />
        <a
          href={app.loginUrl}
          className="hidden rounded-full px-4 py-2 text-sm font-semibold text-ink-700 transition hover:bg-ink-900/5 sm:inline-block dark:text-ink-200 dark:hover:bg-white/10"
        >
          Log in
        </a>
        <a
          href={app.signupUrl}
          className="group hidden items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_20px_-8px_rgba(5,150,105,0.8),inset_0_1px_0_rgba(255,255,255,0.25)] transition hover:bg-brand-500 sm:inline-flex"
        >
          Get started
          <span className="transition group-hover:translate-x-0.5">→</span>
        </a>
        <button
          onClick={onOpenMenu}
          aria-label="Open menu"
          className="grid h-10 w-10 place-items-center rounded-full text-ink-800 hover:bg-ink-900/5 lg:hidden dark:text-ink-100 dark:hover:bg-white/10"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 8h16M8 16h12" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function Header() {
  const [theme, setTheme] = useState("light");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll + close on Escape while the full-screen menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  const isDark = theme === "dark";

  // Campaign landing page: no header, just a small fixed theme toggle.
  if (pathname.startsWith("/meta-business-support")) {
    return (
      <div className="fixed right-4 top-4 z-50 rounded-full border border-ink-900/10 bg-white shadow-sm sm:right-6 sm:top-6 dark:border-white/10 dark:bg-ink-900">
        <ThemeButton isDark={isDark} onClick={toggleTheme} />
      </div>
    );
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <NavBar
          floating
          scrolled={scrolled}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onOpenMenu={() => setOpen(true)}
          pathname={pathname}
        />
      </header>

      {/* Full-screen mobile menu: sibling of <header>; display:none when closed
          so it can never intercept touches. */}
      <div
        className={`fixed inset-0 z-[200] overflow-y-auto bg-[#f7f8f6] lg:hidden dark:bg-ink-950 ${open ? "flex flex-col" : "hidden"}`}
        aria-hidden={!open}
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(60%_60%_at_50%_100%,rgba(16,185,129,0.18),transparent_70%)] dark:bg-[radial-gradient(60%_60%_at_50%_100%,rgba(16,185,129,0.3),transparent_70%)]" />
        <div className="relative flex h-full flex-col px-5 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" onClick={() => setOpen(false)} className="pl-1 text-ink-900 dark:text-white">
              <RecivaLogo markClassName="h-7 w-auto" />
            </Link>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center rounded-full bg-ink-900/5 text-ink-800 dark:bg-white/10 dark:text-ink-100"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav className="mt-12 flex flex-col">
            {navLinks.map((l, i) => {
              const isActive = !l.href.startsWith("/#") && l.href === pathname;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`reveal group flex items-center justify-between border-b border-ink-900/[0.06] py-5 font-display text-[2rem] font-bold leading-none tracking-[-0.03em] dark:border-white/[0.06] ${
                    isActive ? "text-brand-600 dark:text-brand-400" : "text-ink-900 dark:text-white"
                  }`}
                  style={{ animationDelay: `${0.05 + i * 0.05}s` }}
                >
                  {l.label}
                  <span className="text-xl text-ink-300 transition group-hover:translate-x-1 group-hover:text-brand-500">→</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto flex flex-col gap-3 pb-6 pt-10">
            <a
              href={app.signupUrl}
              className="rounded-full bg-brand-600 px-5 py-4 text-center text-base font-semibold text-white shadow-[0_10px_30px_-10px_rgba(5,150,105,0.7)]"
            >
              Get started →
            </a>
            <a
              href={app.loginUrl}
              className="rounded-full border border-ink-900/10 bg-white px-5 py-4 text-center text-base font-semibold text-ink-800 dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              Log in
            </a>
            <div className="mt-2 flex items-center justify-between text-sm text-ink-500 dark:text-ink-300">
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-brand-600">
                Chat with us on WhatsApp
              </a>
              <button onClick={toggleTheme} className="flex items-center gap-2 font-medium">
                {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
                {isDark ? "Light" : "Dark"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
