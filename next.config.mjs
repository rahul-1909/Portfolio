// The site is now one page, so old links point to the matching part of it.
const nextConfig = {
  async rewrites() {
    return [{ source: '/favicon.ico', destination: '/icon.svg' }];
  },
  async redirects() {
    return [
      { source: '/about', destination: '/#about', permanent: false },
      { source: '/section/:id', destination: '/#:id', permanent: false },
      { source: '/project/:id', destination: '/#:id', permanent: false },
    ];
  },
};

export default nextConfig;
