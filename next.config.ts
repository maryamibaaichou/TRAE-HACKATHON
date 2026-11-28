import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep independently running integration builds from replacing each other's assets.
  distDir: process.env.TIMEBRIDGE_DIST_DIR || ".next",
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  webpack(config) {
    // The existing Tailwind loader also implements the webpack loader API.
    // Compile utilities before Next's CSS pipeline when --webpack is selected.
    config.module.rules.push({
      test: /globals\.css$/,
      enforce: "pre",
      use: [{ loader: "@tailwindcss/turbopack", options: { base: process.cwd() } }],
    });
    return config;
  },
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
