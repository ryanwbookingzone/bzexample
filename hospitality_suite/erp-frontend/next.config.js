/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'media.malibujacks.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.visitfunland.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.scene75.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.malibujacks.net',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.celebrationstation.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.bransontracks.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.craigscruisers.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.xtremeracing.com',
        pathname: '/**',
      },
    ],
    // Allow any image in development
    unoptimized: process.env.NODE_ENV === 'development',
  },
}

module.exports = nextConfig

