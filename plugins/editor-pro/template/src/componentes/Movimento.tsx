// Movimento: anima um texto, imagem ou forma por uma sequência de poses, cada passo com a sua curva de velocidade
// (catálogo em ../curvas.ts). É a peça para os "modelos de animação" sem escrever código: tudo vem do roteiro.
//   {"nome": "Movimento", "inicio": 2, "fim": 5, "props": {
//     "texto": "R$ 0", "de": {"x": -300, "opacidade": 0},
//     "passos": [{"ate": {"x": 540, "opacidade": 1}, "dur": 0.8, "curva": "freio"},
//                {"ate": {"escala": 1.15}, "dur": 0.4, "curva": "passa_volta"}]}}
// Pose: x, y (px, centro), escala, rot (graus), opacidade, blur (px). O que não muda, herda do passo anterior.
// Sem `passos`, usa `ate` + `curva` + `tempo` (s). `rastro: true` liga o desfoque de movimento pela velocidade.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "raea";
import { FAMILIA, IMPACTO, r } from "../dados";
import { U, fadeOut } from "../motion";
import { progresso } from "../curvas";

type Pose = { x?: number; y?: number; escala?: number; rot?: number; opacidade?: number; blur?: number };
type Passo = { ate: Pose; dur?: number; curva?: string; espera?: number };
type Props = {
  dur: number;
  texto?: string; imagem?: string; forma?: "circulo" | "pilula" | "barra";
  tamanho?: number; cor?: string; fundo?: string; largura?: number; impacto?: boolean;
  de?: Pose; ate?: Pose; curva?: string; tempo?: number; passos?: Passo[]; atraso?: number;
  rastro?: boolean; sai?: boolean;
};

const BASE: Required<Pose> = { x: 540, y: 960, escala: 1, rot: 0, opacidade: 1, blur: 0 };
const CHAVES = Object.keys(BASE) as (keyof Pose)[];

function poseEm(f: number, de: Required<Pose>, passos: Passo[], fps: number, atraso: number): Required<Pose> {
  let atual = { ...de };
  let t = atraso * fps;
  for (const p of passos) {
    t += (p.espera ?? 0) * fps;
    const d = Math.max(1, (p.dur ?? 0.8) * fps);
    const alvo = { ...atual, ...p.ate } as Required<Pose>;
    if (f < t) return atual;
    if (f < t + d) {
      const k = progresso(p.curva ?? "pico", (f - t) / d);
      const out = { ...atual };
      CHAVES.forEach((c) => { out[c] = atual[c] + (alvo[c] - atual[c]) * k; });
      // opacidade e escala não podem passar dos limites físicos nas curvas que voltam
      out.opacidade = Math.max(0, Math.min(1, out.opacidade));
      out.escala = Math.max(0, out.escala);
      return out;
    }
    atual = alvo;
    t += d;
  }
  return atual;
}

export const Movimento: React.FC<Props> = (p) => {
  const f = useCurrentFrame();
  const fps = r.fps ?? 30;
  const de = { ...BASE, y: r.faixaY ?? BASE.y, ...(p.de ?? {}) };
  const passos = p.passos ?? [{ ate: p.ate ?? {}, curva: p.curva, dur: p.tempo ?? 0.8 }];
  const atraso = p.atraso ?? 0;
  const s = poseEm(f, de, passos, fps, atraso);
  let blur = s.blur;
  if (p.rastro) {
    const a = poseEm(f - 1, de, passos, fps, atraso);
    blur += Math.min(14, Math.hypot(s.x - a.x, s.y - a.y) * 0.12);
  }
  const op = s.opacidade * (p.sai === false ? 1 : fadeOut(f, p.dur, U));
  const cor = p.cor ?? r.tema.cor ?? "#fff";
  const tam = p.tamanho ?? r.tema.tamanho ?? 96;
  let corpo: React.ReactNode;
  if (p.imagem) corpo = <img src={p.imagem} style={{ width: p.largura ?? 400, display: "block" }} />;
  else if (p.forma) {
    const w = p.largura ?? (p.forma === "barra" ? 600 : tam * 2);
    const h = p.forma === "barra" ? tam * 0.3 : p.forma === "pilula" ? tam : w;
    corpo = <div style={{ width: w, height: h, borderRadius: p.forma === "barra" ? h / 2 : 9999, background: p.fundo ?? r.tema.destaque }} />;
  } else
    corpo = (
      <div style={{ fontFamily: p.impacto ? IMPACTO : FAMILIA, fontWeight: r.tema.peso ?? 800, fontSize: tam, color: cor, whiteSpace: "nowrap", lineHeight: 1.05,
        ...(p.fundo ? { background: p.fundo, padding: `${tam * 0.18}px ${tam * 0.4}px`, borderRadius: tam * 0.3 } : {}) }}>
        {p.texto}
      </div>
    );
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: s.x, top: s.y, opacity: op, filter: blur > 0.2 ? `blur(${blur}px)` : undefined,
        transform: `translate(-50%, -50%) scale(${s.escala}) rotate(${s.rot}deg)` }}>
        {corpo}
      </div>
    </AbsoluteFill>
  );
};
