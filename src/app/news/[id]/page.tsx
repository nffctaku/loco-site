import React from 'react';
import Link from 'next/link';
import { newsItems } from '@/data/news';

const NewsDetailPage = ({ params }: { params: { id: string } }) => {
  const newsItem = newsItems.find(item => item.id.toString() === params.id);

  if (!newsItem) {
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <h1 className="text-2xl font-bold">お知らせが見つかりません</h1>
        <Link href="/news" className="text-blue-600 hover:underline mt-4 inline-block">
          お知らせ一覧へ戻る
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6 max-w-3xl">
        <article>
          <p className="text-gray-600 mb-2">{newsItem.date}</p>
          <h1 className="text-4xl font-bold text-gray-800 mb-8">{newsItem.title}</h1>
          <div className="prose lg:prose-xl max-w-none text-gray-700 leading-relaxed">
            <p>{newsItem.content}</p>
            {/* Add more paragraphs or rich text content here */}
          </div>
        </article>
        <div className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/news" className="text-blue-600 hover:underline">
            &larr; お知らせ一覧へ戻る
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsDetailPage;
