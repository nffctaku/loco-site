"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';


// Dummy data for media articles
const articles = [
    {
        id: 1,
        category: 'コラム',
        title: 'なぜ現代サッカーではサイドバックが重要なのか？',
        excerpt: '攻守に渡って貢献が求められる現代のサイドバック。その役割の変遷と重要性を、歴史的な名選手を例に挙げて解説します。',
        author: '中村 健太',
        imageUrl: '/media-placeholder-1.jpg',
        content: '現代サッカーにおいて、サイドバックは単なる守備者ではありません。攻撃の起点となり、時にはフィニッシャーとしての役割さえ担います。リヴァプールのトレント・アレクサンダー＝アーノルドやアンディ・ロバートソンのように、彼らのアシスト数がチームの得点源となっている例は枚挙に暇がありません。本記事では、サイドバックというポジションがどのように進化してきたのか、そしてなぜこれほどまでに戦術的に重要視されるようになったのかを深掘りします。'
    },
    {
        id: 2,
        category: 'インタビュー',
        title: '「夢はヨーロッパの頂点」若きサムライ、欧州挑戦への誓い',
        excerpt: '今、最も注目を集める若手日本人選手、山田蒼太に独占インタビュー。海外挑戦への熱い想いと、サポーターへのメッセージを語ってもらいました。',
        author: '鈴木 明日香',
        imageUrl: '/media-placeholder-2.jpg',
        content: 'ベルギーリーグで鮮烈なデビューを飾った山田蒼太選手。彼の強みであるドリブルと得点力は、いかにして磨かれたのか。幼少期から現在に至るまでのキャリアを振り返りつつ、将来の目標であるチャンピオンズリーグ優勝への固い決意を語ってくれました。「日本のファンの応援が一番の力になる」と語る彼の言葉には、感謝の気持ちが溢れていました。'
    },
];

export async function generateStaticParams() {
  return articles.map((article) => ({
    id: article.id.toString(),
  }));
}

const MediaDetailPage = ({ params }: { params: { id: string } }) => {
  const article = articles.find(item => item.id.toString() === params.id);

  if (!article) {
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <h1 className="text-2xl font-bold">記事が見つかりません</h1>
        <Link href="/articles" className="text-blue-600 hover:underline mt-4 inline-block">
          メディア一覧へ戻る
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6 max-w-4xl">
        <article>
          <div className="mb-8">
            <p className="text-blue-600 font-bold">{article.category}</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 my-4">{article.title}</h1>
            <p className="text-gray-600">文: {article.author}</p>
          </div>
          <Image src={article.imageUrl} alt={article.title} width={1200} height={630} className="w-full h-auto rounded-lg shadow-lg mb-8" />
          <div className="prose lg:prose-xl max-w-none text-gray-800 leading-loose">
            <p>{article.content}</p>
          </div>
        </article>
        <div className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/articles" className="text-blue-600 hover:underline">
            &larr; メディア一覧へ戻る
          </Link>
        </div>
      </div>
    </div>
  );
};

// Forcing a change to trigger a new build
export default MediaDetailPage;
