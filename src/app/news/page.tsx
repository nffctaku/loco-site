import React from 'react';
import Link from 'next/link';
import { newsItems } from '../../data/news';

interface NewsItem {
  id: number;
  date: string;
  title: string;
}

export default function NewsPage() {

  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">お知らせ</h1>
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
          <ul className="divide-y divide-gray-200">
            {newsItems.map((item: NewsItem) => (
              <li key={item.id}>
                <Link href={`/news/${item.id}`} className="block hover:bg-gray-100 transition duration-150 ease-in-out">
                  <div className="px-6 py-5">
                    <p className="text-sm text-gray-600 mb-1">{item.date}</p>
                    <p className="font-semibold text-gray-800">{item.title}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
