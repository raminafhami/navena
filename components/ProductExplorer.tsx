'use client';
import { useMemo, useState } from 'react';
import { products, categories } from '@/data/products';
import ProductCard from './ProductCard';
export default function ProductExplorer() {
  const [query, setQuery] = useState(''); const [category, setCategory] = useState('all');
  const filtered = useMemo(() => products.filter(p => (category === 'all' || p.categorySlug === category) && `${p.name} ${p.summary} ${p.category}`.includes(query.trim())), [query, category]);
  return <><div className="explorer"><label className="search-box"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="جست‌وجوی محصول..." /></label><div className="filter-row"><button className={category === 'all' ? 'filter active' : 'filter'} onClick={() => setCategory('all')}>همه محصولات</button>{categories.map(c => <button key={c.slug} className={category === c.slug ? 'filter active' : 'filter'} onClick={() => setCategory(c.slug)}>{c.name}</button>)}</div></div><div className="product-grid">{filtered.map(p => <ProductCard key={p.slug} product={p} />)}</div>{filtered.length === 0 && <div className="empty-state">محصولی با این مشخصات پیدا نشد.</div>}</>;
}
