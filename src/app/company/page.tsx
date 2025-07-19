import React from 'react';
import Image from 'next/image';

export default function CompanyPage() {
  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">会社情報</h1>

        <section className="max-w-5xl mx-auto mb-20 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">代表挨拶</h2>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/3">
              <Image src="/profile-pic.jpg" alt="代表取締役 石井 巧真" width={250} height={250} className="rounded-full shadow-lg mx-auto" />
            </div>
            <div className="md:w-2/3 text-left">
              <p className="text-gray-700 leading-relaxed mb-4">
              株式会社Locoは、「海外サッカーファンの理想を叶える」ことをコンセプトに、観戦体験の共有プラットフォームや、ファン同士がつながるメディアづくりを展開しています。

「Loco」とは、スペイン語で“Crazy”を意味します。
サッカーを愛し、現地観戦に熱狂し、人生をその情熱で彩る――そんな“Loco”な人たちがつながることで、新しいコンテンツ、新しい価値が生まれると信じています。

日本サッカーのレベルが着実に上がり、世界に挑戦する選手たちが増える今、私たちファンの視線も自然と世界へ向かっています。
だからこそ、現地でしか味わえない空気、スタジアムの鼓動、ファン同士のリアルな体験を届けることに大きな意味があると感じています。

誰もが「行ってみたい」を実現できるように。
そして、その一歩を誰かが踏み出すきっかけになれるように。
Locoは、熱狂する者たちのハブとして、これからも走り続けます。

              </p>
              <p className="text-right font-bold text-gray-800">株式会社Loco 代表取締役 石井 巧真</p>
            </div>
          </div>
        </section>
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="divide-y divide-gray-200">
            <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <p className="font-semibold text-gray-800">会社名</p>
              <p className="md:col-span-2 text-gray-700">株式会社Loco</p>
            </div>
            <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <p className="font-semibold text-gray-800">設立</p>
              <p className="md:col-span-2 text-gray-700">2024年7月</p>
            </div>
            <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <p className="font-semibold text-gray-800">代表者</p>
              <p className="md:col-span-2 text-gray-700">代表取締役 石井 巧真</p>
            </div>
            <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
              <p className="font-semibold text-gray-800">事業内容</p>
              <div className="md:col-span-2 text-gray-700">
                <ul className="list-disc list-inside space-y-1">
                  <li>観戦記アプリケーションの開発・運営</li>
                  <li>サッカーファン向けメディアの運営</li>
                  <li>ファンイベントの企画・運営</li>
                </ul>
              </div>
            </div>
            <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <p className="font-semibold text-gray-800">所在地</p>
              <p className="md:col-span-2 text-gray-700">東京都中央区銀座1丁目12番4号N＆E BLD.7階</p>
            </div>
          </div>
        </div>

        <section className="max-w-5xl mx-auto mt-20">
          <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">沿革</h2>
          <div className="relative border-l-4 border-gray-200 ml-6 pl-8">
            
            <div className="mb-12">
              <div className="absolute w-6 h-6 bg-blue-600 rounded-full -left-3.5 border-4 border-white"></div>
              <p className="text-2xl font-bold text-gray-800">2024年</p>
              
              <div className="mt-4 ml-4 p-6 bg-white rounded-lg shadow-md">
                <p className="font-semibold text-lg mb-2">7月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>株式会社Locoを設立</li>
                </ul>
              </div>

              <div className="mt-6 ml-4 p-6 bg-white rounded-lg shadow-md">
                <p className="font-semibold text-lg mb-2">9月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>FOOTBALLTOPとして活動を始める。</li>
                </ul>
              </div>

              <div className="mt-6 ml-4 p-6 bg-white rounded-lg shadow-md">
                <p className="font-semibold text-lg mb-2">11月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>現地観戦コンテンツ制作/撮影で渡英</li>
                </ul>
              </div>

              <div className="mt-6 ml-4 p-6 bg-white rounded-lg shadow-md">
                <p className="font-semibold text-lg mb-2">12月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>イギリスでノッティンガムフォレスト公式TV出演</li>
                  <li>BBC Nottinghamのラジオ出演</li>
                </ul>
              </div>
            </div>

            <div className="mb-12">
              <div className="absolute w-6 h-6 bg-blue-600 rounded-full -left-3.5 border-4 border-white"></div>
              <p className="text-2xl font-bold text-gray-800">2025年</p>

              <div className="mt-4 ml-4 p-6 bg-white rounded-lg shadow-md">
                <p className="font-semibold text-lg mb-2">3月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>ファンメディアの活動を開始</li>
                </ul>
              </div>

              <div className="mt-6 ml-4 p-6 bg-white rounded-lg shadow-md">
                <p className="font-semibold text-lg mb-2">7月</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>現地観戦記WEBアプリをリリース</li>
                  <li>ポップアップイベント『みんなのサカシャツ展』を開催</li>
                </ul>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
