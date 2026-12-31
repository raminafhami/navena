import type { Metadata } from 'next';
import ProductExplorer from '@/components/ProductExplorer';
export const metadata: Metadata = { title: 'محصولات', description: 'مشاهده آجیل و خشکبار ناونا؛ گردو، بادام، کشمش، تخمه آفتابگردان، گشنیز، نخود، عدس و شیره انگور.' };
export default function ProductsPage() { return <div className="page-wrap container"><div className="page-hero"><span className="eyebrow">مجموعه محصولات ناونا</span><h1>محصولات ناونا</h1><p>محصولات منتخب و فصلی منطقه را بررسی کنید؛ با تأمین مستقیم‌تر از کشاورزان، برای خرید عمده و خرده قیمت اقتصادی‌تری پیشنهاد می‌دهیم.</p></div><ProductExplorer/><p className="notice">قیمت روز بر اساس کیفیت، درجه‌بندی، فصل و مقدار سفارش تعیین می‌شود. برای دریافت قیمت رقابتی و موجودی، مستقیم با ما تماس بگیرید.</p></div>; }
