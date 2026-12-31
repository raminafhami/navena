import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products } from '@/data/products';
import { assetPath } from '@/lib/asset-path';
export function generateStaticParams() { return products.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const p=products.find(x=>x.slug===slug); return { title: p?.name ?? 'محصول', description: p?.summary }; }
export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
 const { slug } = await params; const p=products.find(x=>x.slug===slug); if(!p) notFound();
 const gallery = p.gallery || [p.image, p.image, p.image];
 return <div className="container detail-wrap"><div className="breadcrumbs"><Link href="/">خانه</Link> / <Link href="/products/">محصولات</Link> / {p.name}</div>
 <div className="detail-grid"><div><div className="detail-image"><img src={assetPath(p.image)} alt={p.name}/><span>تصویر محصول؛ قابل جایگزینی با عکس واقعی</span></div><div className="product-gallery">{gallery.map((src,i)=><div className="gallery-slot" key={`${src}-${i}`}><img src={assetPath(src)} alt={`${p.name} - تصویر ${i+1}`}/><small>تصویر {['اصلی','نمای نزدیک','بسته‌بندی'][i] || i+1}</small></div>)}</div>
 <div className="product-video"><div className="video-heading"><strong>نمای کوتاه محصول</strong><span>فیلم نمایشی ۱۰ ثانیه‌ای</span></div><video controls playsInline preload="metadata" poster={assetPath(p.image)} aria-label={`نمای کوتاه ${p.name}`}><source src={assetPath(`/videos/${p.slug}.mp4`)} type="video/mp4"/>مرورگر شما از پخش فیلم پشتیبانی نمی‌کند.</video><small>این ویدئو فعلاً نمای تصویری متحرک از عکس محصول است؛ هر زمان فیلم واقعی داشتی می‌توانی فایل همین محصول را جایگزین کنی.</small></div></div>
 <div className="detail-copy"><span className="eyebrow">{p.category}</span><h1>{p.name}</h1><p className="lead">{p.summary}</p><p>{p.description}</p><div className="detail-price"><span>قیمت هر کیلوگرم</span><div className="detail-price-grid"><div><small>خرید کلی</small><strong>{p.wholesalePrice || 'تماس بگیرید'}</strong></div><div><small>خرید جزئی</small><strong>{p.retailPrice || 'تماس بگیرید'}</strong></div></div><small className="price-warning">قیمت‌های فعلی نمونه و قابل ویرایش‌اند؛ پیش از ثبت سفارش، قیمت نهایی با توجه به کیفیت، موجودی و مقدار خرید تأیید می‌شود.</small></div>
 {p.variants?.length ? <><h3>مدل‌ها و انتخاب‌ها</h3><div className="variant-list">{p.variants.map(v=><span key={v}>{v}</span>)}</div></> : null}
 <h3>ویژگی‌ها</h3><ul className="feature-list">{p.features.map(f=><li key={f}>{f}</li>)}</ul><div className="detail-cta"><Link href="/contact/" className="button button-dark">استعلام قیمت و سفارش <span>←</span></Link><small>خرید مستقیم‌تر، واسطه کمتر و قیمت رقابتی‌تر.</small></div></div></div></div>;
}
