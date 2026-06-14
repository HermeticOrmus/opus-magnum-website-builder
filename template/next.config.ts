import type { NextConfig } from 'next'
import path from 'path'

const nextConfig: NextConfig = {
  // Pin Turbopack's root to this project directory so it doesn't walk up to
  // a parent lockfile and emit a "multiple lockfiles" warning in monorepo-like
  // workspaces (e.g. when ~/package-lock.json exists alongside ours).
  turbopack: {
    root: path.resolve(__dirname),
  },
}

export default nextConfig
