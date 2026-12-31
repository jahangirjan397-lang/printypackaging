import Image from "next/image";
import Link from "next/link";

const industries = [
  {
    image: "/images/products/cosmetic-boxes/cosmetic-boxes-hero-v3-brand.webp",
    alt: "Printed cosmetic boxes for lipstick, serum, mascara and face cream",
    title: "Cosmetic Packaging",
    href: "/cosmetic-packaging",
    text: "Cartons and rigid boxes with space for your ingredient list and finishes that catch the eye on a shelf.",
    choices: [
      { label: "Lipstick boxes", href: "/cosmetic-packaging/cosmetic-boxes" },
      { label: "Serum boxes", href: "/retail-packaging/folding-cartons" },
      { label: "Skincare sets", href: "/luxury-packaging/rigid-boxes" },
    ],
  },
  {
    image: "/images/products/burger-boxes/burger-boxes-hero-v3-brand.webp",
    alt: "Two printed burger boxes stacked for takeaway food",
    title: "Food Packaging",
    href: "/food-packaging",
    text: "Grease-resistant, food-grade boxes and wraps for bakeries, cafés and takeaway kitchens.",
    choices: [
      { label: "Bakery boxes", href: "/bakery-packaging/bakery-boxes" },
      { label: "Burger boxes", href: "/food-packaging/burger-boxes" },
      { label: "Butter paper", href: "/food-packaging/butter-paper" },
    ],
  },
  {
    image: "/images/products/mailer-boxes/mailer-boxes-hero-v3-brand.webp",
    alt: "Open printed mailer box packed with products for an online order",
    title: "Ecommerce Packaging",
    href: "/ecommerce-packaging",
    text: "Custom mailer boxes and shipping boxes that protect your orders on the way and make a good first impression when they arrive.",
    choices: [
      { label: "Mailer boxes", href: "/ecommerce-packaging/mailer-boxes" },
      { label: "Shipping boxes", href: "/ecommerce-packaging/shipping-boxes" },
      { label: "Inserts", href: "/ecommerce-packaging/subscription-boxes" },
    ],
  },
  {
    image: "/images/products/display-boxes/display-boxes-front-v3-brand-e1.webp",
    alt: "Printed counter display boxes filled with small retail cartons",
    title: "Retail Packaging",
    href: "/retail-packaging",
    text: "Shelf-ready cartons, counter displays and hang tab boxes that help your product get picked up in store.",
    choices: [
      { label: "Display boxes", href: "/retail-packaging/display-boxes" },
      { label: "Hang tab boxes", href: "/household-packaging/hang-tab-boxes" },
      { label: "Window boxes", href: "/retail-packaging/window-boxes" },
    ],
  },
  {
    image: "/images/products/gift-boxes/gift-boxes-x1-brand.webp",
    alt: "Magnetic gift box in aqua closed with a ribbon bow",
    title: "Gift Packaging",
    href: "/gift-packaging",
    text: "Magnetic, drawer and two-piece rigid boxes for corporate gifts, hampers and seasonal sets.",
    choices: [
      { label: "Magnetic boxes", href: "/luxury-packaging/magnetic-boxes" },
      { label: "Drawer boxes", href: "/luxury-packaging/drawer-boxes" },
      { label: "Gift sets", href: "/gift-packaging/gift-boxes" },
    ],
  },
  {
    image: "/images/products/apparel-boxes/apparel-boxes-hero-v3-brand-v2.webp",
    alt: "Branded apparel box and paper bag with folded jeans",
    title: "Apparel Packaging",
    href: "/apparel-packaging",
    text: "Branded boxes, bags and hang tags for clothing, shoes and accessories.",
    choices: [
      { label: "Apparel boxes", href: "/apparel-packaging/apparel-boxes" },
      { label: "Paper bags", href: "/retail-packaging/paper-bags" },
      { label: "Hang tags", href: "/apparel-packaging/hang-tags" },
    ],
  },
];

export default function IndustryBuyerSection() {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-[#EEF7FA] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <h2 className="max-w-2xl text-3xl font-black tracking-tight text-[#07111F] sm:text-4xl lg:text-5xl">
            Custom Packaging Boxes for Your Industry
          </h2>
          <p className="max-w-2xl text-base leading-8 text-slate-600 lg:justify-self-end">
            A cupcake box and a serum box have very different jobs. Food
            packaging has to be food-safe, cosmetic boxes need room for
            ingredient lists, and ecommerce boxes take a beating in transit. We
            plan custom box solutions around how your product is actually sold
            and shipped.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <article
              key={industry.title}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_16px_45px_rgba(7,17,31,0.06)] transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_24px_65px_rgba(7,17,31,0.10)]"
            >
              <div className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-[#00C2E8] via-[#007C91] to-[#FF6A00] opacity-70 transition group-hover:opacity-100" />

              <Link
                href={industry.href}
                tabIndex={-1}
                className="relative block aspect-[4/3] overflow-hidden bg-slate-100"
              >
                <Image
                  src={industry.image}
                  alt={industry.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </Link>

              <div className="p-6">
              <h3 className="text-xl font-black text-[#07111F]">
                <Link href={industry.href} className="transition hover:text-[#C94F00]">
                  {industry.title}
                </Link>
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-slate-600">
                {industry.text}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {industry.choices.map((choice) => (
                  <Link
                    key={choice.label}
                    href={choice.href}
                    className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:bg-[#FFF0E4] hover:text-[#C94F00]"
                  >
                    {choice.label}
                  </Link>
                ))}
              </div>

              <Link
                href={industry.href}
                className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#C94F00] transition group-hover:gap-3 group-hover:text-[#007C91]"
              >
                View {industry.title.toLowerCase()} <span aria-hidden="true">→</span>
              </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
