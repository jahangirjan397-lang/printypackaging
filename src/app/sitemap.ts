import type { MetadataRoute } from "next";
import { topSeoRoutes } from "@/data/topSeoRoutes";
import { blogPosts, getBlogTopics } from "@/data/blogs";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { markets } from "@/data/markets";
import { isDraftPolicy } from "@/data/policyStatus";
import { dielines } from "@/data/dielines";
import { getClientStories } from "@/data/clientStories";
import { productPath, categoryPath } from "../data/productCategoryMap";

const siteUrl = "https://printypackaging.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/products`,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${siteUrl}/categories`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/markets`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/portfolio`,
      changeFrequency: "monthly",
      priority: 0.76,
    },
    {
      url: `${siteUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.82,
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteUrl}/nutrition-label-generator`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/design-services`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/why-printy-packaging`,
      changeFrequency: "monthly",
      priority: 0.78,
    },
    {
    url: `${siteUrl}/faq`,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${siteUrl}/resources`,
    changeFrequency: "monthly",
    priority: 0.72,
  },
  {
    url: `${siteUrl}/terms`,
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    url: `${siteUrl}/artwork-policy`,
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    url: `${siteUrl}/payment-policy`,
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    url: `${siteUrl}/shipping-policy`,
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    url: `${siteUrl}/refund-policy`,
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    url: `${siteUrl}/privacy-policy`,
    changeFrequency: "yearly",
    priority: 0.3,
  },
];

  const seoRoutes: MetadataRoute.Sitemap = topSeoRoutes.map((route) => ({
    url: `${siteUrl}${route.href}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}${productPath(product.slug)}`,
    changeFrequency: "weekly",
    priority: 0.86,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${siteUrl}${categoryPath(category.slug)}`,
    changeFrequency: "weekly",
    priority: 0.82,
  }));

  const marketRoutes: MetadataRoute.Sitemap = markets.map((market) => ({
    url: `${siteUrl}/markets/${market.slug}`,
    changeFrequency: "monthly",
    priority: 0.78,
  }));

  const dielineRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/dieline-generator`, changeFrequency: "monthly", priority: 0.84 },
    { url: `${siteUrl}/box-sizes`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/dielines`, changeFrequency: "monthly", priority: 0.8 },
    ...dielines.map((d) => ({
      url: `${siteUrl}/dielines/${d.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.66,
    })),
  ];

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    // Tells Google when a post last changed, so updates get recrawled
    lastModified: post.updatedAt || post.publishedAt,
    changeFrequency: "monthly",
    priority: 0.72,
  }));

  // topic pages with more than one guide (single-post topics are noindex)
  const blogTopicRoutes: MetadataRoute.Sitemap = getBlogTopics()
    .filter((topic) => topic.count > 1)
    .map((topic) => ({
      url: `${siteUrl}/blog/topic/${topic.slug}`,
      changeFrequency: "weekly",
      priority: 0.6,
    }));

    const allRoutes: MetadataRoute.Sitemap = [
    ...staticRoutes,
    ...seoRoutes,
    ...productRoutes,
    ...categoryRoutes,
    ...marketRoutes,
    ...blogRoutes,
    ...blogTopicRoutes,
    // Client stories: only listed once a real story (client said yes) exists
    ...(() => {
      const stories = getClientStories().filter((st) => !st.demo);
      if (!stories.length) return [];
      return [
        { url: `${siteUrl}/client-stories`, changeFrequency: "monthly" as const, priority: 0.8 },
        ...stories.map((st) => ({ url: `${siteUrl}/client-stories/${st.slug}`, lastModified: st.publishedAt, changeFrequency: "yearly" as const, priority: 0.7 })),
      ];
    })(),
    ...dielineRoutes,
  ];

  return allRoutes.filter(
    (route, index) =>
      allRoutes.findIndex((item) => item.url === route.url) === index &&
      // Draft policy pages are not listed until their wording is approved
      !isDraftPolicy(route.url.replace(`${siteUrl}/`, ""))
  );
}

