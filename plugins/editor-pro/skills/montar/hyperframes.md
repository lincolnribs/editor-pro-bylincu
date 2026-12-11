# Motor HyperFrames

O Editor Pro monta tudo no HyperFrames (HTML renderizado em vídeo). Você escreve o `roteiro.json` (e o `extras.js`, se houver peça sob medida); o `ep.py` gera o projeto em `_EDITOR-PRO/hf/` a cada render. Não edite `_EDITOR-PRO/hf/` à mão: é apagado e refeito.

## O que o roteiro faz
- **Imagem:** base com som e punch-in alternado 1,0 ↔ 1,1 a cada corte (`base.trechos`, plano com menos de 20 quadros não troca, deriva leve de 1,5% no plano), `clipes` (montagem sem fala, zoom alternado, `desde`, `mudo`) e `broll` por cima (fade de 4 quadros, `zoom`, `desde`).
- **Textos do roteiro** (`textos`): 7 estilos e 6 entradas, no tempo de cada palavra (o render preenche os tempos). Motor em `hyperframes/textos/motor.js`.
- **Legenda contínua** (opcional): só com o bloco `legenda` no roteiro, um estilo do catálogo por trecho. Não use junto com `textos` que já legendam a fala toda.
- **Fontes:** `tema.fonte` pelo nome do catálogo (`template/media/fontes/catalogo.json`) ou o arquivo do cliente (`arquivoFonte`).
- **Peças** (`pecas`): Pilula, Card, Vidro, Contador, Lista, Fundo, Comparacao, Ranking, Mito, Checklist, Medidor, Etapas, Busca e Movimento (`hyperframes/pecas/`). Sem "respiração" parada (sinal de IA).
- **Transições** (`transicoes`, e `entrada` dos clipes): corte, flash, blur, obturador, zoom, camera, `chicote` (whip pan com borrão só na direção, filtro SVG), `luz` (light leak quente vindo do canto de cima, cobre o corte) e `mergulho` (zoom com bordas borradas e centro nítido), em `hyperframes/camera.js`, sem WebGL. Os blocos de transição do catálogo do HyperFrames (`hyperframes add`) são demos 1920x1080 que puxam GSAP e fontes da internet e misturam duas cenas separadas: não use direto; adapte o visual no `camera.js`.
- **Acabamento** (`acabamento`): grão (textura de ruído), vinheta e deriva. **Fecho** (`fecho`): logo, fade e cartela.

## Legenda contínua
```json
"legenda": {"estilo": "pilula-karaoke", "trechos": [{"de": 8.5, "ate": 14, "estilo": "fundo-na-palavra"}]}
```
`estilo` é o da maior parte do vídeo; `trechos` trocam o estilo num intervalo. Catálogo: `ep.py hf estilos`.

## Peça sob medida (`extras.js`)
Quando nenhuma peça expressa a ideia. Fica em `_EDITOR-PRO/edicao/extras.js` e entra no roteiro como qualquer peça (`{"nome": "LowerThird", "inicio": 0.2, "fim": 3.4, "props": {...}}`). Modelo:
```js
var EP_EXTRAS = {
  LowerThird: function (k) {
    var l = k.lugar();                          // caixa centrada em props.x/props.y (padrão: centro, faixaY), com a saída pronta
    var p = k.el("div", "padding:14px 44px;border-radius:18px;background:" + k.T.destaque, l, k.P.nome);
    k.fade(p, 0, k.U);                          // opacidade 0 -> 1 em U, a partir de 0 s
    k.corrente(p, "scaleX", k.FORMA, 8, 0);     // passa do ponto e assenta (quadros por passo)
    k.tl.fromTo(p, { y: 40 }, { y: 0, duration: k.U, ease: k.CHEGADA, immediateRender: true }, 0);
  },
};
```
- `k.tl` é a timeline GSAP da peça (tempos em segundos locais, `k.DUR` = duração). `k.P` = props, `k.T` = tema (`familia`, `impacto`, `serifa`, `destaque`, `cor`, `fundo`...).
- Ajudantes: `el(tag, css, pai, texto)`, `lugar()`, `fade`, `desfoca(el, t0, dur, px)`, `entra(el, t0, dx, dy)`, `corrente(el, prop, valores, quadros, t0)`, `grao(pai, força)`. Curvas `EASE`, `SOFT`, `SAIDA`, `CHEGADA`; cadeias `POP`, `POP_LEVE`, `FORMA`; `U` (8 quadros) e `F` (1 quadro) em segundos.
- **Vídeo dentro da peça:** ponha `props.video` (ou `props.arquivo` .mp4, caminho em `media/`; `desde` corta o início). Ele chega pronto em `k.video` (uma caixa com o vídeo dentro): mova essa caixa para dentro da peça e anime a caixa, nunca o vídeo.
- Regras: tudo pela timeline (nada de `Date.now`, `setTimeout`, `Math.random`); sem `visibility`/`display` animados (use opacidade); sem filtro CSS em vídeo; entrada e saída diferentes; nada sobre o rosto nem sobre a faixa da legenda.
- Guarde a peça no kit do cliente (`<cliente>/kit-codigo/`) para o próximo vídeo.

## Vidro (glassmorphism)
Quando o usuário pedir "vidro", "glass" ou "glassmorphism", use a peça `Vidro` (props: `titulo`, `texto`, `largura`, `altura`, `x`, `y`, `tamanho`, `escala` = multiplicador das medidas, padrão 3; `vidro` = opacidade do branco, padrão 0.1; `brilho` = força do brilho interno, padrão 1; `cor` do texto). Ela precisa de imagem atrás (base, clipe ou B-roll): o desfoque é do que está por baixo, e funciona no render do HyperFrames sobre vídeo. Brilho interno 1 deixa o vidro leitoso (é a receita); sobre fundo escuro, `brilho` 0.3–0.5 deixa mais transparente.

Receita original (CSS do autor, medidas de tela; a peça multiplica por `escala` para 1080x1920). Em peça sob medida, copie assim:
```css
.glass-card {
  width: 240px; height: 360px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.5),
    inset 0 -1px 0 rgba(255, 255, 255, 0.1), inset 0 0 20px 10px rgba(255, 255, 255, 1);
  position: relative; overflow: hidden;
}
.glass-card::before { /* filete de luz no topo */
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent);
}
.glass-card::after { /* filete de luz na lateral esquerda */
  content: ''; position: absolute; top: 0; left: 0; width: 1px; height: 100%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.8), transparent, rgba(255, 255, 255, 0.3));
}
```
No `extras.js` não há `::before`/`::after`: crie dois `k.el("div", ...)` filhos com o mesmo CSS (é o que a peça faz). Anime a caixa (opacidade, `y`, `scale`), nunca o `backdrop-filter`.

## Como conferir
1. `ep.py hf <pasta> --checar` monta `_EDITOR-PRO/hf/` e roda o check (0 erro). Avisos de borda do TikTok/Shorts, rosto e contraste: olhe o quadro antes de mexer (o check mede no meio das animações).
2. `ep.py render <pasta> --previa` (imagem + mixagem; SFX e trilha do roteiro). Final: sem `--previa`.
3. Conferência visual pelo agente `conferente` (`../editar/revisao.md`).

## Escolha e rotação dos estilos
- 1 estilo-base (no máximo metade do vídeo), 1 ou 2 de apoio em trechos, nunca o mesmo estilo em dois trechos seguidos.
- O estilo-base muda em relação aos 2 últimos vídeos do cliente (`ep.py historico`).
- `subida-em-cascata` é para frase de impacto curta (até 6 palavras), nunca para o vídeo inteiro.
- Roupa ou fundo claro atrás da legenda: prefira `pilula-karaoke` ou `peso-que-muda` (têm fundo próprio).

## Sinais de "vídeo feito por IA" (evitar)
- Tudo entrando do mesmo jeito (fade + sobe e assenta) do começo ao fim.
- Blur em todo texto; neon, brilho e gradiente roxo-azul por padrão.
- Título que continua se mexendo depois de pousar (deriva, "respiração").
- Legenda em toda fala, sem respiro; letra por letra em frase longa.
- Entrada e saída espelhadas.

## Regras do motor
- Versão fixa do HyperFrames (`hf.py`, `VERSAO`); telemetria sempre desligada.
- Legenda com a borda de baixo a 672 px do fim do quadro, 90 px da esquerda e 160 px da direita (barra de botões).
- Não edite `_EDITOR-PRO/hf/` à mão: ele é refeito a cada `ep.py hf`. Ajuste o roteiro ou o estilo em `hyperframes/estilos/`.
