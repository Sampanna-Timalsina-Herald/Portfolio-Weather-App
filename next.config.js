/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { hostname: '*.newsapi.org' },
      { hostname: 'newsapi.org' },
      { hostname: 'via.placeholder.com' },
    ],
  },
};

module.exports = nextConfig;

