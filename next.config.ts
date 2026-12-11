import type { NextConfig } from "next";

const pagesBasePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH;
const isPagesBuild = pagesBasePath !== undefined;

const nextConfig: NextConfig = {
  basePath: pagesBasePath ?? "",
  output: isPagesBuild ? "export" : undefined,
  images: {
    unoptimized: isPagesBuild,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
