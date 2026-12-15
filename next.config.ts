import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static site (Cloudflare Workers static assets). Cache Components / Partial Prefetching are
  // not supported with static export, so they must stay off.
  output: "export",
  reactStrictMode: true,
  // No image server in a static export: ship pre-optimized WebP/AVIF from /public.
  images: { unoptimized: true },
};

export default nextConfig;
