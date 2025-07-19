import React from 'react';
import Link from 'next/link';

// Dummy data for job openings - should match the main recruit page
const jobOpenings = [
    {
      id: 1,
      title: 'フロントエンドエンジニア',
      location: '東京 (リモート可)',
      description: 'React/Next.js を用いたWebアプリケーションの設計、開発、運用を担当していただきます。ユーザー体験の向上に情熱を注げる方を募集しています。',
      responsibilities: [
        'Next.js, TypeScript, Tailwind CSSを用いたUI開発',
        '新規機能の設計と実装',
        '既存コードのリファクタリングとパフォーマンス改善',
        'UI/UXデザイナーやバックエンドエンジニアとの連携',
      ],
      qualifications: [
        'ReactまたはVue.jsなどモダンなJSフレームワークを用いた開発経験 (3年以上)',
        'TypeScriptでの開発経験',
        'HTML/CSSの深い知識とセマンティックなマークアップスキル',
        'Gitを用いたチーム開発経験',
      ],
      niceToHave: [
        'Next.js App Routerでの開発経験',
        'Vercelへのデプロイ・運用経験',
        'UI/UXデザインに関する知識・興味',
        'サッカーやスポーツコンテンツへの情熱',
      ]
    },
    {
      id: 2,
      title: 'バックエンドエンジニア (Go/Python)',
      location: '東京 (リモート可)',
      description: 'マイクロサービスアーキテクチャに基づいたAPIの設計・開発・運用を担当。大規模トラフィックを捌くスケーラブルなシステム開発に挑戦したい方を歓迎します。',
      responsibilities: [
        'GoまたはPythonを用いたAPIサーバーの開発',
        'データベース設計 (MySQL, PostgreSQL)',
        'GCP/AWSを用いたインフラ構築・運用',
        'パフォーマンスモニタリングと改善',
      ],
      qualifications: [
        'Webアプリケーションのバックエンド開発経験 (3年以上)',
        'Go, Python, Java, Rubyいずれかでの開発経験',
        'RDBやNoSQLに関する知識と設計経験',
        'Dockerコンテナ技術の利用経験',
      ],
      niceToHave: [
        'マイクロサービスアーキテクチャの設計・運用経験',
        'gRPCを用いた開発経験',
        'Kubernetesの運用経験',
        '大規模サービスの開発・運用経験',
      ]
    },
];

const JobDetailPage = ({ params }: { params: { id: string } }) => {
  const job = jobOpenings.find(item => item.id.toString() === params.id);

  if (!job) {
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <h1 className="text-2xl font-bold">募集情報が見つかりません</h1>
        <Link href="/recruit" className="text-blue-600 hover:underline mt-4 inline-block">
          採用情報一覧へ戻る
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <p className="text-gray-600 mb-2">{job.location}</p>
          <h1 className="text-4xl font-bold text-gray-800 mb-6">{job.title}</h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">{job.description}</p>

          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-600 pl-4 mb-4">主な業務内容</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {job.responsibilities.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-600 pl-4 mb-4">必須スキル・経験</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {job.qualifications.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-600 pl-4 mb-4">歓迎スキル・経験</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {job.niceToHave.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/contact" className="bg-blue-600 text-white font-bold py-4 px-10 rounded-full hover:bg-blue-700 transition duration-300 text-lg">
              この職種に応募する
            </Link>
            <p className="text-gray-600 mt-4 text-sm">（お問い合わせページに移動します）</p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/recruit" className="text-blue-600 hover:underline">
            &larr; 他の職種も見る
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobDetailPage;
