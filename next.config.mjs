/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'c10.patreonusercontent.com',
      },
    ],
    unoptimized: process.env.NODE_ENV === 'development', // Disable optimization in dev if needed
  },
};

export default nextConfig;
