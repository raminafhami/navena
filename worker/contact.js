/**
 * Cloudflare Worker: secure contact-form mail delivery through Resend.
 * Required Worker secrets: RESEND_API_KEY
 * Required variables: TO_EMAIL=ramin.afhami.af@gmail.com, FROM_EMAIL=onboarding@resend.dev
 * For production, verify your own sending domain in Resend and replace FROM_EMAIL.
 */
export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: cors });
    try {
      const data = await request.json();
      if (data.website) return new Response(JSON.stringify({ ok: true }), { headers: cors });
      const name = String(data.name || '').trim().slice(0, 100);
      const phone = String(data.phone || '').trim().slice(0, 30);
      const subject = String(data.subject || 'درخواست از سایت ناونا').trim().slice(0, 120);
      const message = String(data.message || '').trim().slice(0, 4000);
      if (!name || !phone) return new Response(JSON.stringify({ error: 'نام و شماره تماس الزامی است.' }), { status: 400, headers: cors });
      if (!env.RESEND_API_KEY || !env.TO_EMAIL || !env.FROM_EMAIL) return new Response(JSON.stringify({ error: 'Email service is not configured.' }), { status: 500, headers: cors });
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: `وب‌سایت ناونا <${env.FROM_EMAIL}>`,
          to: [env.TO_EMAIL],
          subject: `درخواست جدید: ${subject}`,
          text: `نام: ${name}\nشماره تماس: ${phone}\nموضوع: ${subject}\nتوضیحات: ${message || '—'}`,
        }),
      });
      if (!response.ok) return new Response(JSON.stringify({ error: 'Email delivery failed.' }), { status: 502, headers: cors });
      return new Response(JSON.stringify({ ok: true }), { headers: cors });
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid request.' }), { status: 400, headers: cors });
    }
  },
};
