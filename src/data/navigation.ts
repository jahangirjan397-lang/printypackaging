import { productPath, categoryPath } from "./productCategoryMap";
// Header menus. `icon` is a NavIcon name (usually the product slug).

export type NavItem = {
  name: string;
  href: string;
  icon: string;
  text?: string;
};

export type NavMenu = {
  title: string;
  heading: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  items: NavItem[];
  // Optional footer link under the grid (e.g. a buying guide)
  extra?: NavItem;
};

const product = (name: string, slug: string): NavItem => ({
  name,
  href: `${productPath(slug)}`,
  icon: slug,
});

const industry = (name: string, slug: string): NavItem => ({
  name,
  href: `${categoryPath(slug)}`,
  icon: slug,
});

const productAs = (name: string, slug: string, icon: string): NavItem => ({
  name,
  href: `${productPath(slug)}`,
  icon,
});

// Menu from the SEO team's PDFs (owner 2026-12-30): dropdowns show category
// names only, in the PDF's order; the products sit inside each category page.
// Left out because Printy does not make them: tins, poly bags, cosmetic jars,
// tote bags and spouted pouches.
export const navMenus: NavMenu[] = [
  {
    title: "Boxes by Industry",
    heading: "Boxes by Industry",
    description: "Find the packaging made for your kind of product.",
    ctaText: "All Industries",
    ctaHref: "/categories",
    items: [
      industry("Apparel Boxes", "apparel-packaging"),
      industry("Bakery Boxes", "bakery-packaging"),
      industry("Candle Boxes", "candle-packaging"),
      industry("Confectionery Boxes", "confectionery-packaging"),
      industry("Cosmetic Boxes", "cosmetic-packaging"),
      industry("E-commerce Boxes", "ecommerce-packaging"),
      industry("Event & Wedding Boxes", "events-packaging"),
      industry("Food Boxes", "food-packaging"),
      industry("Gift Boxes", "gift-packaging"),
      industry("Household Boxes", "household-packaging"),
      industry("Jewelry Boxes", "jewelry-packaging"),
      industry("Luxury Boxes", "luxury-packaging"),
      industry("Pharma Boxes", "health-pharma-packaging"),
      industry("Retail Boxes", "retail-packaging"),
      industry("Sports Boxes", "sports-packaging"),
      industry("Toy Boxes", "toys-games-packaging"),
      productAs("Auto Parts Boxes", "auto-parts-boxes", "shipping-boxes"),
      productAs("Bottle Boxes", "bottle-boxes", "perfume-boxes"),
      productAs("CBD Boxes", "cbd-oil-boxes", "pharmaceutical-boxes"),
      productAs("Cereal Boxes", "cereal-boxes", "folding-cartons"),
      productAs("Chocolate Boxes", "chocolate-boxes", "drawer-boxes"),
      productAs("Christmas Boxes", "christmas-boxes", "gift-boxes"),
      productAs("Cigarette Boxes", "cigarette-boxes", "tuck-end-boxes"),
      productAs("Coffee Packaging", "coffee-boxes", "food-packaging"),
      productAs("Custom Paper Cups", "paper-cups", "food-packaging"),
      productAs("Electronics Boxes", "electronics-boxes", "two-piece-rigid-boxes"),
      productAs("Hardware Boxes", "hardware-boxes", "hang-tab-boxes"),
      productAs("Health Boxes", "health-boxes", "pharmaceutical-boxes"),
      productAs("Hemp Boxes", "hemp-boxes", "kraft-boxes"),
      productAs("Holiday Boxes", "holiday-boxes", "gift-boxes"),
      productAs("Kitchenware Boxes", "kitchenware-boxes", "kraft-boxes"),
      product("Pizza Boxes", "pizza-boxes"),
      productAs("Pre Roll Boxes", "pre-roll-boxes", "hang-tab-boxes"),
      productAs("Product Boxes", "product-boxes", "folding-cartons"),
      product("Shipping Boxes", "shipping-boxes"),
      product("Soap Boxes", "soap-boxes"),
      productAs("Spice Packaging", "spice-boxes", "tuck-end-boxes"),
      productAs("Stationery Boxes", "stationery-boxes", "sleeve-boxes"),
      productAs("Tea Packaging", "tea-boxes", "tuck-end-boxes"),
      productAs("Vape Boxes", "vape-boxes", "display-boxes"),
    ],
  },
  {
    title: "Boxes by Material",
    heading: "Boxes by Material",
    description: "Choose the board that protects your product.",
    ctaText: "Materials Guide",
    ctaHref: "/packaging-materials",
    items: [
      product("Rigid Boxes", "rigid-boxes"),
      product("Cardboard Boxes", "folding-cartons"),
      productAs("Corrugated Boxes", "shipping-boxes", "shipping-boxes"),
      product("Kraft Boxes", "kraft-boxes"),
      productAs("Custom Mylar Bags", "mylar-bags", "paper-bags"),
    ],
  },
  {
    title: "Boxes by Style",
    heading: "Boxes by Style",
    description: "Pick the structure first. Every style is made to your size.",
    ctaText: "All Products",
    ctaHref: "/products",
    items: [
      product("Mailer Boxes", "mailer-boxes"),
      product("Custom Tuck Boxes", "tuck-end-boxes"),
      product("Display Boxes", "display-boxes"),
      product("Gable Boxes", "gable-boxes"),
      product("Pillow Boxes", "pillow-boxes"),
      product("Window Packaging", "window-boxes"),
      product("Trays and Sleeves", "sleeve-boxes"),
      product("Custom Hang Tags", "hang-tags"),
      product("Custom Paper Bags", "paper-bags"),
      product("Labels & Stickers", "labels-stickers"),
      productAs("Favor Boxes", "favor-boxes", "pillow-boxes"),
      product("Round Boxes", "round-boxes"),
      productAs("Stand-Up Pouches", "stand-up-pouches", "paper-bags"),
      product("Tube Packaging", "tube-packaging"),
      productAs("Wrapping Paper", "wrapping-paper", "butter-paper"),
    ],
  },
  {
    title: "Custom Printing",
    heading: "Custom Printing",
    description: "Prints that match your packaging.",
    ctaText: "All Custom Printing",
    ctaHref: "/custom-printing",
    items: [
      { name: "Restaurant Prints", href: categoryPath("restaurant-prints"), icon: "menus" },
      { name: "Packaging Prints", href: categoryPath("packaging-prints"), icon: "butter-paper" },
    ],
  },
];

// Plain links next to the dropdowns
export const navLinks = [
  { name: "Blog", href: "/blog" },
  { name: "Case Studies", href: "/client-stories" },
  { name: "Reviews", href: "/#reviews" },
  { name: "Portfolio", href: "/portfolio" },
];

// Products the PDF groups under a material or style that is itself a product
// page. They come first in that page's related products.
export const productGroups: Record<string, string[]> = {
  "rigid-boxes": ["magnetic-boxes", "drawer-boxes", "two-piece-rigid-boxes", "luxury-packaging"],
  "shipping-boxes": ["mailer-boxes"],
  "kraft-boxes": ["kraft-mailer-boxes"],
  "mailer-boxes": ["kraft-mailer-boxes", "white-mailer-boxes", "black-mailer-boxes", "subscription-boxes"],
  "tuck-end-boxes": ["hang-tab-boxes"],
  "labels-stickers": ["clings-decals"],
};
