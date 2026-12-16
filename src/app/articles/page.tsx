import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'メディア掲載実績',
  description: '株式会社Locoおよび代表のメディア掲載実績をご紹介します。',
  openGraph: {
    title: 'メディア掲載実績 | 株式会社Loco',
    description: '株式会社Locoおよび代表のメディア掲載実績をご紹介します。',
  },
};

export default function MediaPage() {
  const mediaAppearances = [
    {
      id: 1,
      platform: 'FOOTBALL ZONE',
      title: 'イングランドで選手と対話「君のこと見てたよ」　初の欧州観戦で衝撃サプライズの連続【インタビュー】(Yahoo掲載)',
      url: 'https://www.football-zone.net/archives/583520',
      description: 'サッカー専門メディア「FOOTBALL ZONE」による特集記事。',
      imageUrl: '/media-football-zone.png',
    },
    {
      id: 2,
      platform: 'TheWorld',
      title: 'こんなの泣くしかない……　N・フォレストが現地初観戦の日本人サポーターを異例の大歓迎、クラブソング大合唱のなかピッチサイドに招待(Yahoo掲載)',
      url: 'https://www.theworldmagazine.jp/20241206/01world/england/429186',
      description: 'サッカー専門誌「TheWorld」によるインタビュー記事。',
      imageUrl: '/media-the-world.png',
    },
    {
      id: 3,
      platform: 'FOREST TV (YouTube)',
      title: 'EMOTIONAL City Ground Reaction 🥹  Taku NottinghamForest',
      url: 'https://www.youtube.com/watch?v=kT7Fwq9ujDo',
      description: 'ノッティンガム・フォレスト公式チャンネル',
      imageUrl: '/media-forest-tv-v2.jpg',
    },
  ];

  return (
    <div className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <p className="text-vermilion-dark font-bold tracking-[0.2em] text-sm mb-3 uppercase">Media</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-navy tracking-tight">メディア掲載実績</h1>
          <div className="mt-6 h-px w-24 bg-navy/20" />
          <p className="mt-8 text-gray-700 leading-relaxed max-w-3xl">
            個人の活動含め、様々な媒体でご紹介いただきました。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mediaAppearances.map((item) => (
            <a href={item.url} key={item.id} target="_blank" rel="noopener noreferrer" className="flex flex-col bg-white border border-navy/15 overflow-hidden hover:border-navy/40 transition-colors duration-300">
              <div className="relative h-48 w-full border-b border-navy/15">
                <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-sm text-vermilion-dark font-bold mb-2">{item.platform}</p>
                <h2 className="text-lg font-bold text-navy mb-3 leading-snug flex-grow">{item.title}</h2>
                <p className="text-gray-700 text-sm mt-2">{item.description}</p>
                <div className="mt-4 pt-4 border-t border-gray-200 text-right">
                  <p className="text-sm font-bold text-navy">記事・動画を見る &rarr;</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
