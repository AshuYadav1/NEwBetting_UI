import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // 🔥 Required for static export (Cloudflare)
};

export default nextConfig;
