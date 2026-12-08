import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/docs/Tito-Agudelo-Resume-2025.pdf",
        destination: "/docs/Tito-Agudelo-Resume.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
