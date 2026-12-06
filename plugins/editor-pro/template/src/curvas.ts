// Curvas de velocidade no modelo do After Effects (gráfico de velocidade): cada chave tem
// velocidade (%/s) e influência (0–1) de entrada e de saída. Portado do "Editor de Curvas" do Lincu.
// Uso:
//   anima(f, ini, dur, de, ate, "pico")            → valor no quadro f
//   interpolate(f, [a, b], [x, y], { ...clamp, easing: curva("freio") })
//   progresso("dois_picos", p)                      → 0..1 (pode passar de 1 nas curvas que voltam)
// Tempo da curva é esticado para a duração pedida: o desenho da velocidade se mantém.

export type Chave = {
  t: number; v: number; // tempo (s) e valor (%) dentro da curva
  is: number; ii: number; os: number; oi: number; // velocidade %/s e influência 0–1 (entrada / saída)
  tipo?: "bezier" | "linear" | "auto";
  hold?: boolean; // segura o valor até a próxima chave
};
export type Curva = { D: number; K: Chave[] };

const ch = (t: number, v: number, is: number, ii: number, os: number, oi: number): Chave => ({ t, v, is, ii, os, oi });

/** cubic-bezier(x1,y1,x2,y2) → duas chaves com velocidade e influência. */
export function deBezier(x1: number, y1: number, x2: number, y2: number, d = 1): Curva {
  const a = Math.max(x1, 0.02), b = Math.max(1 - x2, 0.02);
  return { D: d, K: [ch(0, 0, 0, 0, (y1 * 100) / (a * d), a), ch(d, 100, ((1 - y2) * 100) / (b * d), b, 0, 0)] };
}
function picos(n: number, d: number): Curva {
  const K: Chave[] = [];
  for (let i = 0; i <= n; i++) K.push(ch((i * d) / n, (i * 100) / n, 0, i > 0 ? 0.85 : 0, 0, i < n ? 0.825 : 0));
  return { D: d, K };
}

/** Catálogo. Nome → curva. Grupos: da casa, clássicas, várias chaves. */
export const CURVAS: Record<string, Curva> = {
  // Da casa
  pico: deBezier(0.825, 0, 0.15, 1, 3), // arranca devagar, pico forte no meio, freia longo
  pico_suave: deBezier(0.695, 0, 0.29, 1, 2),
  arranque: deBezier(1, 0, 0.75, 1, 3), // arranque tardio: segura e dispara no fim
  freio: deBezier(0.35, 0, 0, 1, 3), // freio longo: sai rápido e desliza até parar
  geo: deBezier(0.37, 0, 0.33, 0.98, 1.8), // "Geo All Day"
  // Clássicas
  easy: deBezier(1 / 3, 0, 2 / 3, 1, 3), // Easy Ease (F9)
  suave: deBezier(0.4, 0, 0.2, 1, 3),
  ease_in: deBezier(0.42, 0, 1, 1, 3),
  ease_out: deBezier(0, 0, 0.58, 1, 3),
  estalo: deBezier(0.16, 1, 0.3, 1, 3), // chega de uma vez e assenta
  passa_volta: deBezier(0.34, 1.56, 0.64, 1, 3), // passa do ponto e volta
  linear: { D: 3, K: [ch(0, 0, 0, 0, 100 / 3, 1 / 3), ch(3, 100, 100 / 3, 1 / 3, 0, 0)] },
  // Várias chaves
  avanca_respira: { D: 6, K: [ch(0, 0, 0, 0, 0, 0.4), ch(3, 55, 12.5, 0.4, 12.5, 0.4), ch(6, 100, 0, 0.6, 0, 0)] },
  dois_picos: picos(2, 7),
  tres_picos: picos(3, 10),
  segura_meio: { D: 6, K: [ch(0, 0, 0, 0, 0, 0.825), ch(2.5, 50, 0, 0.85, 0, 0.4), ch(3.5, 50, 0, 0.4, 0, 0.825), ch(6, 100, 0, 0.85, 0, 0)] },
  freia_deriva: { D: 5, K: [ch(0, 0, 0, 0, 0, 0.7), ch(2.2, 80, 8, 0.5, 8, 0.5), ch(5, 100, 0, 0.45, 0, 0)] },
};

/** Acerta chaves lineares e Auto Bézier (igual ao AE) e zera as pontas. */
export function normalizar(c: Curva): Curva {
  const K = c.K.map((k) => ({ ...k }));
  K.forEach((k, i) => {
    const p = K[i - 1], x = K[i + 1];
    if (k.tipo === "linear") {
      if (p) { k.is = (k.v - p.v) / (k.t - p.t); k.ii = 1 / 6; }
      if (x) { k.os = (x.v - k.v) / (x.t - k.t); k.oi = 1 / 6; }
    } else if (k.tipo === "auto") {
      let s = 0;
      if (p && x) s = (k.v - p.v) * (x.v - k.v) <= 0 ? 0 : (x.v - p.v) / (x.t - p.t);
      else if (x) s = (x.v - k.v) / (x.t - k.t);
      else if (p) s = (k.v - p.v) / (k.t - p.t);
      k.is = k.os = s; k.ii = k.oi = 1 / 6;
    }
  });
  const n = K.length;
  K[0].is = 0; K[0].ii = 0; K[n - 1].os = 0; K[n - 1].oi = 0; K[n - 1].hold = false;
  return { D: c.D, K };
}

type P = [number, number][];
const seg = (K: Chave[], i: number): P => {
  const a = K[i], b = K[i + 1], w = b.t - a.t;
  return [[a.t, a.v], [a.t + a.oi * w, a.v + a.os * a.oi * w], [b.t - b.ii * w, b.v - b.is * b.ii * w], [b.t, b.v]];
};
const bz = (P: P, s: number, j: 0 | 1) => {
  const u = 1 - s;
  return u * u * u * P[0][j] + 3 * u * u * s * P[1][j] + 3 * u * s * s * P[2][j] + s * s * s * P[3][j];
};
const resolve = (P: P, t: number) => {
  let lo = 0, hi = 1;
  for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (bz(P, m, 0) < t) lo = m; else hi = m; }
  return (lo + hi) / 2;
};

/** Valor (%) da curva no tempo t (s, dentro de 0..D). */
export function valorEm(c: Curva, t: number): number {
  const K = c.K, n = K.length;
  if (t <= K[0].t) return K[0].v;
  if (t >= K[n - 1].t) return K[n - 1].v;
  for (let i = 0; i < n - 1; i++) {
    if (t <= K[i + 1].t) {
      if (K[i].hold) return K[i].v;
      const P = seg(K, i);
      return bz(P, resolve(P, t), 1);
    }
  }
  return K[n - 1].v;
}

const cache = new Map<string, Curva>();
const pegar = (c: string | Curva): Curva => {
  if (typeof c !== "string") return normalizar(c);
  let x = cache.get(c);
  if (!x) {
    const base = CURVAS[c] ?? (c.startsWith("cubic-bezier") ? bezierDeTexto(c) : CURVAS.easy);
    x = normalizar(base);
    cache.set(c, x);
  }
  return x;
};
function bezierDeTexto(s: string): Curva {
  const n = s.replace(/[^\d.,-]/g, "").split(",").map(Number);
  return deBezier(n[0], n[1], n[2], n[3], 1);
}

/** Progresso 0..1 da curva em p (0..1). Aceita nome do catálogo, "cubic-bezier(...)" ou uma curva própria. */
export function progresso(c: string | Curva, p: number): number {
  const k = pegar(c), K = k.K;
  const ini = K[0].v, fim = K[K.length - 1].v;
  const v = valorEm(k, K[0].t + Math.max(0, Math.min(1, p)) * (K[K.length - 1].t - K[0].t));
  return fim === ini ? v / 100 : (v - ini) / (fim - ini);
}

/** Função de easing para o `interpolate` do raea. */
export const curva = (c: string | Curva) => (x: number) => progresso(c, x);

/** Anima de `de` até `ate` entre os quadros ini e ini+dur com a curva escolhida. */
export function anima(f: number, ini: number, dur: number, de: number, ate: number, c: string | Curva = "pico"): number {
  if (f <= ini) return de;
  if (f >= ini + dur) return ate;
  return de + (ate - de) * progresso(c, (f - ini) / dur); // sem clamp: "passa_volta" e "estalo" passam do ponto
}
