# Motor HyperFrames (em teste)

Ler só quando o vídeo for montado no HyperFrames (pedido do usuário ou `motor: hyperframes` no projeto). O raea continua sendo o padrão até o HyperFrames cobrir peças, transições e fechos.

## O que ele faz hoje
- **Imagem:** base com som e punch-in alternado 1,0 ↔ 1,1 a cada corte (`base.trechos`, plano com menos de 20 quadros não troca, deriva leve de 1,5% no plano), `clipes` (montagem sem fala, zoom alternado, `desde`, `mudo`) e `broll` por cima (fade de 4 quadros, `zoom`, `desde`). Mesmos campos do roteiro do raea.
- **Textos do roteiro** (`textos`): os mesmos 7 estilos e 6 entradas do raea, no tempo de cada palavra (o `ep.py hf` preenche os tempos como o `ep.py tempos`). Motor em `hyperframes/textos/motor.js`.
- **Legenda contínua** (opcional): só com o bloco `legenda` no roteiro, um estilo do catálogo por trecho. Não use junto com `textos` que já legendam a fala toda.
- **Fontes:** `tema.fonte` pelo nome do catálogo (`template/media/fontes/catalogo.json`) ou o arquivo do cliente.
- **Peças** (`pecas`): Pilula, Card, Contador, Lista, Fundo, Comparacao, Ranking, Mito, Checklist, Medidor, Etapas, Busca e Movimento (com as curvas de `curvas.md`), mesmas props do raea (`hyperframes/pecas/`). Sem a "respiração" parada do raea (sinal de IA).
- **Transições** (`transicoes`, e `entrada` dos clipes): corte, flash, blur, obturador, zoom e camera, quadro a quadro como no raea (`hyperframes/camera.js`). A **luz (light leak) saiu**: vira corte, com aviso.
- **Acabamento** (`acabamento`): grão (textura de ruído, sem filtro), vinheta e deriva. **Fecho** (`fecho`): logo, fade e cartela.
- Ainda não faz: peças sob medida do cliente (`extras.tsx`); peça sem versão HyperFrames fica fora do vídeo, com aviso.

## Como usar
1. Base pronta (`media/base.mp4`, com `base.trechos` do `base.cortes.json`) e transcrita (`ep.py transcrever <pasta> _EDITOR-PRO/edicao/media/base.mp4`).
2. No `roteiro.json`, o bloco `legenda`:
   ```json
   "legenda": {"estilo": "pilula-karaoke", "trechos": [{"de": 8.5, "ate": 14, "estilo": "fundo-na-palavra"}]}
   ```
   `estilo` é o da maior parte do vídeo; `trechos` trocam o estilo num intervalo. Catálogo: `ep.py hf estilos`.
3. `ep.py hf <pasta> --checar`: monta `_EDITOR-PRO/hf/` e roda o check (0 erro). Avisos de borda do TikTok/Shorts e de contraste: olhe o quadro antes de mexer.
4. Prévia: `ep.py hf <pasta> --render --previa` (imagem no HyperFrames + mixagem de sempre: SFX e trilha do roteiro). Final: sem `--previa`.
5. Conferência visual como no raea (agente `conferente`, `revisao.md`).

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
