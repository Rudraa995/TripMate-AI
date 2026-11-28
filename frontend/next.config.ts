import type { NextConfig } from "next";

const backendUrl = process.env.BACKEND_URL || "http://127.0.0.1:8000";

const nextConfig: NextConfig = {
  experimental: {
    proxyTimeout: 300000,
  },
  async rewrites() {
    return [
      { source: "/api/travel", destination: `${backendUrl}/api/travel` },
      { source: "/api/travel/:path*", destination: `${backendUrl}/api/travel/:path*` },
      { source: "/health", destination: `${backendUrl}/health` },
    ];
  },
};

export default nextConfig;