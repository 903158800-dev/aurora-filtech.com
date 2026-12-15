/** Cloudflare Pages /api/geo — non-blocking edge locale suggestion (Option A, zero SEO redirect risk). */
const SPANISH_COUNTRIES = new Set([
  'ES', 'MX', 'CL', 'PE', 'CO', 'AR', 'EC', 'UY', 'PY', 'BO',
  'VE', 'CR', 'PA', 'DO', 'GT', 'HN', 'SV', 'NI', 'CU', 'PR', 'GQ'
]);

const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex',
  'X-Content-Type-Options': 'nosniff',
  'Vary': 'Accept-Language, CF-IPCountry'
};

export function detectPreferredLanguage(country = '', acceptLanguage = '') {
  const code = String(country || '').trim().toUpperCase();
  if (SPANISH_COUNTRIES.has(code)) return 'es';
  const primary = String(acceptLanguage || '').split(',')[0]?.trim().toLowerCase() || '';
  if (primary === 'es' || primary.startsWith('es-')) return 'es';
  return 'en';
}

export function onRequestGet({ request }) {
  const country = String(request?.cf?.country || request?.headers?.get('cf-ipcountry') || '').trim().toUpperCase();
  const acceptLanguage = request?.headers?.get('accept-language') || '';
  const suggestLang = detectPreferredLanguage(country, acceptLanguage);
  return new Response(JSON.stringify({
    ok: true,
    country: country || null,
    suggestLang
  }), { status: 200, headers: HEADERS });
}
