"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import NavIcon from "@/components/NavIcon";
import { products } from "@/data/products";
import { productPath } from "../data/productCategoryMap";

type Choice = { label: string; value: string; slug?: string };

const productTypes: Array<Choice & { slug: string }> = [
  { label: "Cosmetics and skincare", value: "cosmetics", slug: "cosmetic-boxes" },
  { label: "Food and bakery", value: "food", slug: "bakery-boxes" },
  { label: "Ecommerce orders", value: "ecommerce", slug: "mailer-boxes" },
  { label: "Candles", value: "candles", slug: "candle-boxes" },
  { label: "Jewelry", value: "jewelry", slug: "jewelry-boxes" },
  { label: "Apparel", value: "apparel", slug: "apparel-boxes" },
  { label: "Perfume", value: "perfume", slug: "perfume-boxes" },
  { label: "Supplements", value: "supplements", slug: "pharmaceutical-boxes" },
  { label: "Gifts and hampers", value: "gifts", slug: "gift-boxes" },
  { label: "Subscription box", value: "subscription", slug: "subscription-boxes" },
  { label: "Large or heavy items", value: "heavy", slug: "shipping-boxes" },
  { label: "Labels only", value: "labels", slug: "labels-stickers" },
];

// What matters most -> an alternative style worth comparing
const priorities: Array<Choice & { slug: string; note: string }> = [
  {
    label: "Keeping the cost down",
    value: "cost",
    slug: "folding-cartons",
    note: "Folding cartons cost the least per box, especially at higher quantities.",
  },
  {
    label: "A wow unboxing",
    value: "premium",
    slug: "magnetic-boxes",
    note: "Magnetic rigid boxes give the most premium opening.",
  },
  {
    label: "Surviving shipping",
    value: "protection",
    slug: "mailer-boxes",
    note: "Corrugated mailers protect products in the post.",
  },
  {
    label: "Eco-friendly materials",
    value: "eco",
    slug: "kraft-boxes",
    note: "Kraft boxes are recyclable and carry a simple logo well.",
  },
];

const quantities: Choice[] = [
  { label: "Under 100", value: "under-100" },
  { label: "100–499", value: "100-499" },
  { label: "500–4,999", value: "500-4999" },
  { label: "5,000+", value: "5000+" },
];

function productBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export default function BoxFinder() {
  const [type, setType] = useState<string>("");
  const [priority, setPriority] = useState<string>("");
  const [quantity, setQuantity] = useState<string>("");

  const step = !type ? 1 : !priority ? 2 : !quantity ? 3 : 4;
  const chosenType = productTypes.find((item) => item.value === type);
  const chosenPriority = priorities.find((item) => item.value === priority);
  const main = chosenType ? productBySlug(chosenType.slug) : undefined;
  const alternative =
    chosenPriority && chosenPriority.slug !== chosenType?.slug
      ? productBySlug(chosenPriority.slug)
      : undefined;

  // Hold the entrance animation until the section scrolls into view. Without
  // JavaScript (or with reduced motion) everything is simply visible.
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || section.getBoundingClientRect().top < window.innerHeight) return;
    section.classList.add("bf-wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        section.classList.remove("bf-wait");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      section.classList.remove("bf-wait");
    };
  }, []);

  function reset() {
    setType("");
    setPriority("");
    setQuantity("");
  }

  return (
    <section ref={sectionRef} id="box-finder" className="relative overflow-hidden bg-white px-5 py-10 md:px-8 md:py-12">
      {/* Slow colour glows and floating boxes behind the card */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="bf-glow absolute left-[4%] top-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(0,194,232,0.20),transparent_70%)]" />
        <span className="bf-glow bf-glow-late absolute bottom-6 right-[4%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,106,0,0.16),transparent_70%)]" />
        <span className="bf-float absolute left-[6%] top-[42%] hidden text-[#007C91]/30 xl:block">
          <NavIcon name="mailer-boxes" className="h-20 w-20" />
        </span>
        <span className="bf-float bf-float-late absolute right-[6%] top-[24%] hidden text-[#FF6A00]/30 xl:block">
          <NavIcon name="gift-boxes" className="h-20 w-20" />
        </span>
      </div>

      <div className="relative mx-auto max-w-5xl">
        <div className="bf-pop text-center">
          <p className="text-sm font-black uppercase tracking-[0.32em] text-[#FF6A00]">
            Box Finder
          </p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-[#07111F] sm:text-4xl">
            Not Sure Which Custom Box You Need?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Answer three quick questions and we&apos;ll suggest a box style,
            material and finish. It takes less than a minute.
          </p>
        </div>

        <div className="bf-border bf-pop mt-8 rounded-[2rem] p-[2px] shadow-[0_24px_70px_rgba(7,17,31,0.10)]">
        <div className="rounded-[calc(2rem-2px)] bg-[#F7FAFC] p-6 md:p-8">
          <ol className="mb-8 flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
            {["Product", "Priority", "Quantity"].map((label, index) => (
              <li key={label} className="flex items-center gap-2">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-300 ${
                    step > index + 1
                      ? "bf-done bg-[#00C2E8] text-[#07111F]"
                      : step === index + 1
                        ? "bf-active bg-[#FF6A00] text-[#07111F]"
                        : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {step > index + 1 ? "✓" : index + 1}
                </span>
                <span className="hidden text-[#07111F] sm:inline">{label}</span>
                {index < 2 && (
                  <span className="mx-1 h-1 w-8 overflow-hidden rounded-full bg-slate-200 sm:w-14">
                    <span
                      className={`block h-full origin-left rounded-full bg-gradient-to-r from-[#00C2E8] to-[#FF6A00] transition-transform duration-500 ease-out motion-reduce:transition-none ${
                        step > index + 1 ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </span>
                )}
              </li>
            ))}
          </ol>

          {step === 1 && (
            <ChoiceGrid
              question="What are you packaging?"
              choices={productTypes}
              onPick={setType}
            />
          )}

          {step === 2 && (
            <ChoiceGrid
              question="What matters most to you?"
              choices={priorities}
              onPick={setPriority}
            />
          )}

          {step === 3 && (
            <ChoiceGrid
              question="Roughly how many do you need?"
              choices={quantities}
              onPick={setQuantity}
            />
          )}

          {step === 4 && main && (
            <div className="bf-result text-center">
              {main.images?.[0] && (
                <div className="relative mx-auto mb-6 aspect-[4/3] w-full max-w-xs overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_50px_rgba(7,17,31,0.14)]">
                  <Image
                    src={main.images[0].src}
                    alt={main.images[0].alt}
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                  <span aria-hidden="true" className="bf-shine absolute inset-0" />
                </div>
              )}
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#007C91]">
                Our recommendation
              </p>
              <h3 className="mt-3 text-3xl font-black text-[#07111F]">
                We&apos;d go with {main.name}
              </h3>
              <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
                For what you&apos;re packing, {main.name.toLowerCase()}
                {main.materials[0] ? ` in ${main.materials[0]}` : ""} is
                the best fit. Send us your size and we&apos;ll price it in 10–15
                minutes.
              </p>
              {alternative && chosenPriority && (
                <p className="mx-auto mt-4 max-w-xl rounded-2xl bg-white p-4 text-sm leading-6 text-slate-600">
                  Also worth comparing:{" "}
                  <Link
                    href={`${productPath(alternative.slug)}`}
                    className="font-black text-[#FF6A00] hover:text-[#007C91]"
                  >
                    {alternative.name}
                  </Link>
                  . {chosenPriority.note}
                </p>
              )}

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href={`/?product=${main.slug}#quote`}
                  className="rounded-full bg-[#FF6A00] px-7 py-3 text-sm font-black text-[#07111F] shadow-lg shadow-orange-500/20 transition hover:bg-[#007C91] hover:text-white"
                >
                  Get My Price
                </Link>
                <Link
                  href={`${productPath(main.slug)}`}
                  className="rounded-full border border-slate-300 px-7 py-3 text-sm font-black text-[#07111F] transition hover:border-[#FF6A00] hover:text-[#FF6A00]"
                >
                  View {main.name}
                </Link>
              </div>

              <button
                type="button"
                onClick={reset}
                className="mt-5 text-sm font-bold text-slate-500 underline-offset-4 hover:text-[#07111F] hover:underline"
              >
                Start Over
              </button>
            </div>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}

function ChoiceGrid({
  question,
  choices,
  onPick,
}: {
  question: string;
  choices: Choice[];
  onPick: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="bf-pop mb-5 w-full text-center text-xl font-black text-[#07111F]">
        {question}
      </legend>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {choices.map((choice, index) => (
          <button
            key={choice.value}
            type="button"
            onClick={() => onPick(choice.value)}
            style={{ animationDelay: `${120 + index * 45}ms` }}
            className="bf-pop group flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-black text-[#07111F] shadow-sm transition hover:-translate-y-1 hover:border-[#FF6A00] hover:text-[#C94F00] hover:shadow-[0_14px_34px_rgba(255,106,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] active:scale-95"
          >
            {choice.slug && (
              <span className="text-[#007C91] transition duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:text-[#FF6A00]">
                <NavIcon name={choice.slug} className="h-8 w-8" />
              </span>
            )}
            {choice.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
