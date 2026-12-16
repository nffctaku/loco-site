import React from 'react';
import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'お問い合わせ',
  description: '株式会社Locoへのお問い合わせ。パートナー・スポンサーに関するご相談、プレス、採用に関するお問い合わせはこちらからお願いいたします。',
  openGraph: {
    title: 'お問い合わせ | 株式会社Loco',
    description: '株式会社Locoへのお問い合わせ。パートナー・スポンサーに関するご相談、プレス、採用に関するお問い合わせはこちらからお願いいたします。',
  },
};

export default function ContactPage() {
  return (
    <div className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <p className="text-vermilion-dark font-bold tracking-[0.2em] text-sm mb-3 uppercase">Contact</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-navy tracking-tight">お問い合わせ</h1>
          <div className="mt-6 h-px w-24 bg-navy/20" />
          <p className="mt-8 text-gray-700 leading-relaxed max-w-3xl">
            パートナー・スポンサーに関するご相談、プレスに関するお問い合わせ、
            採用に関するご連絡、その他のお問い合わせは、以下のフォームよりお願いいたします。
          </p>
        </div>

        <div className="max-w-2xl border border-navy/15 p-6 md:p-10">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
