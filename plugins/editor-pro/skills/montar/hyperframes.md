# Motor HyperFrames (em teste)

Ler só quando o vídeo for montado no HyperFrames (pedido do usuário ou `motor: hyperframes` no projeto). O raea continua sendo o padrão até o HyperFrames cobrir peças, transições e fechos.

## O que ele faz hoje
- Vídeo base com som + **legenda contínua** a partir da transcrição da base, um estilo do catálogo por trecho.
- Ainda não faz: peças, transições, fechos, punch-in, B-roll. Para esses, use o raea.

## Como usar
1. Base pronta (`media/base.mp4`) e transcrita (`ep.py transcrever <pasta> _EDITOR-PRO/edicao/media/base.mp4`).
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
