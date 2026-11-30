// Анонимный трекинг игровых событий. Без Analytics Engine-биндинга события видны в real-time логах Pages.
const EVENTS = new Set(['gift_install', 'gift_send', 'editor_save', 'level_complete']);

export function onRequest(context) {
  const url = new URL(context.request.url);
  const e = String(url.searchParams.get('e') || '').slice(0, 32);
  if (!EVENTS.has(e)) return new Response('bad event', { status: 400 });
  const dt = new Date().toISOString().slice(0, 10);
  try {
    if (context.env.ANALYTICS) {
      context.env.ANALYTICS.writeDataPoint({ blobs: [e], doubles: [1], indexes: [dt] });
    }
  } catch (_) {}
  console.log('track', e, dt);
  return new Response(null, { status: 204 });
}
