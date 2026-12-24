import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Client preview page: its encrypted screens are read from disk at request time
  outputFileTracingIncludes: {
    "/preview": ["./src/preview-pack/*.enc"],
    "/preview/img/\\[name\\]": ["./src/preview-pack/*.enc"],
  },
  // Studio lab playground: static page in public/lab/play, reached at /lab/play?p=<piece>
  async rewrites() {
    return [{ source: "/lab/play", destination: "/lab/play/index.html" }];
  },
  // Lab pieces run in sandboxed frames (origin null), so their ES module imports from /vendor need CORS
  async headers() {
    return [{ source: "/vendor/:path*", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
