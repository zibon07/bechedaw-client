/** @type {import('next').NextConfig} */
const nextConfig = {
  // Do not generate AGENTS.md in this repository.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // The development badge would cover the price in the listing page bar on phones.
  devIndicators: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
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
