import type { NextConfig } from 'next';
import createMDX from '@next/mdx';

const nextConfig: NextConfig = {
  // GitHub Pages に置くので、サーバーなしで動く静的なファイルとして書き出す
  output: 'export',
  trailingSlash: true,
  // 静的に書き出すので、画像の自動変換は使わない
  images: { unoptimized: true },
  pageExtensions: ['mdx', 'ts', 'tsx'],
  // Note: Using the Rust compiler means we cannot use
  // rehype or remark plugins. If you need them, remove
  // the `experimental.mdxRs` flag.
  experimental: {
    mdxRs: { mdxType: 'gfm' }
  }
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
