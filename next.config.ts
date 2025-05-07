import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: false,
  productionBrowserSourceMaps: false,

  turbopack: {
    resolveAlias: {
      '@swc/helpers': require.resolve('@swc/helpers'),
    },
  },
}

export default nextConfig
