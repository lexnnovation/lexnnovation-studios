import Link from "next/link";
import Image from "next/image";
import { site, getStartedUrl, whatItDoes, useCases, valuePillars, trustBadges, faqs } from "@/lib/site";
import { FeatureIcon } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import { Hero, FinalCta } from "@/components/redesign/Sections";
import { LeadCard } from "@/components/redesign/HeroVisual";
import NotifyStack from "@/components/redesign/NotifyStack";

const steps = [
  { n: "01", title: "Customer messages on WhatsApp", body: "They reach out on the channel they already use. No app, no friction." },
  { n: "02", title: "Reciva AI chats and answers", body: "It replies naturally, answers questions about your business, and keeps the conversation flowing." },
  { n: "03", title: "It qualifies and captures the lead", body: "Through a smart question flow, it collects what matters and saves the lead automatically." },
  { n: "04", title: "You step in to close", body: "A qualified lead lands with you in real time, ready to seal the deal." },
];

// One sample exchange per vertical (matched by index to useCases), plus the result.
const useCaseChats = [
  {
    ask: { text: "Hi, do you have 2-bedroom apartments in East Legon?", time: "11:47 PM" },
    reply: { text: "Yes, we've got a few available! What's your budget and move-in date?", time: "11:47 PM" },
    outcome: "Lead captured: budget, area, move-in date",
  },
  {
    ask: { text: "Do you have the black sneakers in size 42?", time: "2:14 AM" },
    reply: { text: "Size 42 is in stock 🔥 GHS 350. Want me to place the order?", time: "2:14 AM" },
    outcome: "Order captured: item, size, delivery",
  },
  {
    ask: { text: "Can I book a dental cleaning this week?", time: "4:32 AM" },
    reply: { text: "Of course! Thursday 2pm or Friday 10am. Which works for you?", time: "4:33 AM" },
    outcome: "Appointment booked: Friday, 10am",
  },
  {
    ask: { text: "Hello, we need a new website for our brand. What's your process?", time: "10:05 PM" },
    reply: { text: "Happy to help! What's your budget, and when do you need it live?", time: "10:05 PM" },
    outcome: "Lead qualified: scope, budget, deadline",
  },
];

// Header photo per vertical (index-matched to useCases). Illustrative images.
const useCasePhotos = [
  { src: "/usecases/realestate.webp", alt: "Estate agent in Accra replying to a WhatsApp enquiry outside an apartment building" },
  { src: "/usecases/retail.webp", alt: "Sneaker vendor in his shop checking a WhatsApp order" },
  { src: "/usecases/clinic.webp", alt: "Dental clinic receptionist confirming an appointment on her phone" },
  { src: "/usecases/agency.webp", alt: "Creative agency founder reading a new client enquiry on WhatsApp" },
];

// Illustrative, not a client list: the kinds of businesses that take enquiries on WhatsApp.
const moreBusinesses = [
  ["🍽️", "Restaurants"],
  ["💇🏾‍♀️", "Salons & spas"],
  ["🏨", "Hotels & short stays"],
  ["🚗", "Car rentals"],
  ["✈️", "Travel agencies"],
  ["🎓", "Schools & training"],
  ["🏋🏾", "Gyms & fitness"],
  ["📦", "Logistics & delivery"],
  ["🎉", "Event planners"],
  ["🛋️", "Furniture & interiors"],
  ["💊", "Pharmacies"],
  ["🔧", "Auto repair"],
  ["👗", "Fashion boutiques"],
  ["🛒", "Online stores"],
  ["📸", "Photographers"],
  ["💍", "Wedding services"],
  ["🏗️", "Construction"],
  ["🧾", "Accounting firms"],
  ["🐾", "Pet services"],
  ["🧁", "Bakeries & caterers"],
];

const sampleLead = {
  name: "Kofi Agyemang",
  initials: "KA",
  details: [
    ["Interest", "2-bed, East Legon"],
    ["Budget", "$1,200 / month"],
    ["Timeline", "Next month"],
  ],
};

// Small pill label above each section heading.
function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-white/70 px-3.5 py-1 text-xs font-medium text-ink-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-300">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
      {children}
    </span>
  );
}

function SectionHeading({ eyebrow, children, sub, center = false }) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="display mt-5 text-[2.6rem] leading-[1.02] tracking-[-0.04em] text-ink-900 sm:text-6xl dark:text-white">
        {children}
      </h2>
      {sub && <p className="mt-5 text-lg leading-relaxed text-ink-500 dark:text-ink-300">{sub}</p>}
    </Reveal>
  );
}

const card =
  "rounded-[1.75rem] border border-ink-900/[0.06] bg-white shadow-[0_1px_2px_rgba(7,11,18,0.04),0_12px_32px_-16px_rgba(7,11,18,0.12)] dark:border-white/[0.07] dark:bg-ink-900 dark:shadow-none";

/* ---------- bento tile visuals ---------- */

function MiniChat() {
  return (
    <div className="space-y-2 rounded-2xl bg-[#efeae2] p-4 dark:bg-[#0b141a]">
      <div className="ml-auto w-fit max-w-[85%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-1.5 text-[13px] text-[#111b21] shadow-sm dark:bg-[#005c4b] dark:text-[#e9edef]">
        What are your opening hours on Saturday?
      </div>
      <div className="w-fit max-w-[85%] rounded-lg rounded-tl-none bg-white px-3 py-1.5 text-[13px] text-[#111b21] shadow-sm dark:bg-[#202c33] dark:text-[#e9edef]">
        We're open 9am to 4pm on Saturdays 😊 Would you like to book a visit?
      </div>
      <div className="ml-auto w-fit max-w-[85%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-1.5 text-[13px] text-[#111b21] shadow-sm dark:bg-[#005c4b] dark:text-[#e9edef]">
        Yes please, around 11am.
      </div>
    </div>
  );
}

function QualifyList() {
  const items = ["Name", "What they need", "Budget", "Timeline"];
  return (
    <ul className="space-y-2">
      {items.map((t, i) => (
        <li
          key={t}
          className="flex items-center justify-between rounded-xl border border-ink-900/[0.06] bg-ink-50 px-3.5 py-2.5 text-sm dark:border-white/[0.06] dark:bg-ink-800"
        >
          <span className="text-ink-700 dark:text-ink-200">{t}</span>
          <span className={`grid h-5 w-5 place-items-center rounded-full text-[11px] ${i < 3 ? "bg-brand-500 text-white" : "border border-ink-300 text-transparent dark:border-ink-600"}`}>
            ✓
          </span>
        </li>
      ))}
    </ul>
  );
}

// 24-hour timeline: your team covers business hours, Reciva AI covers the whole
// day. Enquiry pins sit at their real times; the ones outside business hours
// (the ones you'd otherwise miss) are highlighted. Hours are illustrative.
const OPEN = 9 * 60;
const CLOSE = 17 * 60;
const enquiries = [
  { label: "2:14 AM", m: 2 * 60 + 14 },
  { label: "6:50 AM", m: 6 * 60 + 50 },
  { label: "11:20 AM", m: 11 * 60 + 20 },
  { label: "3:45 PM", m: 15 * 60 + 45 },
  { label: "9:10 PM", m: 21 * 60 + 10 },
  { label: "11:47 PM", m: 23 * 60 + 47 },
];
const pct = (m) => `${(m / 1440) * 100}%`;

function AroundTheClock() {
  return (
    <div className="select-none">
      {/* enquiry pins */}
      <div className="relative ml-[4.75rem] h-14 sm:ml-[5.75rem]">
        {enquiries.map((e, i) => {
          const afterHours = e.m < OPEN || e.m >= CLOSE;
          return (
            <div key={e.label} className="absolute bottom-0 flex -translate-x-1/2 flex-col items-center" style={{ left: pct(e.m) }}>
              <span
                className={`mb-1.5 hidden whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold sm:block ${
                  afterHours
                    ? "bg-brand-500 text-white shadow-[0_4px_14px_-4px_rgba(16,185,129,0.8)]"
                    : "bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-300"
                } ${i % 2 ? "sm:mb-7" : ""}`}
              >
                {e.label}
              </span>
              <span className={`h-2.5 w-2.5 rounded-full ring-4 ${afterHours ? "bg-brand-500 ring-brand-500/20" : "bg-ink-300 ring-ink-300/20 dark:bg-ink-600"}`} />
            </div>
          );
        })}
      </div>

      {/* the two tracks + sweeping "now" line */}
      <div className="mt-3 space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-16 shrink-0 text-xs font-semibold text-ink-500 sm:w-20 dark:text-ink-300">Your team</span>
          <div className="relative h-7 flex-1 overflow-hidden rounded-full bg-[repeating-linear-gradient(135deg,rgba(13,19,28,0.05)_0_6px,transparent_6px_12px)] dark:bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.05)_0_6px,transparent_6px_12px)]">
            <div
              className="absolute inset-y-0 flex items-center justify-center rounded-full bg-ink-800 text-[10px] font-semibold text-white dark:bg-ink-600"
              style={{ left: pct(OPEN), width: pct(CLOSE - OPEN) }}
            >
              9 to 5
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-16 shrink-0 text-xs font-semibold text-brand-600 sm:w-20 dark:text-brand-400">Reciva AI</span>
          <div className="relative h-7 flex-1 overflow-hidden rounded-full bg-gradient-to-r from-brand-600 via-brand-400 to-brand-600 shadow-[0_6px_24px_-8px_rgba(16,185,129,0.7)]">
            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-semibold text-white">Always on · 24/7</span>
            <span className="clock-sweep absolute inset-0">
              <span className="absolute inset-y-0 left-0 w-px bg-white/90 shadow-[0_0_10px_2px_rgba(255,255,255,0.7)]" />
            </span>
          </div>
        </div>
      </div>

      {/* hour axis */}
      <div className="relative ml-[4.75rem] mt-3 h-4 text-[10px] font-medium text-ink-400 sm:ml-[5.75rem]">
        {[
          [0, "12 AM"],
          [360, "6 AM"],
          [720, "12 PM"],
          [1080, "6 PM"],
          [1440, "12 AM"],
        ].map(([m, l], i, arr) => (
          <span
            key={m}
            className={`absolute ${i === 0 ? "" : i === arr.length - 1 ? "-translate-x-full" : "-translate-x-1/2"}`}
            style={{ left: pct(m) }}
          >
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

// WhatsApp-style bubble, time tucked inside at the bottom right.
function Bubble({ mine, text, time }) {
  return (
    <div
      className={`w-fit max-w-[88%] px-2.5 py-1.5 text-[13px] leading-snug shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] ${
        mine
          ? "ml-auto rounded-lg rounded-tr-none bg-[#d9fdd3] text-[#111b21] dark:bg-[#005c4b] dark:text-[#e9edef]"
          : "rounded-lg rounded-tl-none bg-white text-[#111b21] dark:bg-[#202c33] dark:text-[#e9edef]"
      }`}
    >
      {text}
      <span className="float-right ml-2 mt-1 translate-y-0.5 whitespace-nowrap text-[10px] text-[#667781] dark:text-white/60">
        {time}
        {mine && <span className="ml-0.5 text-[#53bdeb]">✓✓</span>}
      </span>
    </div>
  );
}

function ChipRow({ items, reverse = false }) {
  return (
    <div className="marquee-viewport overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className={reverse ? "marquee-track-reverse flex" : "marquee-track-fast flex"}>
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 gap-3 pr-3" aria-hidden={half === 1}>
            {items.map(([emoji, label]) => (
              <span
                key={label}
                className="flex items-center gap-2 whitespace-nowrap rounded-full border border-ink-900/[0.07] bg-white px-4 py-2.5 text-sm font-medium text-ink-700 shadow-sm dark:border-white/[0.08] dark:bg-ink-800 dark:text-ink-100"
              >
                <span aria-hidden="true">{emoji}</span>
                {label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Pulled up under the fixed nav so the hero background runs to the top edge. */}
      <Hero className="-mt-16 pt-16" />

      {/* Trust strip: endless marquee of honest capability badges. */}
      <section className="marquee-viewport overflow-hidden border-y border-ink-900/[0.06] bg-white/60 dark:border-white/[0.06] dark:bg-ink-900/40">
        <div className="marquee-track flex py-5">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
              {Array.from({ length: 4 }, (_, rep) =>
                trustBadges.map((b, i) => (
                  <span key={`${half}-${rep}-${b}-${i}`} className="flex items-center">
                    <span className="whitespace-nowrap px-5 text-sm font-medium text-ink-500 dark:text-ink-300">{b}</span>
                    <span className="text-brand-500" aria-hidden="true">✦</span>
                  </span>
                ))
              )}
            </div>
          ))}
        </div>
      </section>

      {/* What Reciva AI does: bento grid */}
      <section id="reciva" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          eyebrow="What it does"
          sub="Reciva AI is a WhatsApp AI receptionist that chats with your customers, answers their questions, qualifies them, and captures every lead, 24/7, in your brand's voice."
        >
          What a <span className="accent-word">WhatsApp AI Receptionist</span> does
        </SectionHeading>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <Reveal className={`${card} flex flex-col p-7 lg:col-span-2`}>
            <TileHead item={whatItDoes[0]} />
            <div className="mt-7 flex-1">
              <MiniChat />
            </div>
          </Reveal>

          <Reveal delay={100} className={`${card} flex flex-col p-7`}>
            <TileHead item={whatItDoes[1]} />
            <div className="mt-7">
              <QualifyList />
            </div>
          </Reveal>

          <Reveal delay={100} className={`${card} flex flex-col p-7`}>
            <TileHead item={whatItDoes[2]} />
            <div className="mt-7">
              <NotifyStack />
            </div>
          </Reveal>

          <Reveal delay={200} className={`${card} flex flex-col p-7 lg:col-span-2`}>
            <TileHead
              item={{
                icon: "calendar",
                title: "Works around the clock",
                body: "Nights, weekends, and holidays. Every customer gets an instant reply, even when you're asleep or busy with someone else.",
              }}
            />
            <div className="mt-7">
              <AroundTheClock />
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works: four steps along a connecting line */}
      <section id="how-it-works" className="scroll-mt-24 border-y border-ink-900/[0.06] bg-white/60 dark:border-white/[0.06] dark:bg-ink-900/30">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
          <SectionHeading eyebrow="How it works" sub="Four steps. No new tools for you or your customers." center>
            From first message to <span className="accent-word">closed deal</span>
          </SectionHeading>

          <div className="relative mt-16">
            <div className="absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent lg:block" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 100} className={`${card} relative p-7`}>
                  <span className="accent-word text-5xl">{s.n}</span>
                  <h3 className="mt-5 text-lg font-bold text-ink-900 dark:text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500 dark:text-ink-300">{s.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who it's for: a real exchange + outcome per vertical, then "many more" */}
      <section id="use-cases" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          eyebrow="Who it's for"
          sub="Reciva AI is configured to your business, so it fits your niche from day one."
        >
          Built for any business with customers on <span className="accent-word">WhatsApp</span>
        </SectionHeading>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {useCases.map((u, i) => {
            const c = useCaseChats[i];
            return (
              <Reveal key={u.title} delay={(i % 2) * 100} className={`${card} group flex flex-col p-3`}>
                {/* photo header, icon chip overlapping its bottom edge */}
                <div className="relative">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[1.25rem]">
                    <Image
                      src={useCasePhotos[i].src}
                      alt={useCasePhotos[i].alt}
                      fill
                      sizes="(min-width: 768px) 600px, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/35 via-transparent to-transparent" />
                  </div>
                  <span className="absolute -bottom-6 left-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-[0_8px_20px_-8px_rgba(5,150,105,0.7)] ring-4 ring-white transition group-hover:scale-105 dark:ring-ink-900 [&_svg]:h-6 [&_svg]:w-6">
                    <FeatureIcon name={u.icon} />
                  </span>
                </div>
                <div className="p-4 pb-5 pt-9">
                  <div>
                    <h3 className="text-xl font-bold text-ink-900 dark:text-white">{u.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-500 dark:text-ink-300">{u.body}</p>
                  </div>
                </div>

                <div className="mt-auto rounded-[1.25rem] bg-[#efeae2] p-4 dark:bg-[#0b141a]">
                  <div className="space-y-2">
                    <Bubble mine {...c.ask} />
                    <Bubble {...c.reply} />
                  </div>
                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/80 px-3 py-2 text-xs font-semibold text-brand-700 backdrop-blur dark:bg-ink-900/80 dark:text-brand-300">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-500 text-[10px] text-white">✓</span>
                    {c.outcome}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* ...and every other business that takes enquiries on WhatsApp */}
        <Reveal className={`${card} mt-5 overflow-hidden py-10`}>
          <div className="mx-auto max-w-2xl px-6 text-center">
            <h3 className="display text-3xl tracking-[-0.03em] text-ink-900 sm:text-4xl dark:text-white">
              And <span className="accent-word">many more</span>
            </h3>
            <p className="mt-3 text-ink-500 dark:text-ink-300">
              If your business uses WhatsApp Business, Reciva AI can work for you. Whatever you sell, it learns
              your business and answers like your best front-desk person.
            </p>
          </div>
          <div className="mt-8 space-y-3">
            <ChipRow items={moreBusinesses.slice(0, 10)} />
            <ChipRow items={moreBusinesses.slice(10)} reverse />
          </div>
          <div className="mt-8 text-center">
            <a
              href={getStartedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(5,150,105,0.7)] transition hover:bg-brand-500"
            >
              Set it up for your business
              <span className="transition group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* Why Reciva AI: pillars + the lead that lands while you're away */}
      {/* overflow-x-clip: the lead card slides in from the right; without this its
          start position pokes past the screen edge on phones. */}
      <section className="overflow-x-clip border-y border-ink-900/[0.06] bg-white/60 dark:border-white/[0.06] dark:bg-ink-900/30">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Why Reciva AI">
              A WhatsApp AI receptionist that feels <span className="accent-word">human</span>
            </SectionHeading>
            <div className="mt-10 space-y-3">
              {valuePillars.map((p, i) => (
                <Reveal key={p.title} delay={i * 100} className={`${card} flex gap-5 p-6`}>
                  <span className="accent-word text-3xl leading-none">0{i + 1}</span>
                  <div>
                    <h3 className="text-base font-bold text-ink-900 dark:text-white">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-500 dark:text-ink-300">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal from="right" delay={150} className="relative flex justify-center">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(16,185,129,0.18),transparent_70%)] dark:bg-[radial-gradient(50%_50%_at_50%_50%,rgba(16,185,129,0.28),transparent_70%)]" />
            <div className="flex flex-col items-center">
              <div className="origin-center scale-125 py-10">
                <LeadCard lead={sampleLead} />
              </div>
              <p className="mt-4 text-sm text-ink-400">Captured while you were away</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ: heading column + accordion */}
      <section id="faq" className="mx-auto grid max-w-7xl scroll-mt-24 gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="FAQ">
            Questions, <span className="accent-word">answered</span>
          </SectionHeading>
          <Reveal className="mt-6 text-ink-500 dark:text-ink-300">
            Can't find what you're looking for?{" "}
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">
              Chat with us on WhatsApp
            </a>
            .
          </Reveal>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 40}>
              <details name="faq" className={`${card} group px-6 py-5 open:shadow-[0_12px_32px_-16px_rgba(7,11,18,0.18)]`}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-ink-900 dark:text-white">
                  {f.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink-50 text-lg text-brand-600 transition group-open:rotate-45 group-open:bg-brand-500 group-open:text-white dark:bg-ink-800 dark:text-brand-400">
                    +
                  </span>
                </summary>
                <p className="mt-3 pr-10 text-sm leading-relaxed text-ink-500 dark:text-ink-300">
                  {f.a}
                  {f.q.includes("data") && (
                    <>
                      {" "}
                      <Link href="/privacy" className="font-medium text-brand-600 hover:underline dark:text-brand-400">
                        Privacy Policy
                      </Link>
                      {" · "}
                      <Link href="/data-deletion" className="font-medium text-brand-600 hover:underline dark:text-brand-400">
                        Data Deletion
                      </Link>
                      .
                    </>
                  )}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCta />
    </>
  );
}

function TileHead({ item }) {
  return (
    <div className="flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-400/10 dark:text-brand-400 [&_svg]:h-5 [&_svg]:w-5">
        <FeatureIcon name={item.icon} />
      </span>
      <div>
        <h3 className="text-xl font-bold text-ink-900 dark:text-white">{item.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-500 dark:text-ink-300">{item.body}</p>
      </div>
    </div>
  );
}
