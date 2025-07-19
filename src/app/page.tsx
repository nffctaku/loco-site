'use client';

import React from 'react';
import Link from 'next/link';
import { newsItems } from '../data/news';
import AnimatedSection from '../components/AnimatedSection';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white">
        {/* Desktop background */}
        <div 
          className="hidden md:block h-[60vh] bg-cover bg-center"
          style={{ backgroundImage: "url('/FOOTBALLTOP (5).png')" }}
        ></div>

        {/* Mobile Image */}
        <div className="block md:hidden">
          <img src="/FOOTBALLTOP (5).png" alt="" className="w-full h-auto" />
        </div>
      </section>

      {/* Business Overview Section */}
      <AnimatedSection>
        <section id="business" className="py-20 bg-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-2 text-gray-800">事業内容</h2>
            <p className="text-lg text-gray-600 mb-12">
              私たちは3つの柱で、ファンの理想を形にします。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {/* Service 1: Kansenki App */}
              <div 
                className="relative text-white p-8 rounded-lg shadow-lg overflow-hidden bg-cover bg-center h-64 flex flex-col justify-end"
                style={{ backgroundImage: "url('/business-app.png')" }}
              >
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-2">現地観戦記アプリ</h3>
                  <p>スタジアムでの熱狂や感動を、記録し、共有する。あなただけの観戦史をここに。</p>
                </div>
              </div>
              {/* Service 2: Fan Media */}
              <div 
                className="relative text-white p-8 rounded-lg shadow-lg overflow-hidden bg-cover bg-center h-64 flex flex-col justify-end"
                style={{ backgroundImage: "url('/business-media.png')" }}
              >
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-2">ファンメディア</h3>
                  <p>ファンの視点から生まれる、深く、熱い情報を。もっとサッカーが好きになる物語を届けます。</p>
                </div>
              </div>
              {/* Service 3: Real Events */}
              <div 
                className="relative text-white p-8 rounded-lg shadow-lg overflow-hidden bg-cover bg-center h-64 flex flex-col justify-end"
                style={{ backgroundImage: "url('/business-event.png')" }}
              >
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-2">オフラインコミュニティ</h3>
                  <p>仲間と語り合い、熱狂を分かち合う。オンラインを超えた特別な体験をプロデュースします。</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8">
              <a
                href="https://kansenki.footballtop.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-1/3 bg-blue-600 text-white font-bold py-4 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >
                観戦記アプリはこちら
              </a>
              <a
                href="https://note.com/football_top"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-1/3 bg-green-500 text-white font-bold py-4 px-6 rounded-lg hover:bg-green-600 transition-colors duration-300"
              >
                ファンメディアはこちら
              </a>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* News Section */}
      <AnimatedSection delay={0.2}>
        <section id="news" className="py-20 bg-gray-50">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-2 text-gray-800">お知らせ</h2>
            <p className="text-gray-600 mb-12">最新のニュースやプレスリリースをお届けします。</p>
            <div className="space-y-4 max-w-3xl mx-auto text-left">
              {newsItems.slice(0, 3).map(item => (
                <div key={item.id} className="p-4 border-b border-gray-200">
                  <p className="text-sm text-gray-500">{item.date}</p>
                  <h3 className="text-xl font-semibold text-gray-800 hover:text-blue-600">
                    <Link href={`/news/${item.id}`}>{item.title}</Link>
                  </h3>
                </div>
              ))}
            </div>
            <div className="mt-12">
              <Link href="/news" className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition duration-300">
                お知らせ一覧へ
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* About Us Section */}
      <AnimatedSection delay={0.3}>
        <section id="about" className="py-20 bg-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-2 text-gray-800">私たちについて</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              株式会社Locoは、「海外サッカーファンの理想を叶える」をミッションに掲げ、
              ファン一人ひとりの情熱が、より豊かで価値あるものになるようなサービスを創造しています。
            </p>
            <Link href="/company" className="bg-transparent border-2 border-blue-600 text-blue-600 font-bold py-3 px-8 rounded-full hover:bg-blue-600 hover:text-white transition duration-300">
              会社情報を見る
            </Link>
          </div>
        </section>
      </AnimatedSection>

      {/* Call to Action Section */}
      <AnimatedSection delay={0.4}>
        <section id="contact" className="py-20 bg-gray-800 text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-4">さあ、次の熱狂へ。</h2>
            <p className="text-lg mb-8">
              サービスに関するご相談や、私たちのミッションに共感いただける方の<br />ご応募を心よりお待ちしております。
            </p>
            <div className="flex justify-center items-center space-x-4">
              <Link href="/contact" className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition duration-300">
                お問い合わせ
              </Link>
              <Link href="/recruit" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-gray-800 transition duration-300">
                採用情報へ
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </>
  );
}
