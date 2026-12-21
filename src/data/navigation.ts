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

// Menu structure from the SEO team's new menu (owner 2026-12-21): boxes by
// industry, style and material. Only packaging Printy makes; never tins.
const productAs = (name: string, slug: string, icon: string): NavItem => ({
  name,
  href: `${productPath(slug)}`,
  icon,
});

export const navMenus: NavMenu[] = [
  {
    title: "Industries",
    heading: "Boxes by Industry",
    description: "Find the boxes, bags and prints made for your kind of business.",
    ctaText: "All Industries",
    ctaHref: "/categories",
    items: [
      industry("Food Packaging", "food-packaging"),
      industry("Bakery Packaging", "bakery-packaging"),
      industry("Confectionery Packaging", "confectionery-packaging"),
      industry("Cosmetic Packaging", "cosmetic-packaging"),
      industry("Candle Packaging", "candle-packaging"),
      industry("Apparel Packaging", "apparel-packaging"),
      industry("Jewelry Packaging", "jewelry-packaging"),
      industry("Gift Packaging", "gift-packaging"),
      industry("Retail Packaging", "retail-packaging"),
      industry("Household Packaging", "household-packaging"),
      industry("Sports Packaging", "sports-packaging"),
      industry("Toy & Game Packaging", "toys-games-packaging"),
      industry("Event & Wedding Packaging", "events-packaging"),
      industry("Health & Pharma Packaging", "health-pharma-packaging"),
      industry("E-commerce Packaging", "ecommerce-packaging"),
      industry("Luxury Packaging", "luxury-packaging"),
      productAs("Chocolate Boxes", "chocolate-boxes", "drawer-boxes"),
      productAs("Coffee Boxes", "coffee-boxes", "food-packaging"),
      productAs("Tea Boxes", "tea-boxes", "tuck-end-boxes"),
      productAs("Cereal Boxes", "cereal-boxes", "folding-cartons"),
      productAs("Spice Boxes", "spice-boxes", "tuck-end-boxes"),
      productAs("Bottle Boxes", "bottle-boxes", "perfume-boxes"),
      productAs("CBD Oil Boxes", "cbd-oil-boxes", "pharmaceutical-boxes"),
      productAs("Christmas & Holiday Boxes", "christmas-boxes", "gift-boxes"),
      productAs("Electronics Boxes", "electronics-boxes", "two-piece-rigid-boxes"),
      productAs("Kitchenware Boxes", "kitchenware-boxes", "kraft-boxes"),
      productAs("Hardware Boxes", "hardware-boxes", "hang-tab-boxes"),
      productAs("Auto Parts Boxes", "auto-parts-boxes", "shipping-boxes"),
      productAs("Stationery Boxes", "stationery-boxes", "sleeve-boxes"),
      productAs("Favor Boxes", "favor-boxes", "pillow-boxes"),
      productAs("Paper Cups", "paper-cups", "food-packaging"),
      productAs("Cigarette Boxes", "cigarette-boxes", "tuck-end-boxes"),
      productAs("Vape Boxes", "vape-boxes", "display-boxes"),
      productAs("Pre-Roll Boxes", "pre-roll-boxes", "hang-tab-boxes"),
      productAs("Hemp Boxes", "hemp-boxes", "kraft-boxes"),
    ],
  },
  {
    title: "Box Styles",
    heading: "Boxes by Style",
    description: "Pick the structure first. Every style is made to your size.",
    ctaText: "All Products",
    ctaHref: "/products",
    items: [
      productAs("Product Boxes", "product-boxes", "folding-cartons"),
      product("Mailer Boxes", "mailer-boxes"),
      product("Tuck End Boxes", "tuck-end-boxes"),
      product("Folding Cartons", "folding-cartons"),
      product("Rigid Boxes", "rigid-boxes"),
      product("Magnetic Boxes", "magnetic-boxes"),
      product("Drawer Boxes", "drawer-boxes"),
      product("Two-Piece Rigid Boxes", "two-piece-rigid-boxes"),
      product("Sleeve Boxes", "sleeve-boxes"),
      product("Window Boxes", "window-boxes"),
      product("Pillow Boxes", "pillow-boxes"),
      product("Gable Boxes", "gable-boxes"),
      product("Display Boxes", "display-boxes"),
      product("Hang Tab Boxes", "hang-tab-boxes"),
      product("Shipping Boxes", "shipping-boxes"),
      product("Subscription Boxes", "subscription-boxes"),
      product("Gift Boxes", "gift-boxes"),
      product("Luxury Packaging", "luxury-packaging"),
    ],
  },
  {
    title: "Materials",
    heading: "Boxes by Material",
    description: "Kraft, corrugated, rigid board or cardboard: choose what protects your product.",
    ctaText: "Materials Guide",
    ctaHref: "/packaging-materials",
    items: [
      product("Kraft Boxes", "kraft-boxes"),
      product("Kraft Mailer Boxes", "kraft-mailer-boxes"),
      product("White Mailer Boxes", "white-mailer-boxes"),
      product("Black Mailer Boxes", "black-mailer-boxes"),
      { name: "Corrugated Boxes", href: "/ecommerce-packaging/shipping-boxes", icon: "shipping-boxes" },
      { name: "Rigid Board Boxes", href: "/luxury-packaging/rigid-boxes", icon: "rigid-boxes" },
      { name: "Cardboard Boxes", href: "/retail-packaging/folding-cartons", icon: "folding-cartons" },
      productAs("Mylar Bags", "mylar-bags", "paper-bags"),
      productAs("Stand-Up Pouches", "stand-up-pouches", "paper-bags"),
    ],
    extra: {
      name: "Not sure which board? Read the materials guide",
      href: "/packaging-materials",
      icon: "materials",
    },
  },
  {
    title: "Custom Printing",
    heading: "Custom Printing",
    description: "Packaging extras, stationery and marketing prints from one supplier.",
    ctaText: "Get a Quote",
    ctaHref: "/#quote",
    items: [
      // Goes with your packaging
      product("Labels & Stickers", "labels-stickers"),
      product("Thank You Cards", "thank-you-cards"),
      product("Hang Tags", "hang-tags"),
      product("Butter Paper", "butter-paper"),
      productAs("Wrapping & Tissue Paper", "wrapping-paper", "butter-paper"),
      product("Paper Bags", "paper-bags"),
      { name: "Packaging Sleeves", href: "/retail-packaging/sleeve-boxes", icon: "sleeve-boxes" },
      // Business stationery
      product("Business Cards", "business-cards"),
      product("Letterheads", "letterheads"),
      product("Envelopes", "envelopes"),
      product("Presentation Folders", "presentation-folders"),
      product("Note Pads", "note-pads"),
      product("Carbonless Forms", "carbonless-forms"),
      // Marketing
      product("Flyers", "flyers"),
      product("Brochures", "brochures"),
      product("Catalogs & Magazines", "catalogs-magazines"),
      product("Booklets", "booklets"),
      product("Postcards", "postcards"),
      product("Posters", "posters"),
      product("Banners", "banners"),
      product("Door Hangers", "door-hangers"),
      product("Clings & Decals", "clings-decals"),
      // Restaurants, events and gifts
      product("Menus", "menus"),
      product("Table Tents", "table-tents"),
      product("Paper Coasters", "paper-coasters"),
      product("Invitation Cards", "invitation-cards"),
      product("Greeting Cards", "greeting-cards"),
      product("Tickets", "tickets"),
      product("Calendars", "calendars"),
      product("Bookmarks", "bookmarks"),
    ],
    extra: {
      name: "Finishes: foil, spot UV, embossing",
      href: "/finishing-options",
      icon: "finishes",
    },
  },
  {
    title: "Resources",
    heading: "Learn & Plan",
    description: "Guides to help you order the right packaging the first time.",
    ctaText: "Resources Hub",
    ctaHref: "/resources",
    items: [
      { name: "Packaging Blog", href: "/blog", icon: "blog", text: "Tips, costs and how-to guides" },
      { name: "Case Studies", href: "/client-stories", icon: "gallery", text: "Real client packaging projects" },
      { name: "Customer Reviews", href: "/#reviews", icon: "faq", text: "What our clients say" },
      { name: "Packaging Gallery", href: "/portfolio", icon: "gallery", text: "Box ideas and real styles" },
      { name: "Materials Guide", href: "/packaging-materials", icon: "materials", text: "Kraft, corrugated, rigid board" },
      { name: "Finishing Options", href: "/finishing-options", icon: "finishes", text: "Foil, spot UV, lamination" },
      { name: "Dieline Library", href: "/dielines", icon: "artwork", text: "50+ box styles, free in your size" },
      { name: "Dieline Generator", href: "/dieline-generator", icon: "process", text: "Free PDF/SVG template in seconds" },
      { name: "Nutrition Label Generator", href: "/nutrition-label-generator", icon: "artwork", text: "Free FDA & UK/EU nutrition labels" },
      { name: "Artwork & Dielines", href: "/artwork-guide", icon: "artwork", text: "Get your files print-ready" },
      { name: "Design Services", href: "/design-services", icon: "artwork", text: "Packaging, labels, logos, Amazon" },
      { name: "Sample Kit", href: "/sample-kit", icon: "sample-kit", text: "Feel materials before ordering" },
      { name: "How Ordering Works", href: "/custom-packaging", icon: "process", text: "From quote to delivery" },
      { name: "FAQ", href: "/faq", icon: "faq", text: "MOQ, timing, shipping, payment" },
    ],
  },
];
