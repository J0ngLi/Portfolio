/** @type {import('next').NextConfig} */
/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS config for Next.js static export */
const path = require("path");

const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  outputFileTracingRoot: path.join(__dirname),
};

module.exports = nextConfig;