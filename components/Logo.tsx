import Link from 'next/link';
export default function Logo({ footer = false }: { footer?: boolean }) {
  return <Link href="/" className={`brand ${footer ? 'footer-brand' : ''}`} aria-label="ناونا، صفحه اصلی">
    <svg className="brand-symbol" viewBox="0 0 52 52" role="img" aria-label="نشان برگ و دانه ناونا">
      <path d="M26 43V24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M25 29C12 28 7 19 10 8c12 1 19 7 17 19" fill="#47794d" stroke="#47794d" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M27 25C28 13 36 7 45 8c1 12-5 20-18 22" fill="#123d2a" stroke="#123d2a" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M17 44c5-3 13-3 18 0" fill="none" stroke="#c69a36" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
    <span><b>ناونا</b><small>آجیل و خشکبار منتخب</small></span>
  </Link>;
}
