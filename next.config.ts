import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] || "garazhka-f1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || (isGithubPages ? `/${repositoryName}` : "");

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        basePath,
        assetPrefix: `${basePath}/`,
        trailingSlash: true,
      }
    : {}),
  images: {
    unoptimized: isGithubPages,
  },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
