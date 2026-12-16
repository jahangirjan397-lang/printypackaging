import type { NextConfig } from "next";
import { categorySlugs, primaryCategoryByProduct } from "./src/data/productCategoryMap";

const nextConfig: NextConfig = {
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24,
  },

  // /admin is the Decap CMS editor (public/admin/index.html)
  async rewrites() {
    return [{ source: "/admin", destination: "/admin/index.html" }];
  },

  async redirects() {
    return [
      {
        source: "/dieline-checker",
        destination: "/dieline-generator",
        permanent: true,
      },
      {
        source: "/shop",
        destination: "/products",
        permanent: true,
      },
      // old or mistyped URLs Google found (Search Console 404 report, 2026-10-18)
      { source: "/box", destination: "/products", permanent: true },
      { source: "/box-sizes/:slug", destination: "/box-sizes?size=:slug", permanent: true },
      { source: "/sheet", destination: "/food-packaging/butter-paper", permanent: true },
      { source: "/categories/corrugated-packaging", destination: "/ecommerce-packaging", permanent: true },
      {
        source: "/shop/:path*",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/product/:path*",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/product-category/:path*",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/testimonials",
        destination: "/why-printy-packaging",
        permanent: true,
      },
      {
        source: "/testimonials/:path*",
        destination: "/why-printy-packaging",
        permanent: true,
      },
      {
        source: "/cart",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/checkout",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/my-account",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/packaging/:slug",
        destination: "/products/:slug", // then moved on by the rules below
        permanent: true,
      },
      {
        source: "/custom-packaging/:market",
        destination: "/markets/:market",
        permanent: true,
      },
      // SEO URL structure (owner 2026-12-13): /categories/<c> -> /<c>, /products/<p> -> /<c>/<p>
      ...categorySlugs.map((slug) => ({
        source: `/categories/${slug}`,
        destination: `/${slug}`,
        permanent: true,
      })),
      ...Object.entries(primaryCategoryByProduct).map(([product, category]) => ({
        source: `/products/${product}`,
        destination: `/${category}/${product}`,
        permanent: true,
      })),
      { source: "/blog/topic", destination: "/blog", permanent: true },
      // anything else under the old folders goes to the list pages, never a 404
      { source: "/categories/:path+", destination: "/categories", permanent: true },
      { source: "/products/:path+", destination: "/products", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), accelerometer=(), gyroscope=(), magnetometer=()",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;