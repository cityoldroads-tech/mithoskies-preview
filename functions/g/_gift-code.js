// Общий декодер подарочного кода для Pages Functions (self-contained, без внешних зависимостей).
var LZString = (function () {
  var r = String.fromCharCode, o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$", e = {};
  function t(r, o) { if (!e[r]) { e[r] = {}; for (var t = 0; t < r.length; t++)e[r][r[t]] = t } return e[r][o] }
  var f = {
    decompressFromEncodedURIComponent: function (e) {
      return null == e ? "" : "" == e ? null : f._decompress(e.length, 32, function (f) { return t(n, e.charAt(f)) })
    },
    _decompress: function (e, n, t) {
      var f, u, a, i, h, l, p, c = [], s = 4, d = 4, g = 3, v = "", m = [], M = { val: t(0), position: n, index: 1 };
      for (f = 0; f < 3; f += 1)c[f] = f;
      for (a = 0, h = Math.pow(2, 2), l = 1; l != h;)i = M.val & M.position, M.position >>= 1, 0 == M.position && (M.position = n, M.val = t(M.index++)), a |= (i > 0 ? 1 : 0) * l, l <<= 1;
      switch (a) {
        case 0: for (a = 0, h = Math.pow(2, 8), l = 1; l != h;)i = M.val & M.position, M.position >>= 1, 0 == M.position && (M.position = n, M.val = t(M.index++)), a |= (i > 0 ? 1 : 0) * l, l <<= 1; p = r(a); break;
        case 1: for (a = 0, h = Math.pow(2, 16), l = 1; l != h;)i = M.val & M.position, M.position >>= 1, 0 == M.position && (M.position = n, M.val = t(M.index++)), a |= (i > 0 ? 1 : 0) * l, l <<= 1; p = r(a); break;
        case 2: return null
      }
      for (c[3] = p, u = p, m.push(p);;) {
        if (M.index > e) return "";
        for (a = 0, h = Math.pow(2, g), l = 1; l != h;)i = M.val & M.position, M.position >>= 1, 0 == M.position && (M.position = n, M.val = t(M.index++)), a |= (i > 0 ? 1 : 0) * l, l <<= 1;
        switch (p = a) {
          case 0: for (a = 0, h = Math.pow(2, 8), l = 1; l != h;)i = M.val & M.position, M.position >>= 1, 0 == M.position && (M.position = n, M.val = t(M.index++)), a |= (i > 0 ? 1 : 0) * l, l <<= 1; c[d++] = r(a), p = d - 1, s--; break;
          case 1: for (a = 0, h = Math.pow(2, 16), l = 1; l != h;)i = M.val & M.position, M.position >>= 1, 0 == M.position && (M.position = n, M.val = t(M.index++)), a |= (i > 0 ? 1 : 0) * l, l <<= 1; c[d++] = r(a), p = d - 1, s--; break;
          case 2: return m.join("")
        }
        if (0 == s && (s = Math.pow(2, g), g++), c[p]) v = c[p]; else { if (p !== d) return null; v = u + u.charAt(0) } m.push(v), c[d++] = u + v.charAt(0), s--, u = v, 0 == s && (s = Math.pow(2, g), g++)
      }
    }
  };
  return f;
})();

// Минимальная валидация пакета подарка (зеркало логики игры, упрощённая).
export function decodeGift(code) {
  try {
    code = String(code || '').trim();
    if (!code || code.length > 20000) return null;
    const txt = LZString.decompressFromEncodedURIComponent(code);
    if (!txt) return null;
    const j = JSON.parse(txt);
    if (!j || j.v !== 1) return null;
    if (typeof j.n !== 'string' || !j.n.trim()) return null;
    if (!Array.isArray(j.p) || j.p.length < 3 || j.p.length > 12) return null;
    if (!Array.isArray(j.r) || ![2, 5].includes(j.r.length)) return null;
    let image = null;
    if (typeof j.i === 'string' && /^data:image\/(png|jpeg|webp);base64,/i.test(j.i) && j.i.length < 1600000) image = j.i;
    return {
      name: j.n.trim().slice(0, 24),
      myth: typeof j.m === 'string' ? j.m.trim().slice(0, 500) : '',
      image
    };
  } catch (_) { return null; }
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
