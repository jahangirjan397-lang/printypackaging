"use client";

import { useState, type ReactNode } from "react";

// Card grid with a "Load more" button. Every card is already in the page
// HTML (so search engines still see all of them); the extra cards are only
// hidden with CSS until the visitor clicks the button.
export default function BlogMoreGrid({
  children,
  hiddenCount,
}: {
  children: ReactNode;
  hiddenCount: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        data-open={open ? "true" : "false"}
        className="group mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {children}
      </div>

      {hiddenCount > 0 && !open && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-full border-2 border-[#07111F] bg-white px-8 py-3 text-sm font-black text-[#07111F] shadow-lg shadow-slate-200/60 transition hover:border-[#FF6A00] hover:bg-[#FF6A00]"
          >
            Load more guides ({hiddenCount}) ↓
          </button>
        </div>
      )}
    </>
  );
}
