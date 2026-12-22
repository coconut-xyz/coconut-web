import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.shopify.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "shop.coc0nut.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/about", destination: "/company", permanent: false },
      { source: "/pay", destination: "/services/pay", permanent: false },
      { source: "/wireless", destination: "/services/wireless", permanent: false },
      { source: "/music", destination: "/services/music", permanent: false },
      { source: "/tv", destination: "/services/tv", permanent: false },
      { source: "/food", destination: "/services/food", permanent: false },
      { source: "/travel", destination: "/services/travel", permanent: false },
      { source: "/news", destination: "/newsroom", permanent: false },
      { source: "/app", destination: "/services/app", permanent: false },
      { source: "/ai", destination: "/services/ai", permanent: false },
    ];
  },
};

export default nextConfig;
