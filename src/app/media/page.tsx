import React from 'react';
import Image from 'next/image';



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
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-4 text-gray-800">メディア掲載実績</h1>
        <p className="text-center text-gray-600 mb-12">個人の活動含め様々な媒体でご紹介いただきました。</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mediaAppearances.map((item) => (
            <a href={item.url} key={item.id} target="_blank" rel="noopener noreferrer" className="flex flex-col bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-48 w-full">
                <Image src={item.imageUrl} alt={item.title} layout="fill" objectFit="cover" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-sm text-blue-600 font-semibold mb-2">{item.platform}</p>
                <h2 className="text-xl font-bold text-gray-800 mb-3 leading-tight flex-grow">{item.title}</h2>
                <p className="text-gray-700 text-sm mt-2">{item.description}</p>
                <div className="mt-4 pt-4 border-t border-gray-200 text-right">
                  <p className="text-sm text-blue-600 hover:underline">記事・動画を見る &rarr;</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
