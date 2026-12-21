import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the phone to load Next's development scripts through the local network.
  // Override this when the computer's LAN address changes.
  allowedDevOrigins: [process.env.DEV_LAN_HOST || "192.168.0.154"],
  async headers() {
    return [
      {
        // Require mobile browsers to revalidate HTML documents on navigation
        source: "/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
