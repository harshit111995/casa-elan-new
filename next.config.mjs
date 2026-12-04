/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a plain site to /out that any host can serve.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  // Optional relative build: NEXT_PUBLIC_BASE=. npm run build
  ...(process.env.NEXT_PUBLIC_BASE === '.' ? { assetPrefix: '.' } : {}),
};
export default nextConfig;
