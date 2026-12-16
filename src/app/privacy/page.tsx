import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
  description: '株式会社Locoのプライバシーポリシー（個人情報保護方針）です。',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-16">
          <p className="text-vermilion-dark font-bold tracking-[0.2em] text-sm mb-3 uppercase">Privacy Policy</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-navy tracking-tight">プライバシーポリシー</h1>
          <div className="mt-6 h-px w-24 bg-navy/20" />
          <p className="mt-8 text-gray-700 leading-relaxed">（個人情報保護方針）</p>
        </div>

        <div className="space-y-10 text-gray-700 leading-relaxed">
          <p>株式会社Loco（以下、「当社」といいます。）は、本ウェブサイト上で提供するサービス（以下、「本サービス」といいます。）における、ユーザーの個人情報の取扱いについて、以下のとおりプライバシーポリシー（以下、「本ポリシー」といいます。）を定めます。</p>

          <section>
            <h2 className="text-xl font-extrabold text-navy border-b border-navy/15 pb-3 mb-4">第1条（個人情報）</h2>
            <p>「個人情報」とは、個人情報保護法にいう「個人情報」を指すものとし、生存する個人に関する情報であって、当該情報に含まれる氏名、生年月日、住所、電話番号、連絡先その他の記述等により特定の個人を識別できる情報及び容貌、指紋、声紋にかかるデータ、及び健康保険証の保険者番号などの当該情報単体から特定の個人を識別できる情報（個人識別情報）を指します。</p>
          </section>

          <section>
            <h2 className="text-xl font-extrabold text-navy border-b border-navy/15 pb-3 mb-4">第2条（個人情報の収集方法）</h2>
            <p>当社は、ユーザーがお問い合わせフォームを利用する際に氏名、メールアドレスなどの個人情報をお尋ねすることがあります。また、ユーザーと提携先などとの間でなされたユーザーの個人情報を含む取引記録や決済に関する情報を、当社の提携先（情報提供元、広告主、広告配信先などを含みます。以下、｢提携先｣といいます。）などから収集することがあります。</p>
          </section>

          <section>
            <h2 className="text-xl font-extrabold text-navy border-b border-navy/15 pb-3 mb-4">第3条（個人情報を収集・利用する目的）</h2>
            <p>当社が個人情報を収集・利用する目的は、以下のとおりです。</p>
            <ol className="list-decimal list-inside space-y-2 pl-4">
              <li>当社サービスの提供・運営のため</li>
              <li>ユーザーからのお問い合わせに回答するため（本人確認を行うことを含む）</li>
              <li>メンテナンス、重要なお知らせなど必要に応じたご連絡のため</li>
              <li>上記の利用目的に付随する目的</li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-extrabold text-navy border-b border-navy/15 pb-3 mb-4">第4条（プライバシーポリシーの変更）</h2>
            <p>本ポリシーの内容は、法令その他本ポリシーに別段の定めのある事項を除いて、ユーザーに通知することなく、変更することができるものとします。当社が別途定める場合を除いて、変更後のプライバシーポリシーは、本ウェブサイトに掲載したときから効力を生じるものとします。</p>
          </section>

          <section>
            <h2 className="text-xl font-extrabold text-navy border-b border-navy/15 pb-3 mb-4">第5条（お問い合わせ窓口）</h2>
            <p>本ポリシーに関するお問い合わせは、<Link href="/contact" className="text-vermilion-dark font-bold hover:underline">こちらのお問い合わせフォーム</Link>よりお願いいたします。</p>
          </section>

          <p className="text-right mt-8">以上。</p>
        </div>
      </div>
    </div>
  );
}
