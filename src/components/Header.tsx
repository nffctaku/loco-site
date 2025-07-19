import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          Loco Inc.
        </Link>
        <nav>
          <ul className="flex space-x-4">
            <li><Link href="/business" className="hover:underline">事業内容</Link></li>
            <li><Link href="/articles" className="hover:underline">メディア</Link></li>
            <li><Link href="/news" className="hover:underline">お知らせ</Link></li>
            <li><Link href="/company" className="hover:underline">会社情報</Link></li>
            <li><Link href="/recruit" className="hover:underline">採用情報</Link></li>
            <li><Link href="/contact" className="hover:underline">お問い合わせ</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
