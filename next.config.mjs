/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['avatars.githubusercontent.com'],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'saraswatienterprises.net.in',
          },
        ],
        destination: 'https://www.saraswatienterprises.net.in/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
