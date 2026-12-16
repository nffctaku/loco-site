'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes } from 'react-icons/fa';

const navLinks = [
  { href: '/business', label: '事業内容' },
  { href: '/articles', label: 'メディア' },
  { href: '/news', label: 'お知らせ' },
  { href: '/company', label: '会社情報' },
  { href: '/recruit', label: '採用情報' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  }

  return (
    <header className="bg-white text-navy border-b border-navy/10 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-extrabold tracking-tight" onClick={closeMenu}>
          Loco<span className="text-vermilion">.</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:block">
          <ul className="flex items-center space-x-8 text-sm font-bold">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-vermilion-dark transition-colors duration-200">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="bg-navy text-white px-5 py-2.5 hover:bg-vermilion transition-colors duration-200"
              >
                お問い合わせ
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} aria-label="メニューを開閉する">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden absolute top-full left-0 w-full bg-white border-b border-navy/10 shadow-lg">
          <ul className="flex flex-col px-6 py-4 divide-y divide-gray-100">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block py-4 font-bold hover:text-vermilion-dark transition-colors duration-200" onClick={closeMenu}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="block py-4 font-bold text-vermilion-dark" onClick={closeMenu}>
                お問い合わせ
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
