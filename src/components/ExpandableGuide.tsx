import type { ReactNode } from "react";

// Long guide text in a scroll box: the whole article is in the page HTML
// (search engines read all of it); visitors scroll inside the box.
export default function ExpandableGuide({ children }: { children: ReactNode }) {
  return (
    <div
      tabIndex={0}
      aria-label="Buyer's guide, scroll to read"
      className="guide-scroll mt-8 max-h-[32rem] overflow-y-auto rounded-3xl border border-slate-200 bg-white px-6 py-2 shadow-[0_16px_45px_rgba(7,17,31,0.06)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] sm:px-10 md:max-h-[36rem]"
    >
      {children}
    </div>
  );
}
