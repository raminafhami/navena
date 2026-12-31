import type { Metadata } from 'next';
import Link from 'next/link';
import { articles } from '@/data/articles';
import { assetPath } from '@/lib/asset-path';
export const metadata: Metadata = { title: 'مجله ناونا | راهنمای خرید و نگهداری', description: 'مقاله‌های کاربردی درباره محصولات کشاورزی، آجیل و خشکبار، خرید مستقیم و نگهداری اصولی.' };
export default function BlogPage(){
 const featured=articles[0];
 return <main className="journal-page container">
  <section className="journal-hero"><div className="journal-hero-copy"><span className="eyebrow">دانش و تجربه از دل مزرعه</span><h1>مجله <em>ناونا</em></h1><p>راهنمایی برای انتخاب بهتر، خرید آگاهانه‌تر و نگهداری درست محصولات؛ از مزرعه‌های نهاوند تا سفره شما.</p><div className="journal-stats"><span>دانستنی‌های کشاورزی</span><span>راهنمای خرید</span><span>شناخت کیفیت</span></div></div><div className="journal-hero-photo"><img src={assetPath("/images/hero-products.jpg")} alt="چیدمان آجیل و خشکبار تازه"/><span>از مبدأ تا انتخاب آگاهانه</span></div></section>
  <section className="journal-featured"><div className="journal-feature-image"><img src={assetPath(featured.image)} alt={featured.title}/></div><div className="journal-feature-copy"><span className="eyebrow">پیشنهاد سردبیر · {featured.category}</span><h2>{featured.title}</h2><p>{featured.excerpt}</p><Link className="button button-dark" href={`/blog/${featured.slug}/`}>خواندن مقاله <span>←</span></Link></div></section>
  <section className="journal-all"><div className="section-heading"><div><div className="section-kicker">کتابخانه دانستنی‌ها</div><h2>همه مقاله‌ها</h2><p className="section-subtitle">مطالب موردنیازتان را از میان راهنماهای ناونا پیدا کنید.</p></div><span className="journal-count">{String(articles.length).padStart(2,'۰')} مقاله</span></div>
   <div className="journal-grid">{articles.slice(1).map((a,i)=><Link href={`/blog/${a.slug}/`} className="journal-card" key={a.slug}><div className="journal-card-image"><img src={assetPath(a.image)} alt={a.title}/><span className="journal-card-number">{String(i+2).padStart(2,'۰')}</span></div><div className="journal-card-body"><span className="eyebrow">{a.category}</span><h3>{a.title}</h3><p>{a.excerpt}</p><span className="journal-read">ادامه مطلب <b>←</b></span></div></Link>)}</div>
  </section>
 </main>;
}
