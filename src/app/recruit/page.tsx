import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '採用情報',
  description: '株式会社Locoの採用情報。「サッカーの熱狂と記録を事業にする」ことに共感し、共に新しい価値を創造していく仲間を募集しています。',
  openGraph: {
    title: '採用情報 | 株式会社Loco',
    description: '株式会社Locoの採用情報。「サッカーの熱狂と記録を事業にする」ことに共感し、共に新しい価値を創造していく仲間を募集しています。',
  },
};

export default function RecruitPage() {
  return (
    <div className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <p className="text-vermilion-dark font-bold tracking-[0.2em] text-sm mb-3 uppercase">Recruit</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-navy tracking-tight">採用情報</h1>
          <div className="mt-6 h-px w-24 bg-navy/20" />
          <p className="mt-8 text-gray-700 leading-relaxed max-w-3xl">
            「サッカーの熱狂と記録を事業にする」ことに共感し、
            共に新しい価値を創造していく仲間を募集しています。
          </p>
        </div>

        <div className="max-w-4xl">
          <h2 className="text-2xl font-extrabold text-navy mb-8">募集中の職種</h2>
          <div className="border border-navy/15 p-8">
            <h3 className="text-xl font-extrabold text-navy">動画、記事編集スタッフ</h3>
            <p className="text-gray-700 mt-4 leading-relaxed">
              現在、動画および記事コンテンツの編集をご担当いただけるスタッフ(業務委託)を募集しております。
              ご興味のある方は、お問い合わせフォームより「採用に関するお問い合わせ」をお選びのうえ、ご連絡ください。
              (正社員/アルバイトの募集は現在しておりません。)
            </p>
            <div className="mt-6">
              <Link href="/contact" className="inline-block bg-navy text-white font-bold py-2.5 px-8 hover:bg-vermilion transition-colors duration-200">
                お問い合わせ
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <p className="text-gray-600">
            ご応募を心よりお待ちしております。
          </p>
        </div>

      </div>
    </div>
  );
}
