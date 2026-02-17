import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  cacheComponents: true,
  serverComponentsExternalPackages: ['simple-git'],
}

export default nextConfig
