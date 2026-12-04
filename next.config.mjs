import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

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
            value: 'www.saraswatienterprises.net.in',
          },
        ],
        destination: 'https://saraswatienterprises.net.in/:path*',
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
