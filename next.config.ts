import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // Only add entries here if your OLD portfolio at haris-dev.vercel.app
      // had separate URLs (like /about, /work, /contact) that would 404 on the new site.
      // Example:
      // { source: "/about", destination: "/#about", permanent: true },
      // { source: "/work", destination: "/#projects", permanent: true },
    ];
  },
};

export default nextConfig;
