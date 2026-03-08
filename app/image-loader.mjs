/**
 * 自定义 Image loader：为 /_next/image 加上 ASSET_PREFIX，与 assetPrefix 行为一致，
 * 因为 Next 默认 loader 不会对 Image 优化 API 应用 assetPrefix。
 */
const prefix = typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_ASSET_PREFIX
  ? process.env.NEXT_PUBLIC_ASSET_PREFIX
  : '';

export default function cloudinaryLoader({ src, width, quality }) {
  const params = ['url=' + encodeURIComponent(src), 'w=' + width];
  if (quality != null) params.push('q=' + quality);
  return `${prefix}/_next/image?${params.join('&')}`;
}
