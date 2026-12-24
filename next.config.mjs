/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    // Product photos are uploaded through a server action (10 MB limit, checked there).
    serverActions: { bodySizeLimit: "11mb" },
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
