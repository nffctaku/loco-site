/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
    ],
  },
  async redirects() {
    return [
      // ダミーデータだった記事・求人詳細ページは一覧へリダイレクト
      {
        source: '/articles/:id',
        destination: '/articles',
        permanent: false,
      },
      {
        source: '/recruit/:id',
        destination: '/recruit',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
