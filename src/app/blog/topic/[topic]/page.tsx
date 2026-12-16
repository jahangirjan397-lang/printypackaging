import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogTopic, getBlogTopics, getPostsByTopic } from "@/data/blogs";
import { toBlogCards } from "@/data/blogVisuals";
import BlogGrid from "@/components/BlogGrid";
import BlogPackagingLinks from "@/components/BlogPackagingLinks";
import { metaDescription } from "@/lib/seo";

const siteUrl = "https://printypackaging.com";

type PageProps = { params: Promise<{ topic: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogTopics().map((topic) => ({ topic: topic.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = getBlogTopic(slug);
  if (!topic) return { robots: { index: false, follow: false } };

  const url = `${siteUrl}/blog/topic/${topic.slug}`;
  const title = `${topic.heading} for Custom Packaging`;
  const description = metaDescription(topic.intro, 155, "Free guides from Printy Packaging.");
  const cover = getPostsByTopic(topic.slug)[0];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Printy Packaging`,
      description,
      url,
      siteName: "Printy Packaging",
      type: "website",
      images: cover ? [{ url: `${siteUrl}${cover.coverImage}`, alt: cover.coverAlt }] : undefined,
    },
    // a topic with a single post is thin; keep it out of the index but follow its link
    robots: { index: topic.count > 1, follow: true },
  };
}

export default async function BlogTopicPage({ params }: PageProps) {
  const { topic: slug } = await params;
  const topic = getBlogTopic(slug);
  if (!topic) notFound();

  const posts = getPostsByTopic(topic.slug);
  const url = `${siteUrl}/blog/topic/${topic.slug}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: topic.heading,
      description: topic.intro,
      url,
      isPartOf: { "@id": `${siteUrl}/blog#blog` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: posts.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${siteUrl}/blog/${post.slug}`,
          name: post.title,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
        { "@type": "ListItem", position: 3, name: topic.name, item: url },
      ],
    },
  ];

  return (
    <main className="bg-[#07111F] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative overflow-hidden border-b border-cyan-400/10 bg-gradient-to-br from-[#07111F] via-[#09243A] to-[#061525]">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 py-14 sm:py-16 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-300">
            <Link href="/" className="hover:text-[#00C2E8]">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#00C2E8]">Blog</Link>
            <span>/</span>
            <span className="text-[#FF6A00]">{topic.name}</span>
          </nav>
          <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">
            {topic.heading}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{topic.intro}</p>
        </div>
      </section>

      <section className="bg-slate-50 text-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
          <BlogGrid posts={toBlogCards(posts)} topics={getBlogTopics()} activeTopic={topic.slug} />
        </div>
      </section>

      <BlogPackagingLinks />
    </main>
  );
}
