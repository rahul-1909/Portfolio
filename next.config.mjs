import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // The site is now one page, so old links point to the matching part of it.
  async redirects() {
    return [
      { source: '/about', destination: '/', permanent: false },
      { source: '/section/:id', destination: '/#:id', permanent: false },
      { source: '/project/:id', destination: '/#:id', permanent: false },
    ];
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname),
    };
    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.prismic.io',
      },
      {
        protocol: 'https',
        hostname: 'assets.gabrielbeaugonin.com',
      },
      {
        protocol: 'https',
        hostname: 'www.gabrielbeaugonin.com',
      }
    ],
  },
};

export default nextConfig;
