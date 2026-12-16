import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import SectionTitle from '@/components/SectionTitle';

export const metadata: Metadata = {
  title: '事業内容',
  description:
    '株式会社Locoの事業紹介。ユニフォームコレクション管理・SNSサービス「EKTORY」（2027年公開予定）、チーム・選手記録サービス「FootChron」、メディア・イベント事業を展開しています。',
  openGraph: {
    title: '事業内容 | 株式会社Loco',
    description:
      '株式会社Locoの事業紹介。ユニフォームコレクション管理・SNSサービス「EKTORY」（2027年公開予定）、チーム・選手記録サービス「FootChron」、メディア・イベント事業を展開しています。',
  },
};

export default function BusinessPage() {
  return (
    <div className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <p className="text-vermilion-dark font-bold tracking-[0.2em] text-sm mb-3 uppercase">Business</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-navy tracking-tight">事業内容</h1>
          <div className="mt-6 h-px w-24 bg-navy/20" />
          <p className="mt-8 text-gray-700 leading-relaxed max-w-3xl">
            株式会社Locoは、サッカーの熱狂と記録を事業にする会社です。
            ファンと選手の記録を未来へ残す、3つの事業を展開しています。
          </p>
        </div>

        {/* EKTORY */}
        <section id="ektory" className="scroll-mt-24 mb-20">
          <div className="bg-navy text-white overflow-hidden">
            <div className="relative h-48 md:h-80 w-full">
              <Image src="/ektory-uniforms-hanging.webp" alt="ハンガーに並んだ様々なデザインのサッカーユニフォーム" fill className="object-cover object-center" />
            </div>
            <div className="px-8 py-10 md:px-14 md:py-12 grid md:grid-cols-[3fr_2fr] gap-10">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div>
                  <p className="text-vermilion-bright font-bold tracking-[0.2em] text-sm mb-3">Every Kit Tells a Story.</p>
                  <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">EKTORY</h2>
                  <p className="text-white/70 mt-1 text-lg">エクトリー</p>
                </div>
                <p className="border border-vermilion-bright text-vermilion-bright font-bold text-sm px-4 py-1.5 tracking-widest shrink-0">
                  2027年公開予定
                </p>
              </div>
              <div className="mt-8 border-t border-white/15 pt-6">
                <p className="text-white/85 leading-relaxed">
                  EKTORY（エクトリー）は、サッカーユニフォームを中心としたコレクション管理・SNSサービスです。
                  ユニフォームには、クラブの歴史、選手の活躍、そしてファン自身の記憶が刻まれています。
                  EKTORYは、その一着一着の物語を記録し、コレクター同士がつながる場をつくります。
                </p>
                <p className="mt-3 text-white/60 text-sm leading-relaxed">
                  ※ サービス内容の詳細は、正式リリース時に公開いたします。
                </p>
              </div>
              <div className="mt-8">
                <Link href="/contact" className="inline-block bg-vermilion text-white font-bold text-center py-3 px-8 hover:bg-vermilion-dark transition-colors duration-200">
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
        </section>

        {/* FootChron */}
        <section id="footchron" className="scroll-mt-24 mb-20">
          <div className="border border-navy/15 px-8 py-10 md:px-14 md:py-12 grid md:grid-cols-[3fr_2fr] gap-10 items-center">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <h2 className="text-3xl md:text-4xl font-extrabold text-navy tracking-tight">FootChron</h2>
                <p className="text-vermilion-dark font-bold tracking-[0.2em] text-sm uppercase">Team &amp; Player Records</p>
              </div>
              <div className="mt-5">
                <p className="text-navy/60 text-sm font-bold tracking-widest mb-4">フットクロン</p>
                <p className="text-gray-700 leading-relaxed">
                  FootChron（フットクロン）は、サッカーのチーム・選手の記録サービスです。
                  試合の記録、選手の歩み、チームの歴史。日々積み重なっていく記録を整理し、
                  未来へ引き継ぐための仕組みを提供します。
                </p>
                <a href="https://www.footchron.com/" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-vermilion-dark font-bold hover:underline">
                  FootChron公式サイトを見る &rarr;
                </a>
              </div>
            </div>
            <a href="https://www.footchron.com/" target="_blank" rel="noopener noreferrer" className="block border border-navy/15">
              <Image src="/footchron-lp.png" alt="FootChron公式サイトの画面" width={1920} height={1080} className="w-full h-auto" />
            </a>
          </div>
        </section>

        {/* Media & Events */}
        <section id="media" className="scroll-mt-24">
          <SectionTitle en="Media &amp; Events" title="メディア・イベント" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-navy/15 overflow-hidden flex flex-col">
              <div className="relative h-64 w-full border-b border-navy/15">
                <Image src="/stadium-fans.webp" alt="スタジアムで応援するファン" fill className="object-cover" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-extrabold text-navy mb-3">ファンメディア「Football Top」</h3>
                <p className="text-gray-700 leading-relaxed flex-grow">
                  「Football Top」は、ファンの、ファンによる、ファンのためのサッカーメディアです。
                  選手や戦術だけでなく、スタジアムに足を運ぶファン自身の物語にフォーカスし、
                  インタビュー記事や現地観戦の情報を届けています。
                </p>
                <div className="mt-6 pt-4 border-t border-gray-200 flex flex-col gap-2">
                  <a href="https://note.com/football_top" target="_blank" rel="noopener noreferrer" className="text-vermilion-dark font-bold hover:underline">
                    note で記事を読む &rarr;
                  </a>
                  <Link href="/articles" className="text-navy font-bold hover:underline">
                    メディア掲載実績を見る &rarr;
                  </Link>
                </div>
              </div>
            </div>
            <div className="border border-navy/15 overflow-hidden flex flex-col">
              <div className="relative h-64 w-full border-b border-navy/15">
                <Image src="/business-event.png" alt="ファンイベント" fill className="object-cover" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-extrabold text-navy mb-3">ファンイベント</h3>
                <p className="text-gray-700 leading-relaxed flex-grow">
                  ファン同士が集い、サッカーへの愛を語り合えるリアルな場を企画・運営しています。
                  2025年7月には、サッカーユニフォームの展示イベント『みんなのサカシャツ展』を
                  門前仲町（東京）にて開催しました。
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-navy/15 pt-6">
            <p className="text-sm font-bold text-navy tracking-widest mb-4">メディア掲載・出演実績</p>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                <span className="text-gray-500 shrink-0 sm:w-28">2025年12月</span>
                <a href="https://youtu.be/XXsvrPWHaLU" target="_blank" rel="noopener noreferrer" className="text-navy font-bold hover:underline">
                  プレミアリーグ公式YouTubeにインタビュー出演
                </a>
              </li>
              <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                <span className="text-gray-500 shrink-0 sm:w-28">2026年3月</span>
                <span>コマラジ（狛江市ラジオ）のFootball特集に出演</span>
              </li>
            </ul>
            <Link href="/articles" className="mt-5 inline-block text-vermilion-dark font-bold text-sm hover:underline">
              実績一覧を見る &rarr;
            </Link>
          </div>
        </section>

        <p className="mt-14 text-sm text-gray-500 border-t border-navy/10 pt-6">
          過去の実績：現地観戦記WEBアプリの開発・運営（2026年4月 株式会社スポカレへ事業譲渡）
        </p>

      </div>
    </div>
  );
}
