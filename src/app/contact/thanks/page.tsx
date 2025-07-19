import React from 'react';
import Link from 'next/link';

export default function ThanksPage() {
  return (
    <div className="bg-gray-50 py-20">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-2xl mx-auto bg-white p-12 rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">お問い合わせありがとうございます</h1>
          <p className="text-gray-600 mb-8">
            内容を確認の上、担当者より3営業日以内にご返信いたします。
            <br />
            今しばらくお待ちくださいませ。
          </p>
          <Link href="/" className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition duration-300">
            トップページへ戻る
          </Link>
        </div>
      </div>
    </div>
  );
}
