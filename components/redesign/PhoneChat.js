"use client";

import { useEffect, useState } from "react";

// A realistic WhatsApp chat on an iPhone-style frame, shown from the CUSTOMER's
// phone: their messages are outgoing (green, right), the business's Reciva AI
// replies are incoming (white, left). Before each reply the header flips to
// "typing…" and a typing bubble shows, like real WhatsApp. Colours follow
// WhatsApp's own light/dark palettes. Loops; reduced-motion users see the
// finished chat.

// Subtle doodle wallpaper, in the spirit of WhatsApp's default background.
const doodle =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' fill='none' stroke='%23000' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'><path d='M14 18h14a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-8l-5 4v-4a4 4 0 0 1-5-4v-8a4 4 0 0 1 4-4z'/><circle cx='86' cy='24' r='7'/><path d='M83 24l2 2 4-4'/><path d='M60 64l4-8 4 8-4 8z'/><path d='M18 84c4-6 10-6 14 0s10 6 14 0'/><path d='M92 80h12v12H92z'/><path d='M96 80v-4h4v4'/><circle cx='48' cy='104' r='3'/><path d='M74 104h10M79 99v10'/></svg>\")";

function StatusBar({ time }) {
  return (
    <div className="relative flex h-11 items-end justify-between px-7 pb-1.5 text-[13px] font-semibold text-[#111b21] dark:text-white">
      <span className="tabular-nums">{time}</span>
      <span className="absolute left-1/2 top-2.5 h-[26px] w-[88px] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-1.5">
        {/* signal */}
        <svg viewBox="0 0 18 12" className="h-[11px] w-[17px]" fill="currentColor" aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        {/* wifi */}
        <svg viewBox="0 0 16 12" className="h-[11px] w-[15px]" fill="currentColor" aria-hidden="true">
          <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.3 10.3 0 0 0 8 .4 10.3 10.3 0 0 0 .8 3.3L2 4.6a8.5 8.5 0 0 1 6-2.4zm0 3.5c1.4 0 2.6.5 3.6 1.4l1.2-1.3A7 7 0 0 0 8 3.9a7 7 0 0 0-4.8 1.9l1.2 1.3c1-.9 2.2-1.4 3.6-1.4zM8 9.2c.6 0 1.1.2 1.5.6L8 11.5 6.5 9.8c.4-.4.9-.6 1.5-.6z" />
        </svg>
        {/* battery */}
        <span className="relative flex h-[12px] w-[25px] items-center rounded-[4px] border border-current/40 p-[1.5px]">
          <span className="h-full w-[72%] rounded-[2px] bg-current" />
          <span className="absolute -right-[3px] top-1/2 h-[4px] w-[1.5px] -translate-y-1/2 rounded-r bg-current/40" />
        </span>
      </span>
    </div>
  );
}

function Ticks({ read }) {
  return (
    <svg viewBox="0 0 16 11" className={`ml-0.5 inline h-[11px] w-[16px] ${read ? "text-[#53bdeb]" : "text-[#667781] dark:text-[#8696a0]"}`} fill="currentColor" aria-hidden="true">
      <path d="M11.1.7 5.3 8.1 2.6 5.5 1.6 6.6l3.8 3.6L12.2 1.6z" />
      <path d="M14.4.7 8.6 8.1l-.8-.7-1 1.2 1.9 1.8L15.5 1.6z" />
    </svg>
  );
}

// The little hooked tail on the first bubble of each run, coloured to match the bubble.
function Tail({ side }) {
  return side === "right" ? (
    <svg viewBox="0 0 8 13" className="absolute -right-[7px] top-0 h-[13px] w-[8px] text-[#d9fdd3] dark:text-[#005c4b]" aria-hidden="true">
      <path fill="currentColor" d="M0 0h5.2C7.4 0 8 1.4 6.8 2.8L0 11z" />
    </svg>
  ) : (
    <svg viewBox="0 0 8 13" className="absolute -left-[7px] top-0 h-[13px] w-[8px] text-white dark:text-[#202c33]" aria-hidden="true">
      <path fill="currentColor" d="M8 0H2.8C.6 0 0 1.4 1.2 2.8L8 11z" />
    </svg>
  );
}

export default function PhoneChat({ business, initials = "EL", bubbles }) {
  const [visibleCount, setVisibleCount] = useState(bubbles.length);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    const timeouts = [];
    const schedule = (fn, delay) => timeouts.push(setTimeout(() => !cancelled && fn(), delay));

    function run() {
      setVisibleCount(0);
      setTyping(false);
      let t = 700;
      bubbles.forEach((b, i) => {
        if (b.from === "reciva") {
          // business reply: header + bubble show "typing…" first
          schedule(() => setTyping(true), t);
          t += 1500;
          schedule(() => {
            setTyping(false);
            setVisibleCount(i + 1);
          }, t);
          t += 1600;
        } else {
          // customer's own message just sends
          schedule(() => setVisibleCount(i + 1), t);
          t += 900;
        }
      });
      schedule(run, t + 3500);
    }

    run();
    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
    };
  }, [bubbles]);

  const shown = bubbles.slice(0, visibleCount);
  // The phone clock reads the time of the latest visible message.
  const clock = (shown.at(-1) ?? bubbles[0]).time.replace(/\s?[AP]M/, "");

  return (
    <div className="relative">
      {/* hardware buttons */}
      <span className="absolute -left-[3px] top-28 h-8 w-[3px] rounded-l bg-ink-700 dark:bg-ink-600" />
      <span className="absolute -left-[3px] top-40 h-14 w-[3px] rounded-l bg-ink-700 dark:bg-ink-600" />
      <span className="absolute -left-[3px] top-[15.5rem] h-14 w-[3px] rounded-l bg-ink-700 dark:bg-ink-600" />
      <span className="absolute -right-[3px] top-44 h-20 w-[3px] rounded-r bg-ink-700 dark:bg-ink-600" />

      <div className="relative w-[300px] rounded-[3.1rem] bg-ink-900 p-[11px] shadow-[0_50px_100px_-30px_rgba(7,11,18,0.5),inset_0_0_0_1.5px_rgba(255,255,255,0.08)] sm:w-[320px] dark:bg-[#1c2230] dark:shadow-[0_40px_120px_-20px_rgba(16,185,129,0.35),inset_0_0_0_1.5px_rgba(255,255,255,0.1)]">
        <div className="relative flex h-[610px] flex-col overflow-hidden rounded-[2.5rem] bg-[#efeae2] sm:h-[650px] dark:bg-[#0b141a]">
          {/* top chrome */}
          <div className="bg-[#f6f6f6] dark:bg-[#202c33]">
            <StatusBar time={clock} />
            <div className="flex items-center gap-2.5 px-2.5 pb-2.5 pt-1">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#007aff] dark:text-[#00a884]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-[12px] font-bold text-white">
                {initials}
              </span>
              <div className="min-w-0 flex-1 leading-tight">
                <div className="truncate text-[15px] font-semibold text-[#111b21] dark:text-[#e9edef]">{business}</div>
                <div className="text-[12px] text-[#667781] dark:text-[#8696a0]">{typing ? "typing…" : "online"}</div>
              </div>
              <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] text-[#007aff] dark:text-[#aebac1]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2.5" y="6.5" width="13" height="11" rx="2.5" />
                <path d="M15.5 10.5 21 7.5v9l-5.5-3" />
              </svg>
              <svg viewBox="0 0 24 24" className="mr-1 h-[20px] w-[20px] text-[#007aff] dark:text-[#aebac1]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 3.5h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.6 6.6l1.4-2.3 4.5 1.8V19a2 2 0 0 1-2 2A17 17 0 0 1 3 5.5a2 2 0 0 1 2-2z" />
              </svg>
            </div>
          </div>

          {/* chat body */}
          <div className="relative flex flex-1 flex-col overflow-hidden px-2.5 pb-2 pt-3">
            <div className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.05] dark:invert" style={{ backgroundImage: doodle }} />
            {/* justify-end + min-h-0: once the chat outgrows the screen, older
                messages scroll off the top like a real chat, not off the bottom */}
            <div className="relative flex min-h-0 flex-1 flex-col justify-end">
              <span className="mx-auto shrink-0 rounded-lg bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#54656f] shadow-sm dark:bg-[#182229] dark:text-[#8696a0]">
                Today
              </span>
              <p className="mx-auto mt-2 max-w-[88%] shrink-0 rounded-lg bg-[#ffeecd] px-3 py-1.5 text-center text-[10.5px] leading-snug text-[#54656f] shadow-sm dark:bg-[#182229] dark:text-[#ffd279]">
                This business uses a secure service from Meta to manage this chat. Tap to learn more.
              </p>

              <div className="mt-auto flex shrink-0 flex-col gap-1.5 pt-3">
                {shown.map((b, i) => {
                  const mine = b.from === "them";
                  const prevSame = i > 0 && shown[i - 1].from === b.from;
                  // a customer message turns "read" (blue ticks) once Reciva has replied after it
                  const read = mine && shown.slice(i + 1).some((x) => x.from === "reciva");
                  return (
                    <div
                      key={i}
                      className={`reveal relative max-w-[80%] px-2.5 pb-1.5 pt-1.5 text-[13.5px] leading-[1.35] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] ${
                        mine
                          ? `self-end rounded-lg bg-[#d9fdd3] text-[#111b21] dark:bg-[#005c4b] dark:text-[#e9edef] ${prevSame ? "" : "rounded-tr-none"}`
                          : `self-start rounded-lg bg-white text-[#111b21] dark:bg-[#202c33] dark:text-[#e9edef] ${prevSame ? "" : "rounded-tl-none"}`
                      } ${prevSame ? "" : "mt-1.5"}`}
                    >
                      {!prevSame && <Tail side={mine ? "right" : "left"} />}
                      {b.text}
                      <span className="float-right ml-2 mt-1.5 flex translate-y-0.5 items-center whitespace-nowrap text-[10.5px] text-[#667781] dark:text-[#ffffff99]">
                        {b.time}
                        {mine && <Ticks read={read} />}
                      </span>
                    </div>
                  );
                })}
                {typing && (
                  <div
                    aria-label="typing"
                    className="reveal relative mt-1.5 flex h-[34px] w-[58px] items-center justify-center gap-[5px] self-start rounded-lg rounded-tl-none bg-white shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] dark:bg-[#202c33]"
                  >
                    <Tail side="left" />
                    {[0, 0.2, 0.4].map((d) => (
                      <span
                        key={d}
                        className="wa-dot h-[7px] w-[7px] rounded-full bg-[#8696a0]"
                        style={{ animationDelay: `${d}s` }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* composer */}
          <div className="flex items-center gap-2 bg-[#f6f6f6] px-2.5 pb-7 pt-2 dark:bg-[#202c33]">
            <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-[#007aff] dark:text-[#8696a0]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            <div className="flex flex-1 items-center justify-between rounded-full border border-black/5 bg-white px-3 py-1.5 text-[13px] text-[#8696a0] dark:border-transparent dark:bg-[#2a3942]">
              <span>Message</span>
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01" />
              </svg>
            </div>
            <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0 text-[#007aff] dark:text-[#8696a0]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.5-2h4.4l1.5 2h1.8A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z" />
              <circle cx="12" cy="12.5" r="3.5" />
            </svg>
            <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0 text-[#007aff] dark:text-[#8696a0]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
            </svg>
          </div>

          {/* home indicator */}
          <span className="absolute bottom-2 left-1/2 h-[5px] w-32 -translate-x-1/2 rounded-full bg-black/80 dark:bg-white/70" />
        </div>
      </div>
    </div>
  );
}
