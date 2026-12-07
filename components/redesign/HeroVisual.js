"use client";

import { useEffect, useState } from "react";
import PhoneChat from "@/components/redesign/PhoneChat";

// One of these businesses is picked at random on each page load. The floating
// "Replied at" and "New lead captured" cards always match the chat on screen.
// All sample businesses/customers are illustrative, not real clients.
const scenarios = [
  {
    business: "East Legon Realty",
    initials: "EL",
    repliedAt: "11:47 PM",
    bubbles: [
      {
        from: "them",
        text: "Hi, do you have 2-bedroom apartments in East Legon?",
        time: "11:47 PM",
      },
      {
        from: "reciva",
        text: "Yes, we've got a few available! What's your budget and move-in date?",
        time: "11:47 PM",
      },
      {
        from: "them",
        text: "Around $1,200/month, next month.",
        time: "11:52 PM",
      },
      {
        from: "reciva",
        text: "Perfect, noted ✅ Can I get your name so our team sends you options?",
        time: "11:52 PM",
      },
      { from: "them", text: "Kofi Agyemang", time: "11:53 PM" },
      {
        from: "reciva",
        text: "Thanks Kofi! 3 listings match. Our agent will send photos by 9am 🏡",
        time: "11:53 PM",
      },
      {
        from: "them",
        text: "Wow, a reply this late? Thank you! 🙏",
        time: "11:54 PM",
      },
      {
        from: "reciva",
        text: "Anytime! Good night 🌙",
        time: "11:54 PM",
      },
    ],
    lead: {
      name: "Kofi Agyemang",
      initials: "KA",
      details: [
        ["Interest", "2-bed, East Legon"],
        ["Budget", "$1,200 / month"],
        ["Timeline", "Next month"],
      ],
    },
  },
  {
    business: "Osu Sneaker Co.",
    initials: "OS",
    repliedAt: "2:14 AM",
    bubbles: [
      {
        from: "them",
        text: "Do you have the black sneakers in size 42?",
        time: "2:14 AM",
      },
      {
        from: "reciva",
        text: "Size 42 is in stock 🔥 GHS 350. Want me to place the order?",
        time: "2:14 AM",
      },
      { from: "them", text: "Yes please, cash on delivery?", time: "2:19 AM" },
      {
        from: "reciva",
        text: "Sure thing! What's your name and delivery address?",
        time: "2:19 AM",
      },
      {
        from: "them",
        text: "Ama Mensah, Osu, near Danquah Circle",
        time: "2:21 AM",
      },
      {
        from: "reciva",
        text: "Order confirmed, Ama ✅ Delivery tomorrow before 2pm.",
        time: "2:21 AM",
      },
      {
        from: "them",
        text: "Didn't expect a reply at 2am 😅 Thanks!",
        time: "2:22 AM",
      },
      {
        from: "reciva",
        text: "Anytime! Enjoy the new kicks 👟",
        time: "2:22 AM",
      },
    ],
    lead: {
      name: "Ama Mensah",
      initials: "AM",
      details: [
        ["Order", "Black sneakers, 42"],
        ["Price", "GHS 350"],
        ["Payment", "Cash on delivery"],
      ],
    },
  },
  {
    business: "Bright Smile Dental",
    initials: "BS",
    repliedAt: "4:33 AM",
    bubbles: [
      {
        from: "them",
        text: "Can I book a dental cleaning this week?",
        time: "4:32 AM",
      },
      {
        from: "reciva",
        text: "Of course! We have Thursday 2pm or Friday 10am open. Which works?",
        time: "4:33 AM",
      },
      { from: "them", text: "Friday 10am please.", time: "4:36 AM" },
      {
        from: "reciva",
        text: "Great! What name should I book it under?",
        time: "4:36 AM",
      },
      { from: "them", text: "Yaw Boateng", time: "4:37 AM" },
      {
        from: "reciva",
        text: "You're booked, Yaw 🦷 Friday 10am. We'll remind you the day before.",
        time: "4:37 AM",
      },
      { from: "them", text: "That was so easy. Thank you!", time: "4:38 AM" },
      {
        from: "reciva",
        text: "See you Friday! 😊",
        time: "4:38 AM",
      },
    ],
    lead: {
      name: "Yaw Boateng",
      initials: "YB",
      details: [
        ["Service", "Dental cleaning"],
        ["Slot", "Friday, 10am"],
        ["Reminder", "Day before"],
      ],
    },
  },
];

export function LeadCard({ lead }) {
  return (
    <div className="w-[200px] rounded-2xl border border-ink-900/5 bg-white p-3.5 shadow-[0_24px_48px_-16px_rgba(7,11,18,0.25)] dark:border-white/10 dark:bg-ink-800 dark:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-2.5">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-xs font-bold text-white">
          {lead.initials}
        </span>
        <div className="leading-tight">
          <div className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-900 dark:text-white">
            New lead captured
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-500" />
            </span>
          </div>
          <div className="text-[11px] text-ink-400">{lead.name} · just now</div>
        </div>
      </div>
      <dl className="mt-3 space-y-1.5 text-[11px]">
        {lead.details.map(([k, v]) => (
          <div key={k} className="flex gap-2">
            <dt className="w-[3.4rem] shrink-0 font-semibold text-ink-700 dark:text-ink-200">
              {k}
            </dt>
            <dd className="text-ink-500 dark:text-ink-300">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 rounded-lg bg-brand-50 px-2.5 py-1.5 text-[11px] font-medium text-brand-700 dark:bg-brand-400/10 dark:text-brand-300">
        ✓ Qualified · ready for your follow-up
      </div>
    </div>
  );
}

export default function HeroVisual() {
  // The server can't know the random pick, so render invisibly until the
  // browser has chosen: no flash of one business swapping to another.
  const [index, setIndex] = useState(null);

  useEffect(() => {
    setIndex(Math.floor(Math.random() * scenarios.length));
  }, []);

  const s = scenarios[index ?? 0];

  // Product visual: phone with two cards tucked against its edges. They sit over
  // the empty wallpaper above the messages, so the conversation at the bottom of
  // the chat stays visible. On phones they're scaled down and tucked just inside
  // the screen edge (nothing may stick out: the page clips sideways overflow).
  // Hidden on narrow laptops, where the two-column layout has no room.
  return (
    <div className="reveal mx-auto" style={{ animationDelay: "0.2s" }}>
      {/* separate wrapper: the reveal animation would override this opacity toggle */}
      <div
        className={`relative transition-opacity duration-500 ${index === null ? "opacity-0" : "opacity-100"}`}
      >
        <PhoneChat
          key={s.business}
          business={s.business}
          initials={s.initials}
          bubbles={s.bubbles}
        />

        <div className="animate-float absolute -right-6 bottom-16 z-10 w-fit origin-bottom-right scale-[0.8] md:-right-16 md:bottom-auto md:top-48 md:scale-100 lg:hidden xl:block rounded-2xl border border-ink-900/5 bg-white px-4 py-3 shadow-[0_20px_40px_-16px_rgba(7,11,18,0.25)] dark:border-white/10 dark:bg-ink-800">
          <div className="text-[11px] text-ink-400">Replied at</div>
          <div className="text-sm font-semibold text-ink-900 dark:text-white">
            {s.repliedAt} 🌙
          </div>
          <div className="text-[11px] text-brand-600 dark:text-brand-400">
            while you slept
          </div>
        </div>

        <div className="animate-float-slow absolute -left-6 top-40 z-10 origin-top-left scale-[0.75] md:-left-36 md:top-44 md:scale-100 lg:hidden xl:block">
          <LeadCard lead={s.lead} />
        </div>
      </div>
    </div>
  );
}
