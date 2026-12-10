// Curvas de velocidade no modelo do After Effects (porta de template/src/curvas.ts).
// EP_CURVAS.progresso(nome | "cubic-bezier(...)", p) -> 0..1 (pode passar de 1 nas curvas que voltam)
var EP_CURVAS = (function () {
  function ch(t, v, is, ii, os, oi) { return { t: t, v: v, is: is, ii: ii, os: os, oi: oi }; }
  function deBezier(x1, y1, x2, y2, d) {
    d = d || 1;
    var a = Math.max(x1, 0.02), b = Math.max(1 - x2, 0.02);
    return { D: d, K: [ch(0, 0, 0, 0, (y1 * 100) / (a * d), a), ch(d, 100, ((1 - y2) * 100) / (b * d), b, 0, 0)] };
  }
  function picos(n, d) {
    var K = [];
    for (var i = 0; i <= n; i++) K.push(ch((i * d) / n, (i * 100) / n, 0, i > 0 ? 0.85 : 0, 0, i < n ? 0.825 : 0));
    return { D: d, K: K };
  }
  var CURVAS = {
    pico: deBezier(0.825, 0, 0.15, 1, 3),
    pico_suave: deBezier(0.695, 0, 0.29, 1, 2),
    arranque: deBezier(1, 0, 0.75, 1, 3),
    freio: deBezier(0.35, 0, 0, 1, 3),
    geo: deBezier(0.37, 0, 0.33, 0.98, 1.8),
    easy: deBezier(1 / 3, 0, 2 / 3, 1, 3),
    suave: deBezier(0.4, 0, 0.2, 1, 3),
    ease_in: deBezier(0.42, 0, 1, 1, 3),
    ease_out: deBezier(0, 0, 0.58, 1, 3),
    estalo: deBezier(0.16, 1, 0.3, 1, 3),
    passa_volta: deBezier(0.34, 1.56, 0.64, 1, 3),
    linear: { D: 3, K: [ch(0, 0, 0, 0, 100 / 3, 1 / 3), ch(3, 100, 100 / 3, 1 / 3, 0, 0)] },
    avanca_respira: { D: 6, K: [ch(0, 0, 0, 0, 0, 0.4), ch(3, 55, 12.5, 0.4, 12.5, 0.4), ch(6, 100, 0, 0.6, 0, 0)] },
    dois_picos: picos(2, 7),
    tres_picos: picos(3, 10),
    segura_meio: { D: 6, K: [ch(0, 0, 0, 0, 0, 0.825), ch(2.5, 50, 0, 0.85, 0, 0.4), ch(3.5, 50, 0, 0.4, 0, 0.825), ch(6, 100, 0, 0.85, 0, 0)] },
    freia_deriva: { D: 5, K: [ch(0, 0, 0, 0, 0, 0.7), ch(2.2, 80, 8, 0.5, 8, 0.5), ch(5, 100, 0, 0.45, 0, 0)] },
  };
  function normalizar(c) {
    var K = c.K.map(function (k) { return Object.assign({}, k); });
    K.forEach(function (k, i) {
      var p = K[i - 1], x = K[i + 1];
      if (k.tipo === "linear") {
        if (p) { k.is = (k.v - p.v) / (k.t - p.t); k.ii = 1 / 6; }
        if (x) { k.os = (x.v - k.v) / (x.t - k.t); k.oi = 1 / 6; }
      } else if (k.tipo === "auto") {
        var s = 0;
        if (p && x) s = (k.v - p.v) * (x.v - k.v) <= 0 ? 0 : (x.v - p.v) / (x.t - p.t);
        else if (x) s = (x.v - k.v) / (x.t - k.t);
        else if (p) s = (k.v - p.v) / (k.t - p.t);
        k.is = k.os = s; k.ii = k.oi = 1 / 6;
      }
    });
    var n = K.length;
    K[0].is = 0; K[0].ii = 0; K[n - 1].os = 0; K[n - 1].oi = 0; K[n - 1].hold = false;
    return { D: c.D, K: K };
  }
  function seg(K, i) {
    var a = K[i], b = K[i + 1], w = b.t - a.t;
    return [[a.t, a.v], [a.t + a.oi * w, a.v + a.os * a.oi * w], [b.t - b.ii * w, b.v - b.is * b.ii * w], [b.t, b.v]];
  }
  function bz(P, s, j) { var u = 1 - s; return u * u * u * P[0][j] + 3 * u * u * s * P[1][j] + 3 * u * s * s * P[2][j] + s * s * s * P[3][j]; }
  function resolve(P, t) {
    var lo = 0, hi = 1;
    for (var i = 0; i < 30; i++) { var m = (lo + hi) / 2; if (bz(P, m, 0) < t) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  function valorEm(c, t) {
    var K = c.K, n = K.length;
    if (t <= K[0].t) return K[0].v;
    if (t >= K[n - 1].t) return K[n - 1].v;
    for (var i = 0; i < n - 1; i++) {
      if (t <= K[i + 1].t) {
        if (K[i].hold) return K[i].v;
        var P = seg(K, i);
        return bz(P, resolve(P, t), 1);
      }
    }
    return K[n - 1].v;
  }
  var cache = {};
  function pegar(c) {
    if (typeof c !== "string") return normalizar(c);
    if (!cache[c]) {
      var base = CURVAS[c];
      if (!base && c.indexOf("cubic-bezier") === 0) {
        var n = c.replace(/[^\d.,-]/g, "").split(",").map(Number);
        base = deBezier(n[0], n[1], n[2], n[3], 1);
      }
      cache[c] = normalizar(base || CURVAS.easy);
    }
    return cache[c];
  }
  function progresso(c, p) {
    var k = pegar(c), K = k.K, ini = K[0].v, fim = K[K.length - 1].v;
    var v = valorEm(k, K[0].t + Math.max(0, Math.min(1, p)) * (K[K.length - 1].t - K[0].t));
    return fim === ini ? v / 100 : (v - ini) / (fim - ini);
  }
  return { progresso: progresso, nomes: Object.keys(CURVAS) };
})();
