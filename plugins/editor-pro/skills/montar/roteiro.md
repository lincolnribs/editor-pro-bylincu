# roteiro.json (campos)

Arquivo `_EDITOR-PRO/edicao/roteiro.json`. Tempos em **segundos** na linha do tempo final. Arquivos com caminho relativo a `media/`. Peças sob medida: `hyperframes.md`.

**Textos não levam tempo:** escreva `texto`, `estilo`, `entrada`, `destaque`. O `ep.py render` (ou `ep.py tempos`) acha a frase na fala da base e preenche `inicio`, `tempos` e `fim`. Frase repetida: `"perto": <segundo>`.

```json
{
  "fps": 30, "largura": 1080, "altura": 1920, "duracao": 24.5,
  "tema": {"fonte": "Montserrat", "peso": 800, "cor": "#FFFFFF", "destaque": "#C6FF34",
           "fundo": "#111111", "corSobreFundo": "#FFFFFF", "tamanho": 96, "tamanhoLegenda": 48, "sombra": false,
           "arquivoFonte": "fontes/Cliente.ttf", "fonteImpacto": "Cliente Condensed", "arquivoFonteImpacto": "fontes/Cond.ttf"},
  "faixaY": 1120,
  "rosto": {"x": 50, "y": 33},
  "base": {"arquivo": "base.mp4", "trechos": [/* base.cortes.json */], "punchIn": true},
  "clipes": [{"arquivo": "reel/c01.mp4", "inicio": 0, "fim": 2.2, "entrada": "flash", "zoom": [1, 1.06], "mudo": true}],
  "broll": [{"arquivo": "midia/obra.mp4", "inicio": 5.2, "fim": 7.8, "desde": 1.0}],
  "transicoes": [{"t": 5.2, "tipo": "luz"}, {"t": 9.0, "tipo": "chicote", "direcao": "esquerda"}, {"t": 14.1, "tipo": "mergulho", "forca": 0.8}],
  "textos": [{"texto": "Isso muda | tudo no seu negócio", "estilo": "hierarquia", "entrada": "corte", "destaque": ["tudo"]}],
  "cor": {"preset": "bright-pop", "intensidade": 0.6, "grao": 0.12, "vinheta": 0.12},
  "pecas": [{"nome": "Contador", "inicio": 10.4, "fim": 13.6, "props": {"ate": 1200, "prefixo": "+", "y": 1100}}],
  "fecho": {"tipo": "logo", "inicio": 22.0, "logo": "marca/logo.png", "largura": 520},
  "acabamento": {"grao": 0.05, "vinheta": 0.2, "deriva": true},
  "sfx": [{"t": 5.2, "arquivo": "sfx/whoosh-01.mp3"}],
  "trilha": {"arquivo": "trilha.mp3", "volume": 0.12}
}
```

- **tema:** do perfil do cliente. Fonte do cliente: copie para `media/fontes/` (Montserrat, Anton e Instrument Serif já vêm). Lettering 80–110 px, legenda 40–52.
- **faixaY:** linha da faixa de texto, abaixo do queixo ou acima da cabeça (mapa: `ep.py folha <take> --em <s> --grade`). O template mantém dentro das margens. **rosto:** centro do rosto em %, origem do punch-in.
- **base:** talking head/narrado: `base.mp4` + `trechos` = o conteúdo do `base.cortes.json`. `punchIn: false` para legenda ou narrado. **Punch por intenção:** níveis `neutro` 1.0 · `leve` 1.07 · `enfase` 1.16 · `impacto` 1.27, alternando `base.punch.padrao` (padrão `["leve","enfase"]`); `base.punch.enquadrar` (1.1–1.25) aperta tudo quando a pessoa está pequena no bruto; `base.punchEm: [{"t": 12.4, "nivel": "impacto"}]` dá um punch visível (5 quadros, expo) na palavra-gatilho. Origem do zoom = `rosto` {x, y} em %.
- **cor:** estilo de cor do motor aplicado na base, nos clipes e no B-roll (o texto e as peças não mudam): `{"preset", "intensidade" 0.4–0.8, "grao" 0.08–0.2, "vinheta" 0.1–0.2, "ajuste": {exposure, contrast, temperature, saturation...}}`. Presets: `bright-pop` (varejo, evento, fitness) · `food-pop` (comida) · `clean-studio` (consultório, escritório) · `skin-soft` (rosto em destaque, estética) · `warm-daylight` (externa, imobiliário) · `muted-editorial` (autoridade, premium) · `deep-contrast` (automotivo, noite) · `mono-clean`/`mono-fade` (P&B pontual) · `vintage-wash`, `home-movie-8mm` (memória). Um por cliente, gravado no `perfil-edicao.md`. Compare no quadro: `npx hyperframes grade-compare --for <quadro.png> --grades <arquivo.json>`. Com `cor.grao`, o grão vai no vídeo e o `acabamento.grao` (imagem repetida) é ignorado.
- **clipes:** montagem sem fala; `entrada` vira transição no início do clipe. Sem buraco entre clipes.
- **textos:** `estilo` (`linha` · `karaoke` · `palavra` · `hierarquia` · `marca-texto` · `caixa` · `lateral` + `lado`) e `entrada` vêm do plano, cena a cena: não preencha com padrão. `caixaAlta: true` quando o caminho pedir. `texto` com ` | ` para quebrar linha (sem viúva; em `palavra` cada ` | ` é um bloco que troca o anterior; em `hierarquia` o destaque fica gigante). `tempos` só se quiser forçar (o script preenche). `tipo`: `lettering` | `legenda` | `impacto`. `centro: true` centraliza na tela. `y` muda a faixa só daquele texto.
- **acabamento:** só se a direção pediu. `grao` 0–0,12, `vinheta` 0–0,4 (neutra), `deriva` true. `tema.adiantar`: quadros que o texto entra antes da fala (padrão 3). `destaqueFonte` por texto: `serifa` | `impacto`.
- **pecas:** `Fundo` {cor, brilho, grao, desfocar, tinta} (tela de motion viva; primeiro da lista; `desfocar: 28` = a imagem de baixo desfocada e escurecida, para telas de cards sem cara de slide) · `Pilula` {texto, x, y, cor} · `Card` {titulo, texto, x, y, largura} · `Vidro` {titulo, texto, x, y, largura, brilho} (glassmorphism sobre vídeo) · `Contador` {de, ate, prefixo, sufixo, y} · `Lista` {itens, tempos, x, y} · `Movimento` {texto|imagem|forma, de, passos:[{ate, dur, curva, espera}], atraso, rastro} (anima qualquer coisa com as curvas de velocidade: catálogo e modelos em `curvas.md`) · ou o nome de uma peça do `extras.js`. Início e fim em múltiplos de 4 quadros quando der (0,133 s).
  Argumento: `Comparacao` {esquerda:{titulo,texto}, direita:{titulo,texto}, certo, meio} · `Ranking` {itens, tempos, desc} · `Mito` {mito, verdade, riscaEm} · `Checklist` {itens, tempos, nao} · `Medidor` {valor, rotulo, sufixo, mostrarNumero} · `Etapas` {itens, tempos} · `Busca` {texto, vel}. `tempos`/`riscaEm` em quadros locais da peça; todas aceitam x, y.
- **sfx:** só `t` (o momento da ação) e `arquivo`. O `ep.py mixar` mede o pico e o nível de cada som sozinho; `volume` 0.5 = padrão, 1 = +6 dB. SFX e trilha não passam pelo motor (mixados por FFmpeg depois da imagem).
- **trilha:** volume medido (`ep.py medir trilha.mp3 --ganho <volume>` ≈ -24 LUFS sob voz a -14). Fade automático; sobe sozinha nos respiros da voz. Trocas de trilha, pausas de efeito e ajustes finos: formato completo na etapa `som`.
