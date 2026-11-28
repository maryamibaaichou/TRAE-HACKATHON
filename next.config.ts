import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep independently running integration builds from replacing each other's assets.
  distDir: process.env.TIMEBRIDGE_DIST_DIR || ".next",
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
