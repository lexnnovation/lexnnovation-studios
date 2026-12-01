"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, getStartedUrl, legalLinks, socials } from "@/lib/site";
import ObfuscatedEmail from "@/components/ObfuscatedEmail";
import { RecivaLogo, XIcon, LinkedInIcon } from "@/components/Icons";

const socialIcons = { x: XIcon, linkedin: LinkedInIcon };

const linkClass = "text-sm text-ink-300 transition hover:text-brand-400";

// The footer is always dark, in both themes, so it uses fixed dark-surface colours
// rather than dark: variants.
export default function Footer() {
  const pathname = usePathname();
  // Campaign landing page: no social links, one less exit off the funnel.
  const showSocials = !pathname.startsWith("/meta-business-support");

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-950 text-white">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(50%_100%_at_50%_100%,rgba(16,185,129,0.12),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            {/* Company */}
            <div className="flex items-center gap-2 font-display text-lg font-bold">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-ink-950">L</span>
              <span>
                Lexnnovation<span className="text-brand-400"> Studios</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-300">
              Software Development & AI Automation Studio. We build Reciva AI, our AI receptionist, and custom
              software for businesses in Ghana and beyond.
            </p>
            <p className="mt-4 text-sm text-ink-400">{site.location}</p>

            {/* Product */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] py-3 pl-3 pr-5">
              <RecivaLogo tone="light" markClassName="h-7 w-auto" showName={false} />
              <div className="leading-tight">
                <div className="text-sm font-bold">Reciva AI</div>
                <div className="text-xs text-ink-400">
                  A product of {site.name} · {site.location}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold">Company</h3>
            <ul className="mt-4 space-y-3">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={getStartedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 transition hover:text-brand-300"
                >
                  Get started
                  <span className="transition group-hover:translate-x-0.5">→</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold">Get in touch</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <ObfuscatedEmail className={linkClass} />
              </li>
            </ul>
            {showSocials && (
              <div className="mt-5 flex gap-3">
                {socials.map((s) => {
                  const Icon = socialIcons[s.icon];
                  return (
                    <a
                      key={s.href}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-ink-300 transition hover:border-brand-400 hover:text-brand-400"
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 border-t border-white/[0.08] pt-6 text-sm text-ink-400">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
