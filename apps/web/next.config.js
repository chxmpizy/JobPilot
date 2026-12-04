/** @type {import('next').NextConfig} */
const nextConfig = {
  // @repo/ui ships TypeScript source, so Next compiles it with the app.
  transpilePackages: ["@repo/ui"],
};

export default nextConfig;
