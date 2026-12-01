// Peças de argumento (padrões que se repetiram nos vídeos de clientes, refeitos sem a cara de nenhum):
// Comparacao · Ranking · Mito · Checklist · Medidor · Etapas · Busca
// Todas leem as cores e fontes do tema do cliente (design.json), seguem as curvas de motion.ts
// (passam do ponto e assentam, respiram paradas, saem acelerando) e nunca usam máscara que corte texto.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "raea";
import { FAMILIA, IMPACTO, r } from "../dados";
import { EASE, POP, POP_LEVE, SAIDA, U, blurIn, cascata, clamp, corrente, duracaoCorrente, fadeIn, fadeOut, respira } from "../motion";

type Base = { dur: number; x?: number; y?: number };

const Lugar: React.FC<{ x?: number; y?: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <AbsoluteFill>
    <div style={{ position: "absolute", left: x ?? r.largura / 2, top: y ?? r.faixaY, transform: "translate(-50%, -50%)" }}>{children}</div>
  </AbsoluteFill>
);

const saida = (f: number, dur: number) => ({
  opacity: fadeOut(f, dur, U),
  escala: interpolate(f, [dur - U, dur], [1, 0.9], { ...clamp, easing: SAIDA }),
});

const entra = (f: number, ini: number, dx = 0, dy = 40) => ({
  opacity: fadeIn(f, ini, U),
  filter: `blur(${blurIn(f, ini, U, 8)}px)`,
  transform: `translate(${dx ? corrente(f, [dx, -dx * 0.07, dx * 0.02, 0], U, ini) : 0}px, ${dy ? corrente(f, [dy, -dy * 0.12, dy * 0.04, 0], U, ini) : 0}px)`,
});

const corFundo = () => r.tema.fundo ?? "#111";
const corSobre = () => r.tema.corSobreFundo ?? "#fff";
const borda = "2px solid rgba(255,255,255,0.16)"; // card no fundo da marca não some quando o fundo da tela é da mesma cor

/** Dois lados lado a lado (antes × depois, mito × verdade, eles × nós). O lado `certo` ganha a cor de destaque. */
export const Comparacao: React.FC<Base & { esquerda: { titulo: string; texto?: string }; direita: { titulo: string; texto?: string }; certo?: "esquerda" | "direita"; meio?: string }> = ({ dur, x, y, esquerda, direita, certo = "direita", meio = "×" }) => {
  const f = useCurrentFrame();
  const s = saida(f, dur);
  const lado = (l: { titulo: string; texto?: string }, k: number, ok: boolean) => (
    <div style={{
      width: 440, padding: "40px 36px", borderRadius: 32, boxSizing: "border-box",
      border: ok ? "2px solid transparent" : borda, background: ok ? r.tema.destaque : corFundo(), color: ok ? (r.tema.corSobreDestaque ?? "#000") : corSobre(),
      ...entra(f, k * U, k ? 60 : -60, 0),
    }}>
      <div style={{ fontWeight: 800, fontSize: 56, lineHeight: 1 }}>{l.titulo}</div>
      {l.texto ? <div style={{ fontWeight: 500, fontSize: 36, lineHeight: 1.1, marginTop: 12, opacity: 0.85 }}>{l.texto}</div> : null}
    </div>
  );
  return (
    <Lugar x={x} y={y}>
      <div style={{ display: "flex", alignItems: "center", gap: 28, fontFamily: FAMILIA, opacity: s.opacity, transform: `scale(${s.escala * respira(f, 2 * U)})` }}>
        {lado(esquerda, 0, certo === "esquerda")}
        <div style={{ fontFamily: IMPACTO, fontSize: 90, color: r.tema.destaque, transform: `scale(${corrente(f, POP, U / 2, U / 2)})` }}>{meio}</div>
        {lado(direita, 1, certo === "direita")}
      </div>
    </Lugar>
  );
};

/** Ranking/top N: número grande + item, um por vez nos `tempos` (quadros locais) ou a cada U. */
export const Ranking: React.FC<Base & { itens: string[]; tempos?: number[]; desc?: boolean }> = ({ dur, x, y, itens, tempos, desc }) => {
  const f = useCurrentFrame();
  const s = saida(f, dur);
  return (
    <Lugar x={x} y={y}>
      <div style={{ fontFamily: FAMILIA, color: r.tema.cor, opacity: s.opacity, transform: `scale(${s.escala})`, width: 900 }}>
        {itens.map((it, k) => {
          const ini = tempos?.[k] ?? k * U;
          const n = desc ? itens.length - k : k + 1;
          return (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 28, margin: "14px 0", ...entra(f, ini, -50, 0) }}>
              <span style={{ fontFamily: IMPACTO, fontSize: 110, lineHeight: 1, color: r.tema.destaque, width: 120, textAlign: "right",
                display: "inline-block", transform: `scale(${corrente(f, POP, U / 2, ini)})` }}>{n}</span>
              <span style={{ fontWeight: 700, fontSize: 54, lineHeight: 1.05 }}>{it}</span>
            </div>
          );
        })}
      </div>
    </Lugar>
  );
};

/** Mito riscado: a frase aparece, um traço passa por cima (no `riscaEm`, quadros locais) e a `verdade` entra embaixo. */
export const Mito: React.FC<Base & { mito: string; verdade?: string; riscaEm?: number }> = ({ dur, x, y, mito, verdade, riscaEm }) => {
  const f = useCurrentFrame();
  const s = saida(f, dur);
  const t = riscaEm ?? 2 * U;
  const risco = interpolate(f, [t, t + U], [0, 100], { ...clamp, easing: EASE });
  return (
    <Lugar x={x} y={y}>
      <div style={{ fontFamily: FAMILIA, textAlign: "center", opacity: s.opacity, transform: `scale(${s.escala})`, maxWidth: 1010 }}>
        <div style={{ position: "relative", display: "inline-block", fontWeight: 700, fontSize: Math.min(64, Math.round(1750 / Math.max(1, mito.length))), lineHeight: 1.05, whiteSpace: "nowrap", color: r.tema.cor,
          ...entra(f, 0), opacity: fadeIn(f, 0, U) * interpolate(f, [t, t + U], [1, 0.55], clamp) }}>
          {mito}
          <span style={{ position: "absolute", left: -10, top: "52%", height: 10, borderRadius: 6, width: `calc(${risco}% + 20px)`,
            background: r.tema.destaque, opacity: risco > 0 ? 1 : 0 }} />
        </div>
        {verdade ? (
          <div style={{ fontWeight: 800, fontSize: 76, lineHeight: 1.0, marginTop: 30, color: r.tema.destaque,
            ...entra(f, t + U), transform: `scale(${corrente(f, POP_LEVE, U, t + U)})` }}>{verdade}</div>
        ) : null}
      </div>
    </Lugar>
  );
};

/** Checklist: cada item ganha o ✓ no seu tempo (quadros locais). `nao` = itens que levam ✗ apagado. */
export const Checklist: React.FC<Base & { itens: string[]; tempos?: number[]; nao?: number[] }> = ({ dur, x, y, itens, tempos, nao = [] }) => {
  const f = useCurrentFrame();
  const s = saida(f, dur);
  return (
    <Lugar x={x} y={y}>
      <div style={{ fontFamily: FAMILIA, padding: "40px 48px", borderRadius: 36, border: borda, background: corFundo(), color: corSobre(),
        opacity: fadeIn(f, 0, U) * s.opacity, transform: `scale(${corrente(f, POP_LEVE) * respira(f, duracaoCorrente(4)) * s.escala})` }}>
        {itens.map((it, k) => {
          const ini = tempos?.[k] ?? (k + 1) * U;
          const ruim = nao.includes(k);
          return (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 24, margin: "12px 0", fontWeight: 700, fontSize: 50,
              opacity: fadeIn(f, cascata(k + 1), U) * (ruim ? 0.6 : 1) }}>
              <span style={{ width: 58, height: 58, borderRadius: 16, flex: "none", display: "flex", alignItems: "center", justifyContent: "center",
                background: f >= ini ? (ruim ? "rgba(255,255,255,0.15)" : r.tema.destaque) : "rgba(255,255,255,0.12)",
                color: r.tema.corSobreDestaque ?? "#000", fontSize: 40, fontWeight: 800 }}>
                <span style={{ display: "inline-block", transform: `scale(${corrente(f, POP, U / 2, ini)})` }}>{ruim ? "✗" : "✓"}</span>
              </span>
              <span>{it}</span>
            </div>
          );
        })}
      </div>
    </Lugar>
  );
};

/** Medidor semicircular que enche até `valor` (0–100). Só número confirmado; sem número, use `rotulo` qualitativo. */
export const Medidor: React.FC<Base & { valor: number; rotulo?: string; sufixo?: string; mostrarNumero?: boolean }> = ({ dur, x, y, valor, rotulo, sufixo = "%", mostrarNumero = true }) => {
  const f = useCurrentFrame();
  const s = saida(f, dur);
  const p = interpolate(f, [U / 2, U / 2 + 3 * U], [0, valor / 100], { ...clamp, easing: EASE });
  const R = 220, C = Math.PI * R;
  return (
    <Lugar x={x} y={y}>
      <div style={{ position: "relative", width: 2 * R + 60, textAlign: "center", fontFamily: FAMILIA, opacity: fadeIn(f, 0, U) * s.opacity,
        transform: `scale(${corrente(f, POP_LEVE) * respira(f, duracaoCorrente(4)) * s.escala})` }}>
        <svg width={2 * R + 60} height={R + 60} viewBox={`-30 -30 ${2 * R + 60} ${R + 60}`}>
          <path d={`M0 ${R} A${R} ${R} 0 0 1 ${2 * R} ${R}`} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={44} strokeLinecap="round" />
          <path d={`M0 ${R} A${R} ${R} 0 0 1 ${2 * R} ${R}`} fill="none" stroke={r.tema.destaque} strokeWidth={44} strokeLinecap="round"
            strokeDasharray={`${C * p} ${C}`} />
        </svg>
        {mostrarNumero ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: R * 0.62, fontFamily: IMPACTO, fontSize: 120, color: r.tema.cor,
            fontVariantNumeric: "tabular-nums" }}>{Math.round(p * 100)}{sufixo}</div>
        ) : null}
        {rotulo ? <div style={{ fontWeight: 700, fontSize: 46, color: r.tema.cor, marginTop: 8, ...entra(f, 2 * U) }}>{rotulo}</div> : null}
      </div>
    </Lugar>
  );
};

/** Etapas/linha do tempo: pontos ligados por uma linha que cresce; cada etapa acende no seu tempo (quadros locais). */
export const Etapas: React.FC<Base & { itens: string[]; tempos?: number[] }> = ({ dur, x, y, itens, tempos }) => {
  const f = useCurrentFrame();
  const s = saida(f, dur);
  const ini = (k: number) => tempos?.[k] ?? k * 1.5 * U;
  const alt = 130;
  const ultimo = ini(itens.length - 1);
  const linha = interpolate(f, [0, ultimo + U], [0, (itens.length - 1) * alt], { ...clamp, easing: EASE });
  return (
    <Lugar x={x} y={y}>
      <div style={{ position: "relative", fontFamily: FAMILIA, color: r.tema.cor, opacity: s.opacity, transform: `scale(${s.escala})`, width: 860, height: (itens.length - 1) * alt + 60 }}>
        <div style={{ position: "absolute", left: 28, top: 30, width: 6, height: linha, borderRadius: 3, background: r.tema.destaque }} />
        {itens.map((it, k) => (
          <div key={k} style={{ position: "absolute", left: 0, top: k * alt, display: "flex", alignItems: "center", gap: 30 }}>
            <span style={{ width: 62, height: 62, borderRadius: 999, flex: "none", background: f >= ini(k) ? r.tema.destaque : corFundo(),
              border: `4px solid ${r.tema.destaque}`, boxSizing: "border-box", transform: `scale(${corrente(f, POP, U / 2, ini(k))})`,
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily: IMPACTO, fontSize: 34, color: r.tema.corSobreDestaque ?? "#000" }}>{k + 1}</span>
            <span style={{ fontWeight: 700, fontSize: 50, lineHeight: 1.05, ...entra(f, ini(k), -40, 0) }}>{it}</span>
          </div>
        ))}
      </div>
    </Lugar>
  );
};

/** Barra de busca digitando a pergunta (uma letra a cada `vel` quadros) com cursor piscando. */
export const Busca: React.FC<Base & { texto: string; vel?: number }> = ({ dur, x, y, texto, vel = 1.5 }) => {
  const f = useCurrentFrame();
  const s = saida(f, dur);
  const n = Math.max(0, Math.min(texto.length, Math.floor((f - U) / vel)));
  const cursor = Math.floor(f / 15) % 2 === 0 || n < texto.length;
  return (
    <Lugar x={x} y={y}>
      <div style={{ width: 900, display: "flex", alignItems: "center", gap: 24, padding: "30px 40px", borderRadius: 999, boxSizing: "border-box",
        background: "#fff", color: "#111", fontFamily: FAMILIA, fontWeight: 600, fontSize: 44, boxShadow: "0 18px 50px rgba(0,0,0,0.25)",
        opacity: fadeIn(f, 0, U) * s.opacity, transform: `scale(${corrente(f, POP_LEVE) * s.escala})` }}>
        <svg width={44} height={44} viewBox="0 0 24 24" fill="none" stroke={r.tema.destaque} strokeWidth={3} strokeLinecap="round">
          <circle cx="10" cy="10" r="7" /><path d="M15 15l6 6" />
        </svg>
        <span style={{ whiteSpace: "nowrap", overflow: "visible" }}>{texto.slice(0, n)}<span style={{ opacity: cursor ? 1 : 0, color: r.tema.destaque }}>|</span></span>
      </div>
    </Lugar>
  );
};

export const PECAS2: Record<string, React.FC<any>> = { Comparacao, Ranking, Mito, Checklist, Medidor, Etapas, Busca };
