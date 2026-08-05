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
  },
};

export default nextConfig;
