'use client';
import { FormEvent, useState } from 'react';
const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || '';
const destination = 'ramin.afhami.af@gmail.com';
export default function ContactForm() {
  const [state, setState] = useState<'idle'|'sending'|'sent'|'error'|'mail'>('idle');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    const payload = Object.fromEntries(form.entries());
    if (payload.website) { setState('sent'); formElement.reset(); return; }
    if (!endpoint) {
      const subject = encodeURIComponent(`درخواست از سایت ناونا: ${String(payload.subject || '')}`);
      const body = encodeURIComponent(`نام: ${payload.name}\nشماره تماس: ${payload.phone}\nموضوع: ${payload.subject}\nتوضیحات: ${payload.message || '—'}`);
      window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
      setState('mail');
      return;
    }
    setState('sending');
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('send failed');
      setState('sent'); formElement.reset();
    } catch { setState('error'); }
  }
  return <form className="contact-form" onSubmit={submit}>
    <h2>درخواست خود را ثبت کنید</h2>
    <label>نام و نام خانوادگی<input name="name" placeholder="نام شما" required maxLength={100}/></label>
    <label>شماره تماس<input name="phone" inputMode="tel" placeholder="شماره تماس" required maxLength={30}/></label>
    <label>موضوع درخواست<select name="subject"><option>استعلام قیمت محصول</option><option>خرید عمده</option><option>خرید خرده</option><option>همکاری با کشاورزان</option><option>سایر موارد</option></select></label>
    <label>توضیحات<textarea name="message" rows={4} placeholder="نام محصول، مقدار موردنیاز و توضیحات سفارش..." maxLength={4000}/></label>
    <input className="form-honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
    <button className="button button-dark" type="submit" disabled={state==='sending'}>{state==='sending'?'در حال ارسال…':'ارسال درخواست'} <span>←</span></button>
    {state==='sent' && <p className="form-status success" role="status">درخواست شما با موفقیت ارسال شد. به‌زودی با شما تماس می‌گیریم.</p>}
    {state==='error' && <p className="form-status error" role="alert">ارسال انجام نشد. لطفاً دوباره تلاش کنید یا با شماره درج‌شده تماس بگیرید.</p>}
    {state==='mail' && <p className="form-status" role="status">برنامه ایمیل دستگاه شما برای ارسال درخواست باز شد. اگر باز نشد، از راه تماس یا پیام‌رسان با ما در ارتباط باشید.</p>}
  </form>;
}
