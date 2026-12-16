import Link from "next/link";
import { categoryPath } from "@/data/productCategoryMap";

// Internal links from the blog to the main packaging pages: helps buyers move
// from reading to the product they need, and tells Google which pages matter.
const popular = [
  { slug: "food-packaging", name: "Food Packaging" },
  { slug: "ecommerce-packaging", name: "Mailer & Shipping Boxes" },
  { slug: "luxury-packaging", name: "Luxury & Rigid Boxes" },
  { slug: "retail-packaging", name: "Retail Packaging" },
  { slug: "cosmetic-packaging", name: "Cosmetic Boxes" },
  { slug: "bakery-packaging", name: "Bakery Boxes" },
  { slug: "candle-packaging", name: "Candle Boxes" },
  { slug: "custom-printing", name: "Custom Printing" },
];

export default function BlogPackagingLinks() {
  return (
    <section aria-labelledby="blog-packaging-links" className="bg-white text-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <h2 id="blog-packaging-links" className="text-2xl font-black tracking-tight sm:text-3xl">
          Popular custom packaging
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          Read the guide, then see the boxes: every category comes with a free dieline, a digital proof and
          a price within 10-15 minutes.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((item) => (
            <li key={item.slug}>
              <Link
                href={categoryPath(item.slug)}
                className="flex items-center justify-between rounded-2xl border border-slate-200 px-5 py-4 font-black transition hover:border-[#FF6A00] hover:text-[#FF6A00]"
              >
                {item.name}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
