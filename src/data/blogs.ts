import fs from "node:fs";
import path from "node:path";

// Blog posts live in content/blogs/<slug>.json and are edited from /admin
// (Decap CMS). This file only reads them; do not add posts here.

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  coverImage: string;
  coverAlt: string;
  keywords: string[];
  // Optional SEO overrides; fall back to title / excerpt
  seoTitle?: string;
  metaDescription?: string;
  // Date of the last real content update (YYYY-MM-DD)
  updatedAt?: string;
  author?: string;
  // Product slugs linked from the article
  relatedProducts?: string[];
  // 3-5 one-line answers shown in a box at the top of the article
  keyTakeaways: string[];
  sections: {
    heading: string;
    // true = sub-section of the section above it (H3 instead of H2)
    subSection?: boolean;
    // Separate paragraphs with a blank line ("\n\n")
    body: string;
    table?: {
      caption: string;
      headers: string[];
      rows: string[][];
    };
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
};

type BlogFile = Omit<BlogPost, "sections" | "keyTakeaways"> & {
  draft?: boolean;
  keyTakeaways?: string[];
  sections: {
    heading: string;
    // true = sub-section of the section above it (H3 instead of H2)
    subSection?: boolean;
    body: string;
    tableCaption?: string;
    // One row per line, cells separated by "|". The first line is the header.
    table?: string;
  }[];
};

const blogDirectory = path.join(process.cwd(), "content", "blogs");

function parseTable(text: string, caption: string) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.split("|").map((cell) => cell.trim()));

  if (lines.length < 2) return undefined;

  const [headers, ...rows] = lines;
  return { caption: caption || headers.join(", "), headers, rows };
}

function toPost(file: BlogFile): BlogPost {
  return {
    ...file,
    keywords: file.keywords ?? [],
    keyTakeaways: (file.keyTakeaways ?? []).map((item) => item.trim()).filter(Boolean),
    faqs: file.faqs ?? [],
    sections: (file.sections ?? []).map((section) => ({
      heading: section.heading,
      subSection: section.subSection ?? false,
      body: section.body ?? "",
      table: section.table?.trim()
        ? parseTable(section.table, section.tableCaption ?? "")
        : undefined,
    })),
  };
}

// The date readers see: when the content was last published or rewritten
export function latestDate(post: Pick<BlogPost, "publishedAt" | "updatedAt">) {
  return post.updatedAt && post.updatedAt > post.publishedAt ? post.updatedAt : post.publishedAt;
}

function loadBlogPosts(): BlogPost[] {
  return fs
    .readdirSync(blogDirectory)
    .filter((name) => name.endsWith(".json"))
    .map(
      (name) =>
        JSON.parse(
          fs.readFileSync(path.join(blogDirectory, name), "utf8"),
        ) as BlogFile,
    )
    .filter((file) => !file.draft)
    .map(toPost)
    // Newest first (a rewritten post counts as new); posts from the same day
    // stay in title order
    .sort(
      (a, b) =>
        latestDate(b).localeCompare(latestDate(a)) ||
        a.title.localeCompare(b.title),
    );
}

export const blogPosts: BlogPost[] = loadBlogPosts();

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

// "2026-07-01" -> "July 1, 2026" (read as a calendar date, no time zone shift)
export function formatBlogDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return date;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

// Other posts that fit this one best: same category first, then shared
// linked products, then the newest
export function getRelatedPosts(post: BlogPost, count = 3) {
  const products = new Set(post.relatedProducts ?? []);
  return blogPosts
    .filter((item) => item.slug !== post.slug)
    .map((item, index) => ({
      item,
      index,
      score:
        (item.category === post.category ? 3 : 0) +
        (item.relatedProducts ?? []).filter((slug) => products.has(slug)).length,
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, count)
    .map(({ item }) => item);
}

// Topic pages: /blog/topic/<slug>, one per post category ("Quote Guide" -> "quote-guide")
export function blogTopicSlug(category: string) {
  return category
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export type BlogTopic = { slug: string; name: string; count: number; intro: string; heading: string };

// "Quote Guide" -> "Quote Guides", "Materials" -> "Materials Guides"
function topicHeading(name: string) {
  return /guide$/i.test(name) ? `${name}s` : `${name} Guides`;
}

// Short intro shown under each topic page heading (and used as its meta description)
const topicIntros: Record<string, string> = {
  "quote-guide":
    "How custom box prices work, what to send for an exact quote and how to compare suppliers on the same specification.",
  ecommerce:
    "Mailer boxes, shipping sizes and unboxing ideas for online stores and subscription brands that ship every day.",
  "food-packaging":
    "Food-safe papers, takeaway boxes and wrapping for restaurants, bakeries and food brands, with the right material for each use.",
  materials:
    "Board grades, kraft and white paper, rigid board and corrugated flutes explained, so you choose the right material the first time.",
  finishing:
    "Foil, spot UV, embossing, lamination and other finishes: what each one costs, how it looks and when it is worth it.",
  artwork:
    "Dielines, bleed, colour and file checks so your artwork prints right on the first proof.",
};

export function getBlogTopics(): BlogTopic[] {
  const counts = new Map<string, { name: string; count: number }>();
  for (const post of blogPosts) {
    const slug = blogTopicSlug(post.category);
    const entry = counts.get(slug) ?? { name: post.category, count: 0 };
    entry.count += 1;
    counts.set(slug, entry);
  }
  return [...counts.entries()]
    .map(([slug, { name, count }]) => ({
      slug,
      name,
      count,
      heading: topicHeading(name),
      intro:
        topicIntros[slug] ??
        `Practical ${name.toLowerCase()} guides for custom packaging buyers, written from real orders by the Printy Packaging team.`,
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function getBlogTopic(slug: string) {
  return getBlogTopics().find((topic) => topic.slug === slug);
}

export function getPostsByTopic(slug: string) {
  return blogPosts.filter((post) => blogTopicSlug(post.category) === slug);
}
