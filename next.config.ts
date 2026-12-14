import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  /**
   * Great Britain was dropped as a destination on 2026-12-14. Its pages are
   * indexed, so each language points at its own destination index rather than
   * returning 404.
   */
  async redirects() {
    return ["", "/en", "/ru"].map((prefix) => ({
      source: `${prefix}/countries/great-britain`,
      destination: `${prefix}/countries`,
      permanent: true,
    }));
  },
};

export default nextConfig;
