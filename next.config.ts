import type { NextConfig } from "next";

const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'plus.unsplash.com'],
  },
  experimental: {
    scrollRestoration: true,
  },
}

module.exports = nextConfig
