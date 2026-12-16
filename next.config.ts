import type { NextConfig } from "next";

const PANEL_URL = (process.env.NEXT_PUBLIC_PANEL_URL || "https://brazilian-panel.vercel.app").replace(/\/$/, "");

const nextConfig: NextConfig = {
  transpilePackages: ["react-globe.gl", "globe.gl", "three-globe", "three"],
  async redirects() {
    return [
      { source: "/our-story", destination: "/about", permanent: false },
      { source: "/journal", destination: "/articles", permanent: false },
      { source: "/journal/:slug", destination: "/articles/:slug", permanent: false },
      { source: "/admin", destination: `${PANEL_URL}/admin`, permanent: false },
      { source: "/admin/:path*", destination: `${PANEL_URL}/admin/:path*`, permanent: false },
    ];
  },
  async rewrites() {
    const media = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL || "http://localhost:8000").replace(/\/$/, "");
    return {
      fallback: [{ source: "/media/:path*", destination: `${media}/media/:path*` }],
    };
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "http", hostname: "localhost", port: "8000", pathname: "/**" },
      { protocol: "http", hostname: "127.0.0.1", port: "8000", pathname: "/**" },
      { protocol: "https", hostname: "braziliancoffeehouse.com", pathname: "/**" },
      { protocol: "https", hostname: "www.braziliancoffeehouse.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
