import type { NextConfig } from "next";

// Site 100% estático: o build gera a pasta `out/`, servida pela Vercel sem servidor Node.
// Cabeçalhos de segurança ficam em `vercel.json`; a CSP com hashes é escrita por `scripts/csp.mjs`.
const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: { unoptimized: true },
};

export default nextConfig;
