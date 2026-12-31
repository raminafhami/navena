'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { assetPath } from '@/lib/asset-path';
const slides = [
  { image: '/images/hero-premium.jpg', alt: 'چیدمان گردو، بادام، کشمش، تخمه، گشنیز، نخود و عدس', title: 'آجیل و خشکبار تازه، با قیمت منصفانه', text: 'خرید مستقیم‌تر از کشاورزان، واسطه‌های کمتر و قیمت‌های رقابتی؛ کیفیت خوب را با هزینه‌ای منصفانه تهیه کنید.' },
  { image: '/images/hero-driedfruit-banner.jpg', alt: 'کشمش طلایی و تیره', title: 'طعم اصیل محصولات منطقه', text: 'از گردو و بادام تا کشمش و تخمه؛ تنوع انتخاب برای خرید روزانه و سفارش عمده با قیمت اقتصادی.' },
  { image: '/images/hero-seeds-banner.jpg', alt: 'تخمه آفتابگردان تازه', title: 'از مبدأ تا سفره شما', text: 'محصولات منتخب و درجه‌بندی‌شده؛ قیمت روز را مستقیم بپرسید و با خیال راحت مقایسه کنید.' },
];
export default function HeroSlider() {
  const [active, setActive] = useState(0);
  useEffect(() => { const timer = window.setInterval(() => setActive(v => (v + 1) % slides.length), 6000); return () => window.clearInterval(timer); }, []);
  const slide = slides[active];
  return <section className="hero-slider" aria-label="معرفی آجیل و خشکبار ناونا">
    {slides.map((s, i) => <img key={s.image} className={`hero-slide-image ${i === active ? 'is-active' : ''}`} src={assetPath(s.image)} alt={s.alt} />)}
    <div className="hero-shade" />
    <div className="container hero-slider-content"><span className="hero-kicker">ناونا؛ همراه خوش‌طعم سفره شما</span><h1>{slide.title}</h1><p>{slide.text}</p><div className="hero-actions"><Link href="/products/" className="button button-gold">دیدن محصولات <span>←</span></Link><Link href="/contact/" className="button button-ghost">دریافت قیمت روز</Link></div><div className="hero-slider-controls"><div className="hero-dots">{slides.map((s, i) => <button key={s.image} type="button" onClick={() => setActive(i)} aria-label={`نمایش تصویر ${i + 1}`} className={i === active ? 'active' : ''}/>)}</div><span>۰{active + 1} / ۰۳</span></div></div>
    <div className="hero-side-note">خرید مستقیم‌تر از کشاورز · قیمت رقابتی</div>
  </section>;
}
