import React from 'react';
import Image from 'next/image';

export default function BusinessPage() {
  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-16 text-gray-800">事業内容</h1>

        {/* Service 1: Kansenki App */}
        <section className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">現地観戦記アプリ</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                スタジアムでの熱狂、忘れられないゴール、仲間との感動の瞬間。そのすべてを記録し、共有できるのが現地観戦記アプリです。
                あなただけのサッカー観戦史を、写真やコメントと共に美しく残せます。あなたの体験は初めて現地観戦する方々の参考になり、人生が変わる体験の後押しになるはずです。
              </p>
            </div>
            <div className="order-1 md:order-2">
              <Image src="/business-app.png" alt="観戦記アプリ Kansenki" width={600} height={450} className="rounded-lg shadow-lg object-cover mx-auto" />
            </div>
          </div>
        </section>

        {/* Service 2: Fan Media */}
        <section className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <Image src="/business-media.png" alt="ファンメディア Football Top" width={600} height={450} className="rounded-lg shadow-lg object-cover mx-auto" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">海外サッカーファンメディア「Football Top」</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                「Football Top」は、ファンの、ファンによる、ファンのためのサッカーメディアです。
                選手や戦術、クラブにフォーカスした一般的なメディアではなく。ファンにフォーカスした全く新しいメディアを提供します。ファンとして活動的な方やクラブで公式に取り上げられた方、ファンが気になる情報や人にフォーカスしたメディアを創ります。また、現地観戦の為の情報をアプリなどと連携しながら独自の情報サイトを立ち上げます。
              </p>
            </div>
          </div>
        </section>

        {/* Service 3: Real Events */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">オフラインコミュニティ</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                オンラインの繋がりを、リアルの熱狂へ。私たちは、ファン同士が交流し、サッカーへの愛を語り合えるイベントを企画・運営します。
                パブリックビューイング、トークショー、フットサル大会など、共通の情熱を持つ仲間と最高の瞬間を分かち合う場を創出。コミュニティの輪を広げ、忘れられない体験を提供します。
              </p>
            </div>
            <div className="order-1 md:order-2">
              <Image src="/business-event.png" alt="リアルイベント" width={600} height={450} className="rounded-lg shadow-lg object-cover mx-auto" />
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
