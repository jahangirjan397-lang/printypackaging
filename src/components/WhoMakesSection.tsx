import Link from "next/link";

export default function WhoMakesSection() {
  return (
    <section className="bg-[#07111F] px-4 py-14 text-white sm:px-6 md:py-16 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
          Who Makes Your Custom Boxes
        </h2>
        <p className="mt-5 text-base leading-8 text-slate-300">
          Printy Packaging is a print packaging and custom box company. We look
          after your order from the first dieline to the day it&apos;s
          delivered. One team manages your proof, printing, finishing and final
          check, so nothing gets lost between people along the way.
        </p>
        <p className="mt-4 text-base leading-8 text-slate-300">
          You can reach us on email or WhatsApp at any stage, and you&apos;ll
          usually hear back within 10–15 minutes during business hours. If
          something arrives wrong and it&apos;s our fault, we&apos;ll put it
          right.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-black">
          <Link href="/about" prefetch={false} className="text-[#00C2E8] transition hover:text-[#FF6A00]">
            More about us →
          </Link>
          <Link href="/refund-policy" prefetch={false} className="text-[#00C2E8] transition hover:text-[#FF6A00]">
            Read our reprint policy →
          </Link>
        </div>
      </div>
    </section>
  );
}
