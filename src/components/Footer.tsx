import React from 'react';
import Link from 'next/link';
import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  const navLinks = [
    { href: '/business', label: '事業内容' },
    { href: '/articles', label: 'メディア' },
    { href: '/news', label: 'お知らせ' },
    { href: '/company', label: '会社情報' },
    { href: '/recruit', label: '採用情報' },
    { href: '/contact', label: 'お問い合わせ' },
  ];

  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:justify-between text-center md:text-left">
          
          {/* Logo and Tagline */}
          <div className="mb-8 md:mb-0">
            <Link href="/" className="text-2xl font-bold">
              Loco Inc.
            </Link>
            <p className="text-gray-400 mt-2">海外サッカーファンの想いを叶える</p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            
            {/* Sitemap */}
            <div>
              <h2 className="font-bold mb-4">サイトマップ</h2>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-blue-400 transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* SNS */}
            <div>
              <h2 className="font-bold mb-4">SNS</h2>
              <ul className="space-y-2">
                <li>
                  <a href="https://x.com/footballtop2024" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center md:justify-start space-x-2 text-gray-400 hover:text-white transition-colors duration-200">
                    <FaXTwitter size={20} />
                    <span>Football Top</span>
                  </a>
                </li>
                <li>
                  <a href="https://x.com/NFFCtaku" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center md:justify-start space-x-2 text-gray-400 hover:text-white transition-colors duration-200">
                    <FaXTwitter size={20} />
                    <span>代表</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700 text-sm text-gray-400">
          <div className="flex flex-col md:flex-row justify-between items-center text-center">
            <p className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} Loco Inc. All Rights Reserved.</p>
            <div className="flex flex-col md:flex-row items-center md:space-x-6">
              <Link href="/privacy" className="hover:text-white transition-colors duration-200 mb-2 md:mb-0">
                プライバシーポリシー
              </Link>
              <a href="https://www.footballtop.net/terms" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">
                観戦記アプリ利用規約
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
