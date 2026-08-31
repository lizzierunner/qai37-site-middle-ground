/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  output: "export",
  // GitHub Pages serves this repository under /qai37-site-middle-ground.
  basePath: isGithubPages ? "/qai37-site-middle-ground" : "",
  env: { NEXT_PUBLIC_BASE_PATH: isGithubPages ? "/qai37-site-middle-ground" : "" },
  trailingSlash: true,
  // Required for static export when using next/image (safe to keep even with plain <img>).
  images: { unoptimized: true },
};

export default nextConfig;
