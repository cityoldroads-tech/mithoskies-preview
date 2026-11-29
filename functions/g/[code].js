import { decodeGift, escapeHtml } from './_gift-code.js';

// Страница-подарок: уникальные OG-метатеги для мессенджеров + переход в игру для людей.
export function onRequest(context) {
  const code = String(context.params.code || '').trim();
  const g = decodeGift(code);
  const origin = new URL(context.request.url).origin;
  const headers = { 'content-type': 'text/html;charset=utf-8', 'cache-control': 'public, max-age=300' };

  if (!g) {
    return new Response(`<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><title>Подарок не найден</title>
<meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="font-family:system-ui;background:#17213f;color:#f2ecff;display:flex;align-items:center;justify-content:center;height:100vh;margin:0">
<div style="text-align:center;padding:24px"><div style="font-size:52px">✦</div><h1>Такой подарок не найден</h1><p style="color:#b9b3d6">Возможно, ссылка обрезалась при отправке.<br>Попроси друга отправить её ещё раз.</p>
<p><a href="/" style="color:#ffe08a">Открыть Mithoskies</a></p></div></body></html>`, { status: 404, headers });
  }

  const name = escapeHtml(g.name);
  const img = origin + '/g/' + encodeURIComponent(code) + '/icon.png';
  const desc = escapeHtml((g.myth || 'Нажми, чтобы установить его в своё Небо друзей и узнать его историю.').replace(/\s+/g, ' ').trim().slice(0, 150));

  const html = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Тебе подарили созвездие «${name}»!</title>
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Mithoskies" />
<meta property="og:title" content="Тебе подарили созвездие «${name}»!" />
<meta property="og:description" content="${desc}" />
<meta property="og:image" content="${img}" />
<meta property="og:image:alt" content="Созвездие «${name}» из игры Mithoskies" />
<meta property="og:locale" content="ru_RU" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Тебе подарили созвездие «${name}»!" />
<meta name="twitter:description" content="${desc}" />
<meta name="twitter:image" content="${img}" />
<style>
html,body{height:100%;margin:0;background:#17213f;color:#f2ecff;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;display:flex;align-items:center;justify-content:center}
.box{text-align:center;padding:24px;max-width:420px}
img{width:170px;height:170px;border-radius:50%;box-shadow:0 10px 40px rgba(0,0,0,.45)}
h1{font-size:24px;margin:18px 0 8px}
p{color:#b9b3d6;line-height:1.5}
a.btn{display:inline-block;margin-top:14px;padding:14px 28px;border-radius:14px;background:#6750a4;color:#fff;font-weight:700;text-decoration:none}
a.link{color:#ffe08a}
</style>
</head>
<body>
<div class="box">
<img src="${img}" alt="Созвездие «${name}»" />
<h1>Тебе подарили созвездие «${name}»!</h1>
<p>Установи его в своё Небо друзей,<br>чтобы пройти и прочитать его историю.</p>
<p style="font-size:14px;color:#b9b3d6">Собери все небеса в игре — и откроется редактор, где можно создать своё созвездие и подарить его друзьям.</p>
<a class="btn" id="open" href="/?gift=${encodeURIComponent(code)}">Открыть подарок</a>
<p style="font-size:13px">или открой игру Mithoskies и нажми «Установить код»</p>
</div>
<script>setTimeout(function(){location.href=document.getElementById('open').href;},1800);</script>
</body>
</html>`;
  return new Response(html, { headers });
}
