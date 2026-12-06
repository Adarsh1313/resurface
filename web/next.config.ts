import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The landing imports ../design/tokens.css (the project's design system
  // lives at the repo root), so Turbopack's root is the repo, not web/.
  turbopack: {
    root: path.join(__dirname, ".."),
  },
};

export default nextConfig;
