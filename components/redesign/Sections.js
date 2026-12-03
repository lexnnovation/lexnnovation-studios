import { RecivaLogo } from "@/components/Icons";
import { site, getStartedUrl, trustBadges } from "@/lib/site";
import HeroVisual from "@/components/redesign/HeroVisual";

function WhatsAppGlyph({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.6-.1 1.2z" />
    </svg>
  );
}

export function Hero({ className = "" }) {
  return (
    <section className={`relative isolate overflow-hidden ${className}`}>
      {/* Static background, cheap to draw: soft emerald glows as plain gradients
          (no blur filters) and a faint dot grid. Nothing animates. */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(40%_50%_at_85%_10%,rgba(110,231,183,0.30),transparent_70%),radial-gradient(35%_45%_at_70%_90%,rgba(153,246,228,0.30),transparent_70%),radial-gradient(35%_45%_at_0%_30%,rgba(209,250,229,0.6),transparent_70%)] dark:bg-[radial-gradient(40%_50%_at_85%_10%,rgba(16,185,129,0.22),transparent_70%),radial-gradient(35%_45%_at_70%_90%,rgba(20,184,166,0.12),transparent_70%),radial-gradient(35%_45%_at_0%_30%,rgba(4,120,87,0.14),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="dot-grid -z-10" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 pb-24 pt-8 sm:px-8 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] xl:grid-cols-[1.15fr_0.85fr] lg:pb-32 lg:pt-28">
        <div className="text-center lg:text-left">
          <span className="reveal inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-white/70 py-1.5 pl-1.5 pr-4 text-xs font-medium text-ink-600 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-ink-300">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-ink-50 dark:bg-ink-800">
              <RecivaLogo showName={false} markClassName="h-3 w-auto" />
            </span>
            Reciva AI · by Lexnnovation Studios
          </span>

          {/* Fixed line breaks from tablet up: Your WhatsApp / Receptionist that /
              never sleeps, / so you can. Phones wrap naturally. */}
          <h1
            className="display reveal mt-7 text-[clamp(2.25rem,10.5vw,3.35rem)] leading-[0.98] tracking-[-0.045em] text-ink-900 sm:text-[4.6rem] lg:text-[3.25rem] xl:text-[4.6rem] dark:text-white"
            style={{ animationDelay: "0.08s" }}
          >
            <span className="sm:block sm:whitespace-nowrap">
              Your <span className="accent-word">WhatsApp</span>
            </span>{" "}
            <span className="sm:block sm:whitespace-nowrap">
              <span className="accent-word">Receptionist</span>
              <span className="lg:hidden"> that</span>
            </span>{" "}
            <span className="sm:block sm:whitespace-nowrap">
              <span className="hidden lg:inline">that </span>never sleeps,
            </span>{" "}
            <span className="sm:block sm:whitespace-nowrap">so you can.</span>
          </h1>

          <p
            className="reveal mx-auto mt-7 max-w-xl text-base leading-relaxed sm:text-lg text-ink-500 lg:mx-0 dark:text-ink-300"
            style={{ animationDelay: "0.16s" }}
          >
            Reciva AI replies to your customers on WhatsApp in seconds, asks the right questions, and
            captures every lead automatically. Wake up to qualified leads instead of missed messages.
          </p>

          <div
            className="reveal mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
            style={{ animationDelay: "0.24s" }}
          >
            <a
              href={getStartedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-base font-semibold text-white shadow-[0_10px_30px_-10px_rgba(5,150,105,0.7),inset_0_1px_0_rgba(255,255,255,0.25)] transition hover:bg-brand-500"
            >
              Get started
              <span className="transition group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-900/10 bg-white/70 px-8 py-4 text-base font-semibold text-ink-800 backdrop-blur transition hover:border-ink-900/20 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              <WhatsAppGlyph className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              Try Reciva AI
            </a>
          </div>

          <ul
            className="reveal mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] text-ink-400 lg:justify-start"
            style={{ animationDelay: "0.32s" }}
          >
            {trustBadges.slice(0, 3).map((b) => (
              <li key={b} className="flex items-center gap-1.5">
                <span className="text-brand-600 dark:text-brand-400">✓</span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

// The closing CTA is a dark emerald panel in BOTH themes. In dark mode it lifts
// off the page with a lighter navy surface, an emerald edge, and a stronger glow.
export function FinalCta() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink-950 px-6 py-20 text-center ring-1 ring-ink-900/5 sm:px-16 sm:py-24 dark:bg-ink-900 dark:ring-brand-400/25 dark:shadow-[0_0_120px_-30px_rgba(16,185,129,0.45)]">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_70%_at_50%_100%,rgba(16,185,129,0.35),transparent_70%)] dark:bg-[radial-gradient(60%_80%_at_50%_100%,rgba(16,185,129,0.5),transparent_70%)]" />
        <img
          src="/reciva/mark-light.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[36rem] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.09] blur-[10px]"
        />

        <RecivaLogo tone="light" markClassName="h-10 w-auto" showName={false} className="justify-center" />
        <h2 className="display mx-auto mt-8 max-w-3xl text-4xl leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl">
          Ready to stop missing customers?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-ink-300">
          Set up Reciva AI on your WhatsApp and let it answer, qualify, and capture every lead, day and night.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={getStartedUrl}
              target="_blank"
              rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-8 py-4 text-base font-semibold text-ink-950 shadow-[0_10px_40px_-8px_rgba(16,185,129,0.8)] transition hover:bg-brand-400 sm:w-auto"
          >
            Get started
            <span className="transition group-hover:translate-x-0.5">→</span>
          </a>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur transition hover:bg-white/10 sm:w-auto"
          >
            <WhatsAppGlyph className="h-5 w-5 text-brand-400" />
            Chat with us
          </a>
        </div>
      </div>
    </section>
  );
}
