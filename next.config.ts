import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Two root layouts (en, es) need one document for URLs that match neither.
  experimental: { globalNotFound: true },
  async redirects() {
    return [
      {
        source: "/docs/Tito-Agudelo-Resume-2025.pdf",
        destination: "/docs/Tito-Agudelo-Resume.pdf",
        permanent: true,
      },
      {
        source: "/work/fanatics-peak-commerce",
        destination: "/work/fanatics-trading-tower",
        permanent: true,
      },
      {
        source: "/work/taskrabbit-marketplace",
        destination: "/work/taskrabbit-react-native",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
