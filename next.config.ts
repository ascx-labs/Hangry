import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import { wgslTurbopackRule } from "@vgpu/wgsl/next";

const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST?.replace(/\/$/, "");

const registrySources = ["./hangry/**/*"];

const nextConfig: NextConfig = {
  crossOrigin: "anonymous",
  experimental: { requestInsights: true },
  // Detail pages read registry source as text, without importing consumer code.
  outputFileTracingIncludes: {
    "/components/*": registrySources,
    "/blocks/*": registrySources,
    "/shader/*": registrySources,
    "/utils/*": registrySources,
  },
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  turbopack: {
    rules: {
      "*.wgsl": wgslTurbopackRule({ minify: true }),
    },
  },
  async redirects() {
    return [
      {
        source: "/components/dithered-logo",
        destination: "/shader/dithered-logo",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return posthogHost ? [{ source: "/ingest/:path*", destination: `${posthogHost}/:path*` }] : [];
  },
};

const withMDX = createMDX({
  // Add markdown plugins here, as desired
});

// Merge MDX config with Next.js config
export default withMDX(nextConfig);
