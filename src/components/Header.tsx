'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  }

  return (
    <header className="bg-gray-800 text-white p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold" onClick={closeMenu}>
          Loco Inc.
        </Link>
        
        {/* Desktop Menu */}
        <nav className="hidden md:block">
          <ul className="flex space-x-4">
            <li><Link href="/business" className="hover:underline">事業内容</Link></li>
            <li><Link href="/articles" className="hover:underline">メディア</Link></li>
            <li><Link href="/news" className="hover:underline">お知らせ</Link></li>
            <li><Link href="/company" className="hover:underline">会社情報</Link></li>
            <li><Link href="/recruit" className="hover:underline">採用情報</Link></li>
            <li><Link href="/contact" className="hover:underline">お問い合わせ</Link></li>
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
        <nav className="md:hidden absolute top-full left-0 w-full bg-gray-800">
          <ul className="flex flex-col items-center space-y-4 py-4">
            <li><Link href="/business" className="hover:underline" onClick={closeMenu}>事業内容</Link></li>
            <li><Link href="/articles" className="hover:underline" onClick={closeMenu}>メディア</Link></li>
            <li><Link href="/news" className="hover:underline" onClick={closeMenu}>お知らせ</Link></li>
            <li><Link href="/company" className="hover:underline" onClick={closeMenu}>会社情報</Link></li>
            <li><Link href="/recruit" className="hover:underline" onClick={closeMenu}>採用情報</Link></li>
            <li><Link href="/contact" className="hover:underline" onClick={closeMenu}>お問い合わせ</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
