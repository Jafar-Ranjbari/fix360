 /** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  experimental: {
    appDir: true,optimizeCss: true, // inline کردن critical CSS
  },
}

module.exports = nextConfig
