// SEO URL structure (owner 2026-12-13):
//   category page  printypackaging.com/<category>            e.g. /food-packaging
//   product page   printypackaging.com/<category>/<product>  e.g. /food-packaging/butter-paper
// A product can be shown on several category pages, but it lives at ONE address,
// under the category below. Changing a product's category here changes its URL:
// next.config.ts sends the old /products/<slug> address to the new one (301).
// Keep this file free of imports: next.config.ts reads it.

export const primaryCategoryByProduct: Record<string, string> = {
  // luxury
  "rigid-boxes": "luxury-packaging",
  "luxury-packaging": "luxury-packaging",
  "magnetic-boxes": "luxury-packaging",
  "drawer-boxes": "luxury-packaging",
  "two-piece-rigid-boxes": "luxury-packaging",
  // food & bakery
  "food-packaging": "food-packaging",
  "butter-paper": "food-packaging",
  "burger-boxes": "food-packaging",
  "pizza-boxes": "food-packaging",
  "gable-boxes": "food-packaging",
  "bakery-boxes": "bakery-packaging",
  "cake-boxes": "bakery-packaging",
  "cupcake-boxes": "bakery-packaging",
  "cookie-boxes": "bakery-packaging",
  // retail
  "folding-cartons": "retail-packaging",
  "paper-bags": "retail-packaging",
  "labels-stickers": "retail-packaging",
  "display-boxes": "retail-packaging",
  "window-boxes": "retail-packaging",
  "sleeve-boxes": "retail-packaging",
  "kraft-boxes": "retail-packaging",
  // cosmetic
  "cosmetic-boxes": "cosmetic-packaging",
  "perfume-boxes": "cosmetic-packaging",
  "soap-boxes": "cosmetic-packaging",
  // industries
  "candle-boxes": "candle-packaging",
  "jewelry-boxes": "jewelry-packaging",
  "gift-boxes": "gift-packaging",
  "pillow-boxes": "confectionery-packaging",
  "apparel-boxes": "apparel-packaging",
  "hang-tags": "apparel-packaging",
  "pharmaceutical-boxes": "health-pharma-packaging",
  "tuck-end-boxes": "household-packaging",
  "hang-tab-boxes": "household-packaging",
  // e-commerce / corrugated
  "mailer-boxes": "ecommerce-packaging",
  "kraft-mailer-boxes": "ecommerce-packaging",
  "black-mailer-boxes": "ecommerce-packaging",
  "white-mailer-boxes": "ecommerce-packaging",
  "shipping-boxes": "ecommerce-packaging",
  "subscription-boxes": "ecommerce-packaging",
  // industry box pages (new menu, 2026-12-21)
  "chocolate-boxes": "confectionery-packaging",
  "coffee-boxes": "food-packaging",
  "tea-boxes": "food-packaging",
  "cereal-boxes": "food-packaging",
  "spice-boxes": "food-packaging",
  "tube-packaging": "retail-packaging",
  "bottle-boxes": "retail-packaging",
  "cbd-oil-boxes": "health-pharma-packaging",
  "health-boxes": "health-pharma-packaging",
  "christmas-boxes": "gift-packaging",
  "round-boxes": "gift-packaging",
  "holiday-boxes": "gift-packaging",
  "electronics-boxes": "retail-packaging",
  "auto-parts-boxes": "household-packaging",
  "hardware-boxes": "household-packaging",
  "kitchenware-boxes": "household-packaging",
  "stationery-boxes": "retail-packaging",
  "product-boxes": "retail-packaging",
  "favor-boxes": "events-packaging",
  "mylar-bags": "food-packaging",
  "stand-up-pouches": "food-packaging",
  "paper-cups": "food-packaging",
  "wrapping-paper": "gift-packaging",
  "cigarette-boxes": "retail-packaging",
  "vape-boxes": "retail-packaging",
  "pre-roll-boxes": "retail-packaging",
  "hemp-boxes": "retail-packaging",
  // print
  "business-cards": "custom-printing",
  "thank-you-cards": "custom-printing",
  "flyers": "custom-printing",
  "brochures": "custom-printing",
  "catalogs-magazines": "custom-printing",
  "booklets": "custom-printing",
  "postcards": "custom-printing",
  "greeting-cards": "custom-printing",
  "invitation-cards": "custom-printing",
  "posters": "custom-printing",
  "banners": "custom-printing",
  "clings-decals": "custom-printing",
  "menus": "custom-printing",
  "table-tents": "custom-printing",
  "paper-coasters": "custom-printing",
  "door-hangers": "custom-printing",
  "bookmarks": "custom-printing",
  "calendars": "custom-printing",
  "letterheads": "custom-printing",
  "envelopes": "custom-printing",
  "presentation-folders": "custom-printing",
  "note-pads": "custom-printing",
  "carbonless-forms": "custom-printing",
  "tickets": "custom-printing",
};

// every category page; must match src/data/categories.ts (the build stops if not)
export const categorySlugs = [
  "luxury-packaging",
  "food-packaging",
  "retail-packaging",
  "cosmetic-packaging",
  "printing-finishing",
  "apparel-packaging",
  "bakery-packaging",
  "confectionery-packaging",
  "candle-packaging",
  "gift-packaging",
  "jewelry-packaging",
  "household-packaging",
  "sports-packaging",
  "toys-games-packaging",
  "events-packaging",
  "health-pharma-packaging",
  "ecommerce-packaging",
  "custom-printing",
  "restaurant-prints",
  "packaging-prints",
];

// true for /<category> and /<category>/<product>
export function isCategoryOrProductPath(pathname: string) {
  const first = pathname.split("/")[1] ?? "";
  return categorySlugs.includes(first);
}

export function isProductPath(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  return parts.length === 2 && primaryCategoryByProduct[parts[1]] === parts[0];
}

export function categoryPath(categorySlug: string) {
  return `/${categorySlug}`;
}

export function productPath(productSlug: string) {
  const category = primaryCategoryByProduct[productSlug];
  return category ? `/${category}/${productSlug}` : `/products`;
}
