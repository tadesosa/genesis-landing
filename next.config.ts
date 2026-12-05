import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Links de la versión HTML estática anterior.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/test.html", destination: "/test", permanent: true },
    ];
  },
};

export default nextConfig;
