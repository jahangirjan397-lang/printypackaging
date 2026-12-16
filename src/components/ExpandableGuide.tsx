"use client";

import { useState, type ReactNode } from "react";

// Long guide text: the whole article is in the page HTML (search engines read
// all of it); visitors see the start and open the rest with one click.
export default function ExpandableGuide({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className={open ? "" : "relative max-h-[34rem] overflow-hidden"}>
        {children}
        {!open && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#F7FAFC] to-transparent" />
        )}
      </div>
      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="rounded-full border-2 border-[#07111F] bg-white px-8 py-3 text-sm font-black text-[#07111F] shadow-lg shadow-slate-200/60 transition hover:border-[#FF6A00] hover:bg-[#FF6A00]"
        >
          {open ? "Show less ↑" : "Read the full guide ↓"}
        </button>
      </div>
    </div>
  );
}
