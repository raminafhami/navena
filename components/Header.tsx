import Link from 'next/link';
import Logo from '@/components/Logo';
export default function Header() {
  return <header className="site-header"><div className="container header-inner">
    <Logo />
    <nav className="main-nav"><Link href="/">صفحه اصلی</Link><Link href="/products/">محصولات</Link><Link href="/blog/">دانستنی‌ها</Link><Link href="/about/">درباره ما</Link><Link href="/contact/">تماس با ما</Link></nav>
    <a className="header-cta" href="tel:09058671172">۰۹۰۵۸۶۷۱۱۷۲ <span>☎</span></a>
  </div></header>;
}
