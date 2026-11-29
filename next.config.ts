import type { NextConfig } from 'next';
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  experimental: { cpus: 2 },
  async rewrites() {
    return [
      {source:'/index.html',destination:'/'},
      {source:'/panel',destination:'/panel/index.html'},
      {source:'/customer',destination:'/customer/index.html'},
      {source:'/reference-ui',destination:'/reference-ui/index.html'},
      {source:'/reference-ui/booking',destination:'/reference-ui/booking/index.html'},
    ];
  },
};
export default config;
