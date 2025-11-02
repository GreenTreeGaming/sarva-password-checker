/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    // 🚫 Ignore TypeScript errors during build
    ignoreBuildErrors: true,
  },
};

export default nextConfig;