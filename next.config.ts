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
  // The Task Manager app is a static Expo web build in public/apps. These keep
  // its routes working when the frame is reloaded.
  async rewrites() {
    const index = "/apps/task-manager/index.html";
    return [
      { source: "/apps/task-manager", destination: index },
      { source: "/apps/task-manager/add-task", destination: index },
      { source: "/apps/task-manager/task/:id", destination: index },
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
