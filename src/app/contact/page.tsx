"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch('https://formspree.io/f/xldldyld', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        router.push('/contact/thanks');
      } else {
        throw new Error('フォームの送信に失敗しました。');
      }
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('不明なエラーが発生しました。');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-4 text-gray-800">お問い合わせ</h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          サービスに関するご質問、業務提携のご相談、プレス関連、その他のお問い合わせは、以下のフォームよりお気軽にご連絡ください。
        </p>

        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="name" className="block text-gray-800 font-bold mb-2">お名前</label>
              <input type="text" id="name" name="name" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>

            <div className="mb-6">
              <label htmlFor="email" className="block text-gray-800 font-bold mb-2">メールアドレス</label>
              <input type="email" id="email" name="email" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>

            <div className="mb-6">
              <label htmlFor="inquiry_type" className="block text-gray-800 font-bold mb-2">お問い合わせ種別</label>
              <select id="inquiry_type" name="inquiry_type" className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>サービスについて</option>
                <option>協業・パートナーシップについて</option>
                <option>プレス・メディア関連</option>
                <option>採用について</option>
                <option>その他</option>
              </select>
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-gray-800 font-bold mb-2">お問い合わせ内容</label>
              <textarea id="message" name="message" rows={6} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required></textarea>
            </div>

            {error && <p className="text-red-500 text-center mb-4">{error}</p>}

            <div className="text-center">
              <button type="submit" className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition duration-300 disabled:bg-gray-400" disabled={submitting}>
                {submitting ? '送信中...' : '送信する'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
