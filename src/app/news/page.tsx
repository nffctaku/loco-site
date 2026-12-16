import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { newsItems } from '../../data/news';

export const metadata: Metadata = {
  title: 'お知らせ',
  description: '株式会社Locoからのお知らせ・プレスリリース一覧です。',
  openGraph: {
    title: 'お知らせ | 株式会社Loco',
    description: '株式会社Locoからのお知らせ・プレスリリース一覧です。',
  },
};

interface NewsItem {
  id: number;
  date: string;
  title: string;
}

export default function NewsPage() {
  const sortedNews = [...newsItems].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <p className="text-vermilion-dark font-bold tracking-[0.2em] text-sm mb-3 uppercase">News</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-navy tracking-tight">お知らせ</h1>
          <div className="mt-6 h-px w-24 bg-navy/20" />
          <p className="mt-8 text-gray-700 leading-relaxed max-w-3xl">
            株式会社Locoからのお知らせ・プレスリリースをお届けします。
          </p>
        </div>

        <div className="border-t border-navy/15">
          {sortedNews.length > 0 ? (
            sortedNews.map((item: NewsItem) => (
              <Link key={item.id} href={`/news/${item.id}`} className="block border-b border-navy/15 py-6 group">
                <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-8">
                  <p className="text-sm text-gray-500 shrink-0 md:w-28">{item.date}</p>
                  <h2 className="font-bold text-navy group-hover:text-vermilion-dark transition-colors duration-200">
                    {item.title}
                  </h2>
                </div>
              </Link>
            ))
          ) : (
            <p className="border-b border-navy/15 py-16 text-center text-gray-500">
              現在、お知らせはありません。
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
