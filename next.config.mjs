/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.shutterstock.com',
        port: '',
        // search: '',
      },
    ],
  },
  // reactCompiler: true,
};

export default nextConfig;