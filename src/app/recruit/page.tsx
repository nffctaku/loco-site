import React from 'react';
import Link from 'next/link';

export default function RecruitPage() {
  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-4 text-gray-800">採用情報</h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          「海外サッカーファンの想いを叶える」というミッションに共感し、
          共に新しい価値を創造していく仲間を募集しています。
        </p>

        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">募集中の職種</h2>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-gray-800">動画、記事編集スタッフ</h3>
            <p className="text-gray-700 mt-4">
              現在、動画および記事コンテンツの編集をご担当いただけるスタッフ(業務委託)を募集しております。
              ご興味のある方は、お問い合わせフォームよりご連絡ください。(正社員/アルバイトの募集は現在しておりません。)
            </p>
            <div className="text-right mt-6">
              <Link href="/contact" className="bg-blue-600 text-white font-bold py-2 px-6 rounded-full hover:bg-blue-700 transition duration-300">
                お問い合わせ
              </Link>
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
            <h2 className="text-2xl font-bold text-gray-800 mb-4"></h2>
            <p className="text-gray-600 mb-8">
                ご応募を心よりお待ちしております。
            </p>
        </div>

      </div>
    </div>
  );
}
