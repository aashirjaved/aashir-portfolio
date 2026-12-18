/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  experimental: { inlineCss: true },
  // Unity WebGL build in public/play ships pre-compressed Brotli files with hashed names.
  async headers() {
    const br = (type) => [
      { key: "Content-Encoding", value: "br" },
      { key: "Content-Type", value: type },
      { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
    ];
    return [
      { source: "/play/Build/:file*.wasm.br", headers: br("application/wasm") },
      { source: "/play/Build/:file*.js.br", headers: br("application/javascript") },
      { source: "/play/Build/:file*.data.br", headers: br("application/octet-stream") },
      { source: "/play/Build/:file*.loader.js", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/play", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] },
    ];
  },
  async rewrites() {
    return [{ source: "/play", destination: "/play/index.html" }];
  },
  async redirects() {
    return [
      { source: "/resume", destination: "/cv", permanent: true },
      { source: "/projects", destination: "/#work", permanent: true },
      { source: "/experience", destination: "/#about", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/writing/:path*", destination: "/", permanent: true },
      { source: "/pensieve/:path*", destination: "/", permanent: true },
      { source: "/archive", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
