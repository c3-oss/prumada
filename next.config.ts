import type { NextConfig } from "next"
const nextConfig: NextConfig = {
  devIndicators: { buildActivity: false, appIsrStatus: false },
  async redirects() {
    return ["oss", "atlas", "lab", "notes", "colophon", "collections"].map((section) => ({
      source: "/" + section + "/:path*",
      destination: "/",
      permanent: false,
    }))
  },
}
export default nextConfig
