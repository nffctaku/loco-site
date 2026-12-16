"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ContactForm() {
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

  const inputClass = "w-full p-3 border border-navy/20 bg-white focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy";
  const labelClass = "block text-navy font-bold mb-2";

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-6">
        <label htmlFor="inquiry_type" className={labelClass}>
          お問い合わせ種別 <span className="text-vermilion-dark">*</span>
        </label>
        <select id="inquiry_type" name="inquiry_type" className={inputClass} required>
          <option>パートナー・スポンサーに関するお問い合わせ</option>
          <option>プレスに関するお問い合わせ</option>
          <option>採用に関するお問い合わせ</option>
          <option>その他</option>
        </select>
      </div>

      <div className="mb-6">
        <label htmlFor="name" className={labelClass}>
          お名前 <span className="text-vermilion-dark">*</span>
        </label>
        <input type="text" id="name" name="name" className={inputClass} required />
      </div>

      <div className="mb-6">
        <label htmlFor="company" className={labelClass}>
          会社名・団体名
        </label>
        <input type="text" id="company" name="company" className={inputClass} />
      </div>

      <div className="mb-6">
        <label htmlFor="email" className={labelClass}>
          メールアドレス <span className="text-vermilion-dark">*</span>
        </label>
        <input type="email" id="email" name="email" className={inputClass} required />
      </div>

      <div className="mb-6">
        <label htmlFor="message" className={labelClass}>
          お問い合わせ内容 <span className="text-vermilion-dark">*</span>
        </label>
        <textarea id="message" name="message" rows={6} className={inputClass} required></textarea>
      </div>

      <p className="text-sm text-gray-600 mb-8 leading-relaxed">
        送信いただいた個人情報は、お問い合わせへの対応のためにのみ利用いたします。
        詳しくは<Link href="/privacy" className="text-vermilion-dark font-bold hover:underline">プライバシーポリシー</Link>をご確認ください。
      </p>

      {error && <p className="text-vermilion-dark text-center mb-4 font-bold">{error}</p>}

      <div className="text-center">
        <button type="submit" className="bg-navy text-white font-bold py-3 px-12 hover:bg-vermilion transition-colors duration-200 disabled:bg-gray-400" disabled={submitting}>
          {submitting ? '送信中...' : '送信する'}
        </button>
      </div>
    </form>
  );
}
