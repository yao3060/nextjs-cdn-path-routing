/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // 关闭 trailingSlash：Next 的 /_next/image 仅处理无斜杠路径，带斜杠会 404；且会 308 到无前缀地址
  trailingSlash: false,
  // 构建时按区域设置，使 JS/图片请求带前缀，同区域回源（美/欧/亚不跨区）
  assetPrefix: process.env.ASSET_PREFIX || '',
  images: {
    loader: 'custom',
    loaderFile: './image-loader.mjs',
    remotePatterns: [
      { protocol: 'https', hostname: 'picsum.photos', pathname: '/**' },
      { protocol: 'https', hostname: 'placehold.co', pathname: '/**' },
    ],
  },
};

export default nextConfig;
