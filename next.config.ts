import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // GitHub Pages는 정적 파일만 제공하므로 빌드 결과를 HTML로 내보낸다.
  output: 'export',
  trailingSlash: true,
};

export default nextConfig;
