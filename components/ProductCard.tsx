import Link from 'next/link';
import type { Product } from '@/data/products';
import { assetPath } from '@/lib/asset-path';
export default function ProductCard({ product }: { product: Product }) {
  return <article className="product-card">
    <Link href={`/products/${product.slug}/`} className="product-image"><img src={assetPath(product.image)} alt={product.name} /><span className="image-label">قیمت اقتصادی ناونا</span><span className="price-ribbon">قیمت هر کیلو</span></Link>
    <div className="product-card-body"><span className="eyebrow">{product.category}</span><h3><Link href={`/products/${product.slug}/`}>{product.name}</Link></h3><p>{product.summary}</p>
      <div className="product-price"><div className="price-row"><span>خرید کلی</span><strong>{product.wholesalePrice || 'تماس بگیرید'}</strong></div><div className="price-row"><span>خرید جزئی</span><strong>{product.retailPrice || 'تماس بگیرید'}</strong></div><small>قیمت‌ها حدودی‌اند · خرید مستقیم و اقتصادی</small></div>
      <Link className="text-link" href={`/products/${product.slug}/`}>مشاهده جزئیات و سفارش <span>←</span></Link>
    </div>
  </article>;
}
