import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content-Security-Policy without nonces ("Without Nonces" in the Next.js CSP
 * guide).
 *
 * Why not nonces: they force every page to render dynamically (the docs say
 * "all pages must be dynamically rendered"), losing static output and CDN
 * caching for a site with no per-request data.
 *
 * Why not strict `script-src 'self'`: Next.js emits inline scripts for its
 * bootstrap and RSC payload. Tested against `next start` in a browser: with
 * `script-src 'self'` (even with experimental SRI enabled) those scripts are
 * blocked and the page never hydrates. So 'unsafe-inline' is required here.
 * The remaining directives still restrict where anything can load from, and
 * the site has no user-generated or reflected content.
 *
 * - style-src needs 'unsafe-inline': Motion and Tailwind emit inline styles.
 * - img-src allows blob:/data: for the WebGL hero scene.
 * - Dev additionally needs 'unsafe-eval' (React debugging).
 */
const csp = [
  "default-src 'self'",
  isDev
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: csp },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
