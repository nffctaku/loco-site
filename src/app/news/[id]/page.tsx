import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { newsItems } from '@/data/news';

interface Props {
  params: { id: string };
}

export function generateStaticParams() {
  return newsItems.map(item => ({ id: item.id.toString() }));
}

export function generateMetadata({ params }: Props): Metadata {
  const newsItem = newsItems.find(item => item.id.toString() === params.id);

  if (!newsItem) {
    return { title: 'お知らせ' };
  }

  return {
    title: newsItem.title,
    description: newsItem.content.slice(0, 120),
    openGraph: {
      title: `${newsItem.title} | 株式会社Loco`,
      description: newsItem.content.slice(0, 120),
      type: 'article',
    },
  };
}

const NewsDetailPage = ({ params }: Props) => {
  const newsItem = newsItems.find(item => item.id.toString() === params.id);

  if (!newsItem) {
    notFound();
  }

  return (
    <div className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <article>
          <p className="text-sm text-gray-500 mb-4">{newsItem.date}</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-navy leading-tight mb-8">{newsItem.title}</h1>
          <div className="border-t border-navy/15 pt-8">
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{newsItem.content}</p>
          </div>
        </article>
        <div className="mt-12 pt-8 border-t border-navy/15">
          <Link href="/news" className="text-vermilion-dark font-bold hover:underline">
            &larr; お知らせ一覧へ戻る
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsDetailPage;
