import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  
  title: { default: 'ناونا | آجیل و خشکبار با خرید مستقیم', template: '%s | ناونا' },
  description: 'ناونا؛ تأمین مستقیم‌تر محصولات کشاورزی از کشاورزان منطقه نهاوند با هدف کاهش واسطه‌ها و ارائه قیمت اقتصادی و رقابتی برای خرید عمده و خرده.',
  icons: { icon: '/icon.svg', shortcut: '/icon.svg' },
  openGraph: { title: 'ناونا | آجیل و خشکبار با خرید مستقیم', description: 'از ریشه‌های اصیل، برای سفره‌های باکیفیت', type: 'website', locale: 'fa_IR' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fa" dir="rtl"><body><Header /><main>{children}</main><Footer /></body></html>; }
