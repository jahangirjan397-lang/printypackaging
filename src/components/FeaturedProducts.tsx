import Image from "next/image";
import Link from "next/link";
import { products } from "../data/products";
import {
  formatStartingPrice,
  getStartingPrice,
  startingPriceNote,
  SHOW_PRICES,
} from "../data/startingPrices";
import { productPath } from "../data/productCategoryMap";

// The eight styles on the home page, with buyer-friendly blurbs
const featured: Array<{ slug: string; label: string; text: string }> = [
  { slug: "mailer-boxes", label: "Mailer Boxes", text: "Our most popular box for online stores. Tough corrugated board that locks shut without tape, printed inside and out." },
  { slug: "rigid-boxes", label: "Rigid Boxes", text: "Thick, wrapped board that feels expensive in the hand. Made for jewelry, perfume, watches and gift sets." },
  { slug: "folding-cartons", label: "Folding Cartons", text: "The light, flat-packed boxes you see on pharmacy and beauty shelves. Great for skincare, supplements and small retail items." },
  { slug: "food-packaging", label: "Food Packaging", text: "Bakery boxes, burger boxes and takeaway packs in food-grade board that holds up to grease and steam." },
  { slug: "butter-paper", label: "Butter Paper", text: "Thin greaseproof sheets printed with your logo, for wrapping burgers, sandwiches and pastries." },
  { slug: "paper-bags", label: "Paper Bags", text: "Kraft or white shopping and takeaway bags, with twisted, flat or rope handles." },
  { slug: "labels-stickers", label: "Labels and Stickers", text: "Labels for jars, bottles, candles and mailers. Paper, vinyl or clear, on rolls or sheets." },
  { slug: "luxury-packaging", label: "Luxury Packaging", text: "Premium custom boxes with magnetic lids, pull-out drawers, foil, embossing and fitted inserts." },
];

const featuredProducts = featured.flatMap((entry) => {
  const product = products.find((item) => item.slug === entry.slug);
  return product ? [{ ...product, ...entry }] : [];
});

export default function FeaturedProducts() {
  return (
    <section
      id="products"
      className="bg-[linear-gradient(180deg,#F7FAFC_0%,#FFFFFF_100%)] px-4 py-14 sm:px-5 md:px-8 md:py-16"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1520px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl text-3xl font-black tracking-tight text-[#07111F] sm:text-4xl md:text-5xl">
            Custom Printed Boxes and Packaging for Every Product
          </h2>

          <p className="max-w-xl text-sm leading-7 text-slate-600 md:text-right md:text-base">
            Start with the box style that looks closest to what you need. If
            none of them feel right, tell us what you sell and we&apos;ll point
            you to the one that works. Every style is made to your size and
            printed with your logo.
          </p>
        </div>

        <p className="mt-6 inline-flex rounded-full bg-[#FF6A00]/10 px-4 py-2 text-xs font-black text-[#C94F00] md:text-sm">
          Pick any product and get a price in 10–15 minutes
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((item) => {
            const productImage = item.images?.[0];
            const startingPrice = getStartingPrice(item.slug);
            const price = startingPrice ? formatStartingPrice(startingPrice) : null;

            return (
              <Link
                key={item.slug}
                href={productPath(item.slug)}
                prefetch={false}
                aria-label={"View " + item.label}
                className="group block overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_14px_42px_rgba(7,17,31,0.07)] transition duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_24px_70px_rgba(7,17,31,0.12)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#FFFDF9]">
                  {productImage ? (
                    <Image
                      src={productImage.src}
                      alt={productImage.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.025]"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(0,194,232,0.18),transparent_34%),linear-gradient(135deg,#FFFFFF,#EAF7FA)]" />
                  )}
                </div>

                <div className="p-6">
                  {/* Category sits under the photo so nothing covers the box */}
                  <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#007C91]">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 text-xl font-black text-[#07111F]">{item.label}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.text}
                  </p>
                  <div className="mt-5 flex items-end justify-between gap-3">
                    {price ? (
                      <p className="text-sm font-bold text-slate-500">
                        Est. from{" "}
                        <span className="text-lg font-black text-[#07111F]">{price.amount}</span>
                        {price.per}
                        {price.ladder.length > 1 && (
                          <span className="block text-xs font-bold text-slate-400">{price.basis}</span>
                        )}
                      </p>
                    ) : (
                      <p className="text-sm font-black text-[#07111F]">
                        Price in 10-15 min
                      </p>
                    )}
                    <span className="inline-flex font-black text-[#D95500] transition group-hover:text-[#007C91]">
                      View {item.label} →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
          <p className="text-sm leading-7 text-slate-600 md:text-base">
            Three things set your price: the size of the box, how many you order
            and the finish you choose. Bigger runs bring the price per box down.
            If you want cheap custom boxes that still look good, stick to one or
            two print colours and skip the extras. Buying in bulk? Ask us about
            custom boxes wholesale rates and we&apos;ll show you the price
            breaks.
          </p>
          {SHOW_PRICES && (
            <p className="mt-3 text-xs leading-6 text-slate-500">
              Prices shown are rough estimates for a standard size, not fixed
              prices. {startingPriceNote}
            </p>
          )}
          <Link
            href="/products"
            prefetch={false}
            className="mt-5 inline-flex rounded-full bg-[#07111F] px-6 py-3 text-sm font-black text-white transition hover:bg-[#FF6A00] hover:text-[#07111F]"
          >
            See All Custom Boxes
          </Link>
        </div>
      </div>
    </section>
  );
}
