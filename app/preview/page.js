import { Hero, FinalCta } from "@/components/redesign/Sections";
import { NavBar } from "@/components/Header";

// Design preview for the 2026 redesign — hero + closing CTA rendered once in
// each theme, stacked. Not linked anywhere and not indexed. Delete before merge.
export const metadata = {
  title: "Design preview",
  robots: { index: false, follow: false },
};

function ModeLabel({ children }) {
  return (
    <div className="sticky top-16 z-20 border-y border-ink-900/10 bg-white/90 px-5 py-2 text-center backdrop-blur">
      <span className="eyebrow text-[11px] text-ink-600">{children}</span>
    </div>
  );
}

export default function Preview() {
  return (
    <div className="-mt-16 pt-16">
      <ModeLabel>Light mode</ModeLabel>
      <div className="bg-[#f7f8f6] text-ink-900">
        <div className="px-3 pt-6 sm:px-5">
          <NavBar />
        </div>
        <Hero />
        <FinalCta />
      </div>

      <ModeLabel>Dark mode</ModeLabel>
      <div className="dark bg-ink-950 text-ink-50">
        <div className="px-3 pt-6 sm:px-5">
          <NavBar isDark />
        </div>
        <Hero />
        <FinalCta />
      </div>
    </div>
  );
}
