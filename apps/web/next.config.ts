import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'standalone',
  transpilePackages: ['@can-nguoi/shared'],
  // Phông chữ cho ảnh xem trước (có dấu tiếng Việt) phải được đóng gói vào bản standalone.
  outputFileTracingIncludes: { '/viec/[slug]/opengraph-image': ['./src/assets/**'] },
};

export default config;
