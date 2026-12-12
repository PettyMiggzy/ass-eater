import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Self-hosted: `next build` emits a minimal server in .next/standalone
  // that runs under plain `node` behind nginx/Caddy on the VPS.
  output: 'standalone',
  poweredByHeader: false,
}

export default nextConfig
