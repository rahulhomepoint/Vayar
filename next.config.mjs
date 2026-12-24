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
  // Put titles and descriptions in <head> for every visitor, not only for known search engines.
  htmlLimitedBots: /.*/,
  // public/index.html is a leftover page of the old site; search engines must not list it.
  redirects: async () => [{ source: "/index.html", destination: "/", permanent: true }],
  images: {
    unoptimized: true,
  },
}

export default nextConfig
