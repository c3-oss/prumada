import type { NextConfig } from "next"

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

const nextConfig: NextConfig = {
  devIndicators: { buildActivity: false, appIsrStatus: false },
  basePath,
  output: basePath ? "export" : undefined,
}

export default nextConfig
