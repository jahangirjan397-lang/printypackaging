import Image from "next/image";
import Link from "next/link";
import BlogMoreGrid from "@/components/BlogMoreGrid";

// cards shown before the "Load more" button (featured post sits above them)
const FIRST_CARDS = 6;

export type BlogCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image: { src: string; alt: string };
};

type TopicLink = { slug: string; name: string; count: number };

// Blog list with topic chips. The chips are real links to /blog/topic/<slug>,
// so search engines can crawl each topic page (buttons would hide them).
export default function BlogGrid({
  posts,
  topics,
  activeTopic,
}: {
  posts: BlogCard[];
  topics: TopicLink[];
  activeTopic?: string;
}) {
  const total = topics.reduce((sum, topic) => sum + topic.count, 0);
  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-black transition ${
      active
        ? "border-[#07111F] bg-[#07111F] text-white"
        : "border-slate-200 bg-white text-slate-700 hover:border-[#FF6A00] hover:text-[#FF6A00]"
    }`;

  return (
    <div>
      {topics.length > 1 && (
        <nav aria-label="Blog topics" className="flex flex-wrap gap-2">
          <Link href="/blog" className={chip(!activeTopic)} aria-current={!activeTopic ? "page" : undefined}>
            All guides ({total})
          </Link>
          {topics.map((topic) => (
            <Link
              key={topic.slug}
              href={`/blog/topic/${topic.slug}`}
              className={chip(activeTopic === topic.slug)}
              aria-current={activeTopic === topic.slug ? "page" : undefined}
            >
              {topic.name} ({topic.count})
            </Link>
          ))}
        </nav>
      )}

      <BlogMoreGrid hiddenCount={Math.max(0, posts.length - FIRST_CARDS)}>
        {posts.map((post, index) => (
          <article
            key={post.slug}
            className={`group/card relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60 transition hover:-translate-y-1 hover:border-[#FF6A00] ${
              index >= FIRST_CARDS ? "group-data-[open=false]:hidden" : ""
            }`}
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#EDE5DC]">
              <Image
                src={post.image.src}
                alt={post.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-center transition duration-500 group-hover/card:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col p-7">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#FF6A00]">
                {post.category}
              </p>

              <h2 className="mt-3 text-xl font-black leading-snug tracking-tight sm:text-2xl">
                {/* the whole card is clickable through this one link */}
                <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                  {post.title}
                </Link>
              </h2>

              <p className="mt-3 line-clamp-3 leading-7 text-slate-600">{post.excerpt}</p>

              <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm font-bold text-slate-500">
                <span>
                  {post.readTime} · {post.date}
                </span>
                <span className="font-black text-[#FF6A00]" aria-hidden="true">
                  Read →
                </span>
              </div>
            </div>
          </article>
        ))}
      </BlogMoreGrid>
    </div>
  );
}
