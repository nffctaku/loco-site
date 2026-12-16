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

  const snsLinks = [
    { href: 'https://x.com/footballtop2024', label: 'Football Top' },
    { href: 'https://x.com/footchron_hp', label: 'FootChron' },
    { href: 'https://x.com/ektory_football', label: 'EKTORY' },
    { href: 'https://x.com/NFFCtaku', label: '代表' },
  ];

  return (
    <footer className="bg-navy-dark text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="md:flex md:justify-between">
          <div className="mb-10 md:mb-0">
            <Link href="/" className="text-2xl font-extrabold tracking-tight">
              Loco<span className="text-vermilion-bright">.</span>
            </Link>
            <p className="text-white/60 mt-3 text-sm leading-relaxed">
              株式会社Loco<br />
              サッカーの熱狂と記録を事業にする会社
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
            <div>
              <h2 className="font-bold mb-5 text-sm tracking-widest text-white/50">SITEMAP</h2>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-white/80 hover:text-white transition-colors duration-200 text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-bold mb-5 text-sm tracking-widest text-white/50">SNS</h2>
              <ul className="space-y-3">
                {snsLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 text-white/80 hover:text-white transition-colors duration-200 text-sm">
                      <FaXTwitter size={15} />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-bold mb-5 text-sm tracking-widest text-white/50">LEGAL</h2>
              <ul className="space-y-3">
                <li>
                  <Link href="/privacy" className="text-white/80 hover:text-white transition-colors duration-200 text-sm">
                    プライバシーポリシー
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-14 pt-8 border-t border-white/15 text-white/50 text-xs">
          <p>&copy; {new Date().getFullYear()} Loco Inc. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
