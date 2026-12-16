import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';
import SectionTitle from '@/components/SectionTitle';

export const metadata: Metadata = {
  title: '会社情報',
  description: '株式会社Locoの会社情報。代表挨拶、会社概要、沿革を掲載しています。',
  openGraph: {
    title: '会社情報 | 株式会社Loco',
    description: '株式会社Locoの会社情報。代表挨拶、会社概要、沿革を掲載しています。',
  },
};

export default function CompanyPage() {
  return (
    <div className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <p className="text-vermilion-dark font-bold tracking-[0.2em] text-sm mb-3 uppercase">Company</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-navy tracking-tight">会社情報</h1>
          <div className="mt-6 h-px w-24 bg-navy/20" />
        </div>

        {/* 代表挨拶 */}
        <section className="max-w-5xl mx-auto mb-24">
          <SectionTitle en="Message" title="代表挨拶" align="center" />
          <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
            <div className="md:w-1/3 shrink-0">
              <Image src="/profile-pic.jpg" alt="代表取締役 石井 巧真" width={250} height={250} className="rounded-full border border-navy/15 mx-auto" />
            </div>
            <div className="md:w-2/3">
              <div className="text-gray-700 leading-loose space-y-5">
                <p>
                  株式会社Locoは、「サッカーの熱狂と記録を事業にする」ことをコンセプトに、
                  ファンと選手の記録を未来へ残すサービスを展開しています。
                </p>
                <p>
                  「Loco」とは、スペイン語で“Crazy”を意味します。
                  サッカーを愛し、その情熱で人生を彩る――そんな“Loco”な人たちの記録が集まることで、
                  新しいコンテンツ、新しい価値が生まれると信じています。
                </p>
                <p>
                  スタジアムの歓声も、ユニフォームに刻まれた歴史も、チームと選手が積み上げてきた戦績も、
                  誰かの記憶の中にだけ残るには、あまりにもったいない。
                  私たちは、ファンの記録と選手の記録、その両方を未来へ引き継ぐ仕組みをつくります。
                </p>
                <p>
                  熱狂を、記録に。記録を、物語に。<br />
                  Locoは、熱狂する者たちのハブとして、これからも走り続けます。
                </p>
              </div>
              <p className="text-right font-bold text-navy mt-8">株式会社Loco 代表取締役 石井 巧真</p>
            </div>
          </div>
        </section>

        {/* 会社概要 */}
        <section className="max-w-5xl mx-auto mb-24">
          <SectionTitle en="Profile" title="会社概要" align="center" />
          <div className="border-t border-navy/15">
            <div className="px-2 md:px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 items-center border-b border-navy/15">
              <p className="font-bold text-navy">会社名</p>
              <p className="md:col-span-2 text-gray-700">株式会社Loco</p>
            </div>
            <div className="px-2 md:px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 items-center border-b border-navy/15">
              <p className="font-bold text-navy">設立</p>
              <p className="md:col-span-2 text-gray-700">2024年7月</p>
            </div>
            <div className="px-2 md:px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 items-center border-b border-navy/15">
              <p className="font-bold text-navy">代表者</p>
              <p className="md:col-span-2 text-gray-700">代表取締役 石井 巧真</p>
            </div>
            <div className="px-2 md:px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 items-start border-b border-navy/15">
              <p className="font-bold text-navy">事業内容</p>
              <div className="md:col-span-2 text-gray-700">
                <ul className="list-disc list-inside space-y-1">
                  <li>サッカーコレクション管理・SNSサービス「EKTORY」の開発・運営</li>
                  <li>サッカー記録サービス「FootChron」の開発・運営</li>
                  <li>サッカーファン向けメディアの運営、ファンイベントの企画・運営</li>
                </ul>
              </div>
            </div>
            <div className="px-2 md:px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 items-center border-b border-navy/15">
              <p className="font-bold text-navy">所在地</p>
              <p className="md:col-span-2 text-gray-700">東京都中央区銀座1丁目12番4号N＆E BLD.7階</p>
            </div>
          </div>
        </section>

        {/* 沿革 */}
        <section className="max-w-3xl mx-auto">
          <SectionTitle en="History" title="沿革" align="center" />
          <div className="relative border-l-2 border-navy/20 ml-6 pl-8">

            <div className="mb-12">
              <div className="absolute w-4 h-4 bg-vermilion rounded-full -left-[9px] border-4 border-white"></div>
              <p className="text-2xl font-extrabold text-navy">2024年</p>

              <div className="mt-4 ml-4 p-6 bg-white border border-navy/15">
                <p className="font-bold text-lg mb-2 text-navy">7月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>株式会社Locoを設立</li>
                </ul>
              </div>

              <div className="mt-6 ml-4 p-6 bg-white border border-navy/15">
                <p className="font-bold text-lg mb-2 text-navy">9月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>FOOTBALLTOPとして活動を始める。</li>
                </ul>
              </div>

              <div className="mt-6 ml-4 p-6 bg-white border border-navy/15">
                <p className="font-bold text-lg mb-2 text-navy">11月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>現地観戦コンテンツ制作/撮影で渡英</li>
                </ul>
              </div>

              <div className="mt-6 ml-4 p-6 bg-white border border-navy/15">
                <p className="font-bold text-lg mb-2 text-navy">12月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>イギリスでノッティンガムフォレスト公式TV出演</li>
                  <li>BBC Nottinghamのラジオ出演</li>
                </ul>
              </div>
            </div>

            <div className="mb-12">
              <div className="absolute w-4 h-4 bg-vermilion rounded-full -left-[9px] border-4 border-white"></div>
              <p className="text-2xl font-extrabold text-navy">2025年</p>

              <div className="mt-4 ml-4 p-6 bg-white border border-navy/15">
                <p className="font-bold text-lg mb-2 text-navy">3月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>ファンメディアの活動を開始</li>
                </ul>
              </div>

              <div className="mt-6 ml-4 p-6 bg-white border border-navy/15">
                <p className="font-bold text-lg mb-2 text-navy">7月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>現地観戦記WEBアプリをリリース</li>
                  <li>ポップアップイベント『みんなのサカシャツ展』を開催</li>
                </ul>
              </div>

              <div className="mt-6 ml-4 p-6 bg-white border border-navy/15">
                <p className="font-bold text-lg mb-2 text-navy">12月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>プレミアリーグ公式YouTubeにインタビュー出演</li>
                </ul>
              </div>
            </div>

            <div className="mb-12">
              <div className="absolute w-4 h-4 bg-vermilion rounded-full -left-[9px] border-4 border-white"></div>
              <p className="text-2xl font-extrabold text-navy">2026年</p>

              <div className="mt-4 ml-4 p-6 bg-white border border-navy/15">
                <p className="font-bold text-lg mb-2 text-navy">2月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>サッカー記録サービス「FootChron（フットクロン）」リリース</li>
                </ul>
              </div>

              <div className="mt-6 ml-4 p-6 bg-white border border-navy/15">
                <p className="font-bold text-lg mb-2 text-navy">3月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>コマラジ（狛江市ラジオ）のFootball特集に出演</li>
                </ul>
              </div>

              <div className="mt-6 ml-4 p-6 bg-white border border-navy/15">
                <p className="font-bold text-lg mb-2 text-navy">4月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>現地観戦記WEBアプリを株式会社スポカレへ譲渡</li>
                </ul>
              </div>
            </div>

            <div className="mb-12">
              <div className="absolute w-4 h-4 bg-vermilion rounded-full -left-[9px] border-4 border-white"></div>
              <p className="text-2xl font-extrabold text-navy">2027年</p>

              <div className="mt-4 ml-4 p-6 bg-white border border-navy/15">
                <p className="font-bold text-lg mb-2 text-navy">1月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>EKTORYに関するプレスリリースを発表予定</li>
                </ul>
              </div>

              <div className="mt-6 ml-4 p-6 bg-white border border-navy/15">
                <p className="font-bold text-lg mb-2 text-navy">4月〜6月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>EKTORY公開予定</li>
                </ul>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
