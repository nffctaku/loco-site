import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'お問い合わせありがとうございます',
  robots: { index: false },
};

export default function ThanksPage() {
  return (
    <div className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-2xl mx-auto border border-navy/15 p-10 md:p-14">
          <p className="text-vermilion-dark font-bold tracking-[0.2em] text-sm mb-4 uppercase">Thank You</p>
          <h1 className="text-2xl md:text-3xl font-extrabold text-navy mb-6">お問い合わせありがとうございます</h1>
          <p className="text-gray-600 mb-10 leading-relaxed">
            内容を確認の上、担当者より3営業日以内にご返信いたします。
            <br />
            今しばらくお待ちくださいませ。
          </p>
          <Link href="/" className="inline-block bg-navy text-white font-bold py-3 px-10 hover:bg-vermilion transition-colors duration-200">
            トップページへ戻る
          </Link>
        </div>
      </div>
    </div>
  );
}
