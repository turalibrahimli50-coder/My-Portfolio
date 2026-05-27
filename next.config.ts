import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "nichol-vuejs.vercel.app",
      },
    ],
  },
};

export default nextConfig;