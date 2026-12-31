import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articles } from '@/data/articles';
import { assetPath } from '@/lib/asset-path';
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const a=articles.find(x=>x.slug===slug);return{title:a?.title??'مقاله',description:a?.excerpt};}
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const a=articles.find(x=>x.slug===slug);if(!a)notFound();return <article className="container article-detail article-redesign"><div className="breadcrumbs"><Link href="/">خانه</Link> / <Link href="/blog/">مجله ناونا</Link> / {a.title}</div><div className="article-cover"><img src={assetPath(a.image)} alt={a.title}/><div className="article-cover-shade"/><div className="article-cover-title"><span className="eyebrow">{a.category} · {a.date}</span><h1>{a.title}</h1></div></div><p className="article-intro">{a.excerpt}</p><div className="article-body">{a.body.map((p,i)=><p key={i}>{p}</p>)}</div><div className="article-end"><span>مجله ناونا؛ همراه انتخاب آگاهانه شما</span><Link className="text-link" href="/blog/">بازگشت به همه مقاله‌ها ←</Link></div></article>;}
