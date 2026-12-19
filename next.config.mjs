/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/services", destination: "/", permanent: false }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
