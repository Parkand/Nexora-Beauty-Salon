import type { NextConfig } from 'next';
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  experimental: { cpus: 2 },
  async redirects() {
    return ['/', '/reference-ui', '/reference-ui/index.html'].map(source => ({
      source, destination: '/customer/index.html', permanent: true,
    }));
  },
  async rewrites() {
    return [
      {source:'/panel',destination:'/panel/index.html'},
      {source:'/customer',destination:'/customer/index.html'},
      {source:'/reference-ui/booking',destination:'/reference-ui/booking/index.html'},
    ];
  },
};
export default config;
