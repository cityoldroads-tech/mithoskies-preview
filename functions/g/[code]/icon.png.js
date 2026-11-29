import { decodeGift } from '../_gift-code.js';

// Отдаёт иконку созвездия для og:image. Пользовательская — из кода подарка, иначе стандартная звезда.
export async function onRequest(context) {
  const code = String(context.params.code || '').trim();
  const g = decodeGift(code);
  const img = g && g.image;
  const m = img && img.match(/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/i);
  if (m) {
    const bin = atob(m[2]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Response(bytes, {
      headers: {
        'content-type': 'image/' + m[1].toLowerCase(),
        'cache-control': 'public, max-age=31536000, immutable'
      }
    });
  }
  // Стандартная иконка: проксируем статику сайта.
  const assetUrl = new URL('/star-fallback.png', context.request.url);
  const res = await context.env.ASSETS.fetch(assetUrl);
  const headers = new Headers(res.headers);
  headers.set('cache-control', 'public, max-age=31536000, immutable');
  return new Response(res.body, { status: res.status, headers });
}
