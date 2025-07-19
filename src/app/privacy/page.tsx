import React from 'react';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-6 max-w-4xl bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">プライバシーポリシー（個人情報保護方針）</h1>
        <div className="space-y-6 text-gray-700">
          <p>株式会社Loco（以下、「当社」といいます。）は、本ウェブサイト上で提供するサービス（以下、「本サービス」といいます。）における、ユーザーの個人情報の取扱いについて、以下のとおりプライバシーポリシー（以下、「本ポリシー」といいます。）を定めます。</p>
          
          <section>
            <h2 className="text-xl font-bold border-b-2 border-gray-200 pb-2 mb-4">第1条（個人情報）</h2>
            <p>「個人情報」とは、個人情報保護法にいう「個人情報」を指すものとし、生存する個人に関する情報であって、当該情報に含まれる氏名、生年月日、住所、電話番号、連絡先その他の記述等により特定の個人を識別できる情報及び容貌、指紋、声紋にかかるデータ、及び健康保険証の保険者番号などの当該情報単体から特定の個人を識別できる情報（個人識別情報）を指します。</p>
          </section>

          <section>
            <h2 className="text-xl font-bold border-b-2 border-gray-200 pb-2 mb-4">第2条（個人情報の収集方法）</h2>
            <p>当社は、ユーザーがお問い合わせフォームを利用する際に氏名、メールアドレスなどの個人情報をお尋ねすることがあります。また、ユーザーと提携先などとの間でなされたユーザーの個人情報を含む取引記録や決済に関する情報を、当社の提携先（情報提供元、広告主、広告配信先などを含みます。以下、｢提携先｣といいます。）などから収集することがあります。</p>
          </section>

          <section>
            <h2 className="text-xl font-bold border-b-2 border-gray-200 pb-2 mb-4">第3条（個人情報を収集・利用する目的）</h2>
            <p>当社が個人情報を収集・利用する目的は、以下のとおりです。</p>
            <ol className="list-decimal list-inside space-y-2 pl-4">
              <li>当社サービスの提供・運営のため</li>
              <li>ユーザーからのお問い合わせに回答するため（本人確認を行うことを含む）</li>
              <li>メンテナンス、重要なお知らせなど必要に応じたご連絡のため</li>
              <li>上記の利用目的に付随する目的</li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-bold border-b-2 border-gray-200 pb-2 mb-4">第4条（プライバシーポリシーの変更）</h2>
            <p>本ポリシーの内容は、法令その他本ポリシーに別段の定めのある事項を除いて、ユーザーに通知することなく、変更することができるものとします。当社が別途定める場合を除いて、変更後のプライバシーポリシーは、本ウェブサイトに掲載したときから効力を生じるものとします。</p>
          </section>

          <section>
            <h2 className="text-xl font-bold border-b-2 border-gray-200 pb-2 mb-4">第5条（お問い合わせ窓口）</h2>
            <p>本ポリシーに関するお問い合わせは、<Link href="/contact" className="text-blue-600 hover:underline">こちらのお問い合わせフォーム</Link>よりお願いいたします。</p>
          </section>

          <p className="text-right mt-8">以上。</p>
        </div>
      </div>
    </div>
  );
}
