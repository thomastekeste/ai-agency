import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root so Next stops warning about the parent lockfile.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
