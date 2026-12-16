import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { newsItems } from '../data/news';
import AnimatedSection from '../components/AnimatedSection';
import SectionTitle from '../components/SectionTitle';

export default function Home() {
  const latestNews = [...newsItems]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-white border-b border-navy/10">
        <div className="container mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <p className="text-vermilion-dark font-bold tracking-[0.2em] text-xs mb-6">LOCO INC. — FOOTBALL, RECORDED.</p>
            <h1 className="text-4xl md:text-6xl font-extrabold text-navy leading-tight tracking-tight">
              Football Lifeを、<br /><span className="text-vermilion">記録する。</span>
            </h1>
            <p className="mt-8 text-gray-700 leading-relaxed">
              あの夜の震えも、初めて袖を通した1枚も、消えてしまう前に。
              株式会社Locoは、サッカーの熱狂と記録を事業にする会社です。
              ユニフォームとその物語を残す「EKTORY」、チームと選手の歩みを残す「FootChron」を軸に、
              ファンとプレイヤーの人生に寄り添うサービスを提供しています。
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/business" className="bg-vermilion text-white font-bold py-3 px-8 hover:bg-vermilion-dark transition-colors duration-200">
                事業紹介
              </Link>
              <Link href="/contact" className="border-2 border-navy text-navy font-bold py-3 px-8 hover:bg-navy hover:text-white transition-colors duration-200">
                パートナーに関するお問い合わせ
              </Link>
            </div>
          </div>
          <div>
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image src="/ektory-uniforms-hanging.webp" alt="ハンガーに並んだ様々なデザインのサッカーユニフォーム" fill className="object-cover" />
            </div>
            <div className="relative z-10 -mt-14 mx-4 md:mx-6 bg-white border border-navy/15 p-5 md:p-6">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <p className="text-2xl font-extrabold text-navy tracking-tight">EKTORY</p>
                <p className="text-vermilion-dark text-xs font-bold tracking-widest">2027年公開予定</p>
              </div>
              <p className="mt-1.5 text-vermilion-dark text-xs font-bold tracking-[0.15em]">Every Kit Tells a Story.</p>
              <p className="mt-2 text-sm text-gray-700">ユニフォームコレクション管理・SNSサービス。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Business Section */}
      <AnimatedSection>
        <section className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-6">
            <SectionTitle en="Business" title="事業内容" />

            {/* EKTORY - Main Service */}
            <div className="bg-navy text-white mb-8 overflow-hidden">
              <div className="relative h-44 md:h-64 w-full">
                <Image src="/ektory-collection-shelf.webp" alt="ユニフォームコレクションが並ぶ棚" fill className="object-cover object-center" />
              </div>
              <div className="px-8 py-10 md:px-14 md:py-12 grid md:grid-cols-[3fr_2fr] gap-10">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-6">
                  <div>
                    <p className="text-vermilion-bright font-bold tracking-[0.2em] text-sm mb-3">Every Kit Tells a Story.</p>
                    <h3 className="text-4xl md:text-6xl font-extrabold tracking-tight">EKTORY</h3>
                    <p className="text-white/70 mt-1 text-lg">エクトリー</p>
                  </div>
                  <p className="border border-vermilion-bright text-vermilion-bright font-bold text-sm px-4 py-1.5 tracking-widest shrink-0">
                    2027年公開予定
                  </p>
                </div>
                <p className="mt-6 text-white/85 leading-relaxed max-w-2xl">
                  サッカーユニフォームを中心とした、コレクション管理・SNSサービス。
                  一着のユニフォームに刻まれた記憶と物語を、記録し、つなげます。
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Link href="/business#ektory" className="bg-white text-navy font-bold text-center py-3 px-8 hover:bg-vermilion hover:text-white transition-colors duration-200">
                    詳しく見る
                  </Link>
                  <Link href="/contact" className="border border-white/40 text-white font-bold text-center py-3 px-8 hover:bg-white/10 transition-colors duration-200">
                    パートナーに関するお問い合わせ
                  </Link>
                </div>
              </div>
              <div className="border-t md:border-t-0 md:border-l border-white/15 pt-8 md:pt-0 md:pl-10">
                <div className="divide-y divide-white/15">
                  <div className="pb-5">
                    <p className="font-bold text-lg tracking-wide">記録する</p>
                    <p className="mt-1.5 text-white/70 text-sm leading-relaxed">ユニフォームと、そこに刻まれた記憶・物語を残す</p>
                  </div>
                  <div className="py-5">
                    <p className="font-bold text-lg tracking-wide">つながる</p>
                    <p className="mt-1.5 text-white/70 text-sm leading-relaxed">同じ想いを持つコレクター同士がつながる場</p>
                  </div>
                  <div className="pt-5">
                    <p className="font-bold text-lg tracking-wide">見つける</p>
                    <p className="mt-1.5 text-white/70 text-sm leading-relaxed">歴代ユニフォームや、新しい一着との出会い</p>
                  </div>
                </div>
              </div>
              </div>
            </div>

            {/* FootChron + Media/Events */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border border-navy/15 overflow-hidden flex flex-col">
                <div className="h-1.5 w-full bg-vermilion" />
                <div className="relative h-48 w-full border-b border-navy/15">
                  <Image src="/footchron-lp.png" alt="FootChron公式サイトの画面" fill className="object-cover object-top" />
                </div>
                <div className="p-8 md:p-10 flex flex-col flex-grow">
                  <h3 className="text-2xl md:text-3xl font-extrabold text-navy tracking-tight">FootChron</h3>
                  <p className="text-navy/60 mt-1 text-sm font-bold tracking-widest">フットクロン</p>
                  <p className="mt-5 text-gray-700 leading-relaxed flex-grow">
                    サッカーのチーム・選手の記録サービス。チームの歴史と選手の歩みを、記録として残します。
                  </p>
                  <Link href="/business#footchron" className="mt-6 text-vermilion-dark font-bold hover:underline">
                    詳しく見る &rarr;
                  </Link>
                </div>
              </div>
              <div className="border border-navy/15 overflow-hidden flex flex-col">
                <div className="relative h-48 w-full border-b border-navy/15">
                  <Image src="/business-event.png" alt="ファンイベントの様子" fill className="object-cover" />
                </div>
                <div className="p-8 md:p-10 flex flex-col flex-grow">
                  <h3 className="text-2xl md:text-3xl font-extrabold text-navy tracking-tight">メディア・イベント</h3>
                  <p className="text-navy/60 mt-1 text-sm font-bold tracking-widest">Media &amp; Events</p>
                  <p className="mt-5 text-gray-700 leading-relaxed flex-grow">
                    ファン視点のサッカーメディア運営と、リアルイベントの企画・運営。ファンの物語を届け、熱狂を分かち合う場をつくります。
                  </p>
                  <Link href="/business#media" className="mt-6 text-vermilion-dark font-bold hover:underline">
                    詳しく見る &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* News Section */}
      <AnimatedSection delay={0.15}>
        <section className="py-20 md:py-28 bg-gray-50 border-y border-navy/10">
          <div className="container mx-auto px-6">
            <SectionTitle en="News" title="お知らせ" />
            <div className="max-w-4xl border-t border-navy/15">
              {latestNews.length > 0 ? (
                latestNews.map(item => (
                  <Link key={item.id} href={`/news/${item.id}`} className="block border-b border-navy/15 py-5 group">
                    <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-8">
                      <p className="text-sm text-gray-500 shrink-0 md:w-28">{item.date}</p>
                      <h3 className="font-bold text-navy group-hover:text-vermilion-dark transition-colors duration-200">{item.title}</h3>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="border-b border-navy/15 py-10 text-center text-gray-500">
                  現在、お知らせはありません。
                </p>
              )}
            </div>
            <div className="mt-10">
              <Link href="/news" className="inline-block border-2 border-navy text-navy font-bold py-3 px-8 hover:bg-navy hover:text-white transition-colors duration-200">
                お知らせ一覧へ
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* About Section */}
      <AnimatedSection delay={0.2}>
        <section className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-6">
            <SectionTitle en="Company" title="私たちについて" />
            <div className="max-w-3xl">
              <p className="text-gray-700 leading-relaxed text-lg">
                株式会社Locoは、「サッカーの熱狂と記録を事業にする」ことをコンセプトに、
                ファン一人ひとりの体験と、選手・チームの歩みを記録として残すサービスを創造しています。
              </p>
              <Link href="/company" className="mt-8 inline-block border-2 border-navy text-navy font-bold py-3 px-8 hover:bg-navy hover:text-white transition-colors duration-200">
                会社情報を見る
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Contact CTA Section */}
      <AnimatedSection delay={0.25}>
        <section className="py-20 md:py-28 bg-navy-dark text-white">
          <div className="container mx-auto px-6 text-center">
            <p className="text-vermilion-bright font-bold tracking-[0.2em] text-sm mb-4">Contact</p>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">お問い合わせ</h2>
            <p className="text-white/75 mb-10 leading-relaxed">
              パートナー・スポンサーに関するご相談、プレスに関するお問い合わせ、<br className="hidden md:block" />
              採用に関するご連絡は、こちらからお願いいたします。
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="/contact" className="bg-vermilion text-white font-bold py-3 px-10 hover:bg-vermilion-dark transition-colors duration-200">
                お問い合わせフォームへ
              </Link>
              <Link href="/recruit" className="border-2 border-white/40 text-white font-bold py-3 px-10 hover:bg-white/10 transition-colors duration-200">
                採用情報へ
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </>
  );
}
