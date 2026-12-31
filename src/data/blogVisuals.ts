import { blogPosts, formatBlogDate, latestDate, type BlogPost } from "./blogs";

// Each post's cover image is set in /admin (the "Cover image" field)
export const blogVisuals: Record<string, { src: string; alt: string }> =
  Object.fromEntries(
    blogPosts.map((post) => [
      post.slug,
      { src: post.coverImage, alt: post.coverAlt || post.title },
    ]),
  );

export function getBlogVisual(slug: string) {
  const visual = blogVisuals[slug];
  if (!visual?.src) {
    throw new Error(`Missing cover image for blog post "${slug}"`);
  }
  return visual;
}

// Card data for the blog lists (/blog and /blog/topic/<slug>)
export function toBlogCards(posts: BlogPost[]) {
  return posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    readTime: post.readTime,
    date: formatBlogDate(latestDate(post)),
    image: getBlogVisual(post.slug),
  }));
}
