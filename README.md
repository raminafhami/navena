# NAVENA – Premium Agricultural Products

A Persian RTL, static-export Next.js website starter for the NAVENA brand.

## Requirements
- Node.js 20.9+ (recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Then open http://localhost:3000.

## Production build
```bash
npm run build
```
The static website is exported to `out/`.

## GitHub Pages (automatic deployment)

The repository already includes `.github/workflows/deploy.yml`. To publish:

1. Create a GitHub repository named `navena` (or another name).
2. Upload/push the contents of this project folder to the repository root, keeping the `.github/workflows/deploy.yml` file.
3. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. Open **Actions** and wait for **Deploy NAVENA to GitHub Pages** to finish. Future pushes to `main` deploy automatically.
5. The deployed URL is shown in **Settings → Pages** and in the deployment job.

For a project repository, the build automatically uses the repository name as the URL base path. If you use a custom domain, adjust the `basePath` behavior in `next.config.ts` before deploying.

1. Push this project to a GitHub repository.
2. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source.
3. The included workflow builds and deploys the `out/` folder.

The workflow sets `GITHUB_PAGES=true` and reads the repository name from `GITHUB_REPOSITORY` to configure the base path for project pages. For a custom domain, review `next.config.ts` and set the appropriate base path.

## Edit content
- Products and categories: `data/products.ts`
- Articles: `data/articles.ts`
- Contact details: `app/contact/page.tsx` (replace sample phone and email)
- Brand images: `public/images/`
- Global visual system: `app/globals.css`

## پیش از انتشار
- موجودی، مشخصات، درجه‌بندی و قیمت محصولات را پیش از عرضه نهایی بررسی کنید.
- تصاویر محصولات این نسخه تصاویر نمایشی اختصاصی هستند؛ پیش از فروش، آن‌ها را با عکس واقعی محموله‌های موجود جایگزین کنید.
- محتوای محصولات و دسته‌بندی‌ها در `data/products.ts` و مقاله‌ها در `data/articles.ts` قرار دارد.

## Architecture
The site uses static TypeScript data and statically generated product/article pages. There is no runtime backend, database, cart, payment gateway, or admin panel in this phase. The content layer can later be replaced with an API repository without rebuilding the visual components from scratch.


## اطلاعات تماس و فرم
- تلفن و پیام‌رسان: `09058671172`
- نشانی: همدان، نهاوند، خیابان حافظ، کوچه سرداب شرقی، آجیل و خشکبار میرزایی
- مقصد درخواست‌ها: `ramin.afhami.af@gmail.com`

### راه‌اندازی ارسال ایمیل فرم
سایت روی گیت‌هاب‌پیجز به‌صورت ایستا منتشر می‌شود؛ بنابراین کلید ایمیل نباید داخل مرورگر قرار بگیرد. پوشه `worker/` شامل کارگزار امن کلادفلر است و برای ارسال ایمیل از سرویس Resend استفاده می‌کند.

۱. در حساب Resend یک دامنه فرستنده را تأیید کنید. برای ارسال پایدار، از نشانی همان دامنه استفاده کنید؛ نشانی آزمایشی عمومی برای راه‌اندازی نهایی مناسب نیست.
۲. در پوشه پروژه، دستور `npx wrangler login` و سپس `npx wrangler deploy` را اجرا کنید.
۳. رازهای کارگزار را تنظیم کنید:
```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put FROM_EMAIL
```
مقدار `FROM_EMAIL` باید یک نشانی از دامنه تأییدشده در Resend باشد.
۴. نشانی منتشرشده کارگزار که به `workers.dev` ختم می‌شود را در تنظیمات مخزن گیت‌هاب، بخش Variables با نام `CONTACT_WORKER_URL` ثبت کنید.
۵. سایت را دوباره منتشر کنید تا نشانی کارگزار در زمان ساخت سایت قرار بگیرد.

تا پیش از تنظیم این موارد، فرم به‌جای نمایش پیام خطای مبهم، برنامه ایمیل دستگاه بازدیدکننده را با متن آماده باز می‌کند. ارسال خودکار از طریق سایت پس از انتشار کارگزار و تنظیم کلیدها فعال می‌شود. کلید Resend را هرگز در کد عمومی یا متغیرهای قابل مشاهده مرورگر قرار ندهید.

## محصولات
فهرست فعلی شامل گردو، بادام، کشمش، تخمه آفتابگردان، تخم گشنیز، نخود، عدس و شیره انگور است. محصولات و دسته‌بندی‌ها از `data/products.ts` مدیریت می‌شوند.

## محتوای مجله
مقاله‌های آموزشی درباره کشاورزی نهاوند، اقلیم، خاک، گشنیز، تخمه آفتابگردان، گردو، بادام، شیره انگور، کشمش، نخود، عدس، خرید مستقیم، کنترل کیفیت و نگهداری محصولات در سایت قرار دارد. توصیه‌های کشت باید با شرایط همان مزرعه و نظر کارشناس محلی تطبیق داده شوند.
