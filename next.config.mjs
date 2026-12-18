import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: deploys to Vercel or any static host. Remove `output` to use server features (e.g. a contact API route).
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
  // ARTIFACT=1 builds with relative asset paths (for preview hosting in a sub-path). Not needed on Vercel.
  ...(process.env.ARTIFACT ? { assetPrefix: '.' } : {}),
  webpack: (config) => { config.resolve.alias['@'] = root; return config; },
};
export default nextConfig;
