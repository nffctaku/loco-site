import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'メディア掲載・出演実績',
  description: '株式会社Locoおよび代表のメディア掲載・出演実績をご紹介します。',
  openGraph: {
    title: 'メディア掲載・出演実績 | 株式会社Loco',
    description: '株式会社Locoおよび代表のメディア掲載・出演実績をご紹介します。',
  },
};

export default function MediaPage() {
  const mediaAppearances = [
    {
      id: 1,
      date: '2026年3月13日',
      platform: 'コマラジ（狛江市ラジオ）',
      title: 'ノッティンガム・フォレストのサプライズと会社PR、Football特集',
      description: 'コマラジのFootball特集に出演。',
    },
    {
      id: 2,
      date: '2025年12月',
      platform: 'Premier League (YouTube)',
      title: 'Pubs Filled At 2am... The Hardcore Dedication Of Fans In Japan',
      url: 'https://youtu.be/XXsvrPWHaLU',
      description: 'プレミアリーグ公式YouTubeによるインタビュー。52万回視聴（2026年12月時点）',
      imageUrl: 'https://i.ytimg.com/vi/XXsvrPWHaLU/hqdefault.jpg',
    },
    {
      id: 3,
      date: '2024年12月',
      platform: 'FOOTBALL ZONE',
      title: 'イングランドで選手と対話「君のこと見てたよ」　初の欧州観戦で衝撃サプライズの連続【インタビュー】(Yahoo掲載)',
      url: 'https://www.football-zone.net/archives/583520',
      description: 'サッカー専門メディア「FOOTBALL ZONE」による特集記事。',
      imageUrl: '/media-football-zone.png',
    },
    {
      id: 4,
      date: '2024年12月',
      platform: 'TheWorld',
      title: 'こんなの泣くしかない……　N・フォレストが現地初観戦の日本人サポーターを異例の大歓迎、クラブソング大合唱のなかピッチサイドに招待(Yahoo掲載)',
      url: 'https://www.theworldmagazine.jp/20241206/01world/england/429186',
      description: 'サッカー専門誌「TheWorld」による記事。',
      imageUrl: '/media-the-world.png',
    },
    {
      id: 5,
      date: '2024年12月',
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
          <h1 className="text-3xl md:text-5xl font-extrabold text-navy tracking-tight">メディア掲載・出演実績</h1>
          <div className="mt-6 h-px w-24 bg-navy/20" />
          <p className="mt-8 text-gray-700 leading-relaxed max-w-3xl">
            個人の活動含め、様々な媒体でご紹介いただきました。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mediaAppearances.map((item) => {
            const content = (
              <>
                <div className="relative h-48 w-full border-b border-navy/15">
                  {item.imageUrl ? (
                    <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
                  ) : (
                    <div className="h-full w-full bg-navy flex items-center justify-center px-6">
                      <p className="text-white/90 font-bold text-lg text-center tracking-wide">{item.platform}</p>
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-sm text-vermilion-dark font-bold mb-2">{item.date}　{item.platform}</p>
                  <h2 className="text-lg font-bold text-navy mb-3 leading-snug flex-grow">{item.title}</h2>
                  <p className="text-gray-700 text-sm mt-2">{item.description}</p>
                  {item.url && (
                    <div className="mt-4 pt-4 border-t border-gray-200 text-right">
                      <p className="text-sm font-bold text-navy">記事・動画を見る &rarr;</p>
                    </div>
                  )}
                </div>
              </>
            );
            const className = "flex flex-col bg-white border border-navy/15 overflow-hidden hover:border-navy/40 transition-colors duration-300";
            return item.url ? (
              <a href={item.url} key={item.id} target="_blank" rel="noopener noreferrer" className={className}>
                {content}
              </a>
            ) : (
              <div key={item.id} className={className}>
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
