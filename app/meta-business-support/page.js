import { metaSupport } from "@/lib/site";
import { FeatureIcon } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import TrackedLink from "@/components/TrackedLink";
import MetaSupportForm from "@/components/MetaSupportForm";
import StickyApplyBar from "@/components/StickyApplyBar";

export const metadata = {
  title: { absolute: "Free Meta Business Verification Support | Lexnnovation" },
  description:
    "Get free help preparing your Meta Business setup, understanding verification requirements, and getting your business ready to use WhatsApp more effectively.",
  alternates: { canonical: "/meta-business-support" },
  openGraph: {
    type: "website",
    url: "/meta-business-support",
    title: "Free Meta Business Verification Support | Lexnnovation",
    description:
      "Get free help preparing your Meta Business setup, understanding verification requirements, and getting your business ready to use WhatsApp more effectively.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Meta Business Verification Support | Lexnnovation",
    description:
      "Get free help preparing your Meta Business setup, understanding verification requirements, and getting your business ready to use WhatsApp more effectively.",
  },
};

const checklistItems = [
  "Business Portfolio set up",
  "Business information reviewed",
  "Documents ready",
  "Verification submitted",
];

function VerificationCard() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* Large decorative badge behind the card — purely illustrative, not a real screenshot. */}
      <div className="pointer-events-none absolute inset-0 -z-10 grid place-items-center text-brand-50 dark:text-brand-900/30">
        <FeatureIcon name="shield" className="[&_svg]:h-80 [&_svg]:w-80" />
      </div>
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-700 dark:bg-zinc-900">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400">
            <FeatureIcon name="shield" className="[&_svg]:h-6 [&_svg]:w-6" />
          </div>
          <div>
            <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Verification readiness</div>
            <div className="text-xs text-zinc-500">Example business</div>
          </div>
        </div>
        <dl className="mt-5 space-y-3">
          {checklistItems.map((item) => (
            <div key={item} className="flex items-center gap-3 text-sm">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                <FeatureIcon name="check" className="[&_svg]:h-3 [&_svg]:w-3" />
              </span>
              <span className="text-zinc-700 dark:text-zinc-300">{item}</span>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-3 text-center text-xs text-zinc-400">Example of what we help you get ready</p>
    </div>
  );
}

export default function MetaBusinessSupportPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative -mt-16 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_70%_0%,rgba(16,185,129,0.14),transparent)]" />
        <div className="flex flex-col items-center px-5 pb-16 pt-20 text-center sm:px-10 sm:pb-20 sm:pt-28">
          <span className="eyebrow reveal text-[11px] text-brand-700 dark:text-brand-400" style={{ animationDelay: "0s" }}>
            Free · No obligation
          </span>
          <h1 className="display reveal mt-6 text-[3.5rem] sm:text-[5.25rem]" style={{ animationDelay: "0.1s" }}>
            <span className="block">Get Free Meta Business</span>
            <span className="block">Verification Support</span>
          </h1>
          <p className="mt-8 reveal max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400" style={{ animationDelay: "0.2s" }}>
            We help you get your Meta Business set up, verification-ready, and unstuck when
            something goes wrong. It&rsquo;s faster, and free of charge.
          </p>
          <div className="mt-10 reveal flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.3s" }}>
            <TrackedLink
              href="#apply"
              event="free_support_cta_click"
              eventParams={{ placement: "hero" }}
              className="rounded-full bg-zinc-950 px-9 py-4 text-center text-base font-semibold text-white shadow-sm transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              Get Free Support
            </TrackedLink>
            <TrackedLink
              href={metaSupport.recivaHref}
              event="reciva_cta_click"
              eventParams={{ placement: "hero" }}
              className="rounded-full border border-zinc-300 px-9 py-4 text-center text-base font-semibold text-zinc-800 transition hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              See Reciva AI
            </TrackedLink>
          </div>
          <div className="mt-16 reveal" style={{ animationDelay: "0.4s" }}>
            <VerificationCard />
          </div>
        </div>
      </section>

      {/* What we help with */}
      <section id="help" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
        <Reveal className="max-w-2xl">
          <span className="eyebrow text-[11px] text-brand-600">What we help with</span>
          <h2 className="display mt-3 text-4xl sm:text-6xl">Getting your Meta setup right</h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Free guidance across every part of getting your business ready on Meta.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {metaSupport.help.map((f, i) => (
            <Reveal
              key={f.title}
              delay={i * 100}
              className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
            >
              <FeatureIcon
                name={f.icon}
                className="inline-grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 [&_svg]:h-6 [&_svg]:w-6 dark:bg-brand-800/20 dark:text-brand-400"
              />
              <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{f.body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">Please note:</strong>{" "}
            Lexnnovation provides setup and verification support, but final approval is determined
            by Meta. We are not Meta, and we can't guarantee that any application will be approved.
          </p>
        </Reveal>
      </section>

      {/* Who this is for */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Reveal className="max-w-2xl">
            <span className="eyebrow text-[11px] text-brand-600">Who this is for</span>
            <h2 className="display mt-3 text-4xl sm:text-6xl">Built for real businesses</h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
              If your business takes enquiries or runs ads through Meta, this is for you.
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-8 flex flex-wrap gap-2">
            {metaSupport.audience.map((a) => (
              <span
                key={a}
                className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              >
                {a}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="scroll-mt-24 bg-zinc-50 dark:bg-zinc-900/40">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Reveal className="mx-auto max-w-xl text-center">
            <span className="eyebrow text-[11px] text-brand-600">Apply for free support</span>
            <h2 className="display mt-3 text-3xl sm:text-5xl">Tell us about your business</h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
              Takes about two minutes. We&rsquo;ll follow up on WhatsApp.
            </p>
          </Reveal>
          <div className="mt-12">
            <MetaSupportForm />
          </div>
        </div>
      </section>

      {/* Reciva AI introduction */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal from="left">
            <span className="eyebrow text-[11px] text-brand-600">After your Meta setup</span>
            <h2 className="display mt-3 text-4xl sm:text-5xl">
              What happens after customers start messaging your business?
            </h2>
            <p className="mt-6 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Getting your business properly set up on Meta is one part of the customer journey.
              The next challenge is responding quickly and consistently every time a customer
              messages you, day or night.
            </p>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              That&rsquo;s where <strong className="font-semibold text-zinc-900 dark:text-zinc-100">Reciva AI</strong>,
              your WhatsApp AI receptionist, comes in.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <TrackedLink
                href={metaSupport.recivaHowItWorksHref}
                event="reciva_cta_click"
                eventParams={{ placement: "intro" }}
                className="rounded-full bg-zinc-950 px-7 py-3 text-center text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                See How Reciva Works
              </TrackedLink>
              <TrackedLink
                href="#apply"
                event="reciva_cta_click"
                eventParams={{ placement: "interest_button" }}
                dispatchEventName="metasupport:preselect-reciva"
                className="rounded-full border border-zinc-300 px-7 py-3 text-center text-sm font-semibold text-zinc-800 transition hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                I&rsquo;m Interested in Reciva
              </TrackedLink>
            </div>
          </Reveal>
          <Reveal from="right" delay={150} className="rounded-2xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-950">
            <h3 className="text-lg font-bold">Reciva AI can help your business:</h3>
            <ul className="mt-5 space-y-3">
              {metaSupport.recivaBenefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  <FeatureIcon name="check" className="mt-0.5 shrink-0 text-brand-600 [&_svg]:h-4 [&_svg]:w-4" />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-5 py-20">
        <Reveal className="text-center">
          <span className="eyebrow text-[11px] text-brand-600">FAQ</span>
          <h2 className="display mt-3 text-4xl sm:text-6xl">Questions, answered</h2>
        </Reveal>
        <div className="mt-10 divide-y divide-zinc-200 dark:divide-zinc-800">
          {metaSupport.faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold">
                  {f.q}
                  <span className="text-brand-600 transition group-open:rotate-45">＋</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="mx-auto max-w-6xl px-5 pb-32 sm:pb-20">
        <Reveal>
          <div className="overflow-hidden rounded-3xl bg-slate-900 px-8 py-14 text-center sm:px-16">
            <h2 className="display text-3xl text-white sm:text-[2.5rem]">Ready to get free support?</h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-zinc-300">
              Tell us about your business and we&rsquo;ll follow up on WhatsApp. It&rsquo;s free,
              with no obligation to use anything else.
            </p>
            <div className="mt-8 flex justify-center">
              <TrackedLink
                href="#apply"
                event="free_support_cta_click"
                eventParams={{ placement: "band" }}
                className="w-full rounded-full bg-white px-7 py-3 text-center text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 sm:w-auto"
              >
                Get Free Support
              </TrackedLink>
            </div>
          </div>
        </Reveal>
      </section>

      <StickyApplyBar />
    </>
  );
}
