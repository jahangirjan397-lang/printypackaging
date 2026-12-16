import { blogPosts } from "@/data/blogs";

// /blog/feed.xml: RSS feed of the blog. Feed readers, Bing and AI tools pick up
// new guides from here; linked from /blog with <link rel="alternate">.
export const dynamic = "force-static";

const siteUrl = "https://printypackaging.com";

function xml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function rssDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, (month || 1) - 1, day || 1, 9)).toUTCString();
}

export function GET() {
  const items = blogPosts
    .map((post) => {
      const url = `${siteUrl}/blog/${post.slug}`;
      return `    <item>
      <title>${xml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rssDate(post.publishedAt)}</pubDate>
      <category>${xml(post.category)}</category>
      <description>${xml(post.excerpt)}</description>
      <enclosure url="${siteUrl}${xml(post.coverImage)}" type="image/webp" length="0" />
    </item>`;
    })
    .join("\n");

  const latest = blogPosts[0]?.updatedAt || blogPosts[0]?.publishedAt;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Printy Packaging Blog</title>
    <link>${siteUrl}/blog</link>
    <atom:link href="${siteUrl}/blog/feed.xml" rel="self" type="application/rss+xml" />
    <description>Practical guides for custom box buyers: prices, sizes, materials, finishing, artwork and dielines.</description>
    <language>en-us</language>
${latest ? `    <lastBuildDate>${rssDate(latest)}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
