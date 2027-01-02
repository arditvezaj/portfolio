import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  // Each language has its own root layout, so one 404 page serves them all.
  experimental: { globalNotFound: true },
  // The live apps are static Expo web builds in public/apps. Addresses that
  // are not files belong to an app's own router, so its index page answers.
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: ["task-manager", "pawsition", "car-rental", "quickbite", "emergency-call", "ag-market", "movie-discovery"].map((app) => ({
        source: `/apps/${app}/:path*`,
        destination: `/apps/${app}/index.html`,
      })),
    };
  },
  // The CV had another file name before, so links to it still work.
  async redirects() {
    return [
      {
        source: "/cv/Ardit-Vezaj-CV.pdf",
        destination: "/cv/ArditVezaj_CV.pdf",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/apps/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
