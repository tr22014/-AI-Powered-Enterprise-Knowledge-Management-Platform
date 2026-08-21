/** @type {import('next').NextConfig} */
const backendTarget = process.env.BACKEND_URL || process.env.BACKEND_INTERNAL_URL || 'http://127.0.0.1:8000';



const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  async rewrites() {
    return [
      {
        source: '/api/backend/:path*',
        destination: `${backendTarget}/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;

