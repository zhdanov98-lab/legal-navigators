/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/legal-navigators",
  assetPrefix: "/legal-navigators",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
