# Regras comuns do Editor Pro

Lidas uma vez por sessão por todas as etapas. Depois delas, leia `~/.editor-pro/regras-locais.md` se existir (regras do usuário; valem por cima destas).

## 0. Onde fica cada coisa
- **Plugin** (`EP` = pasta dois níveis acima desta skill): `scripts/ep.py` (todos os comandos), `hyperframes/` (motor: legendas, textos, peças, câmera), `template/` (roteiro vazio, fontes e exemplos), `sfx/` (biblioteca), `skills/editar/` (estas regras, `estudo.md`, `repertorio.md`, `bancos.md` e `sinais-de-ia.md` do diretor, `motion.md`, `complementos.md`, `formatos/`), `agents/` (`diretor`: conceito, crítica do mapa e revisão como espectador; `conferente`: conferência técnica da prévia).
- **Config local** `~/.editor-pro/config.json` (`ep.py config`): `clientes` = pasta com uma subpasta por cliente. Nada de cliente vai para o plugin.
- **Cliente:** `<clientes>/<Cliente>/` com `design.json` (identidade: cores, fontes, tamanhos, zonas proibidas, logo; o `ep.py projeto` aplica sozinho, zero token; `ep.py marca <pasta>` cria o modelo), `perfil-edicao.md` (gosto: ritmo, trilha, estilo), kit (`kit-codigo/`, logo, fontes) e `Finalizados/`. Identidade de um cliente nunca vai para outro.
- **Vídeo:** `<clientes>/<Cliente>/videos/AAAA-MM-DD_tema/` com `_EDITOR-PRO/` dentro (tudo o que a IA gera; projetos antigos em `_CLAUDE/` continuam funcionando). Brutos ficam onde estão: só se aponta para eles. Sem pasta de clientes: `_EDITOR-PRO/` ao lado dos brutos.
- Comando: `python "<EP>/scripts/ep.py" <comando>`. Sem argumentos mostra a ajuda.

## 1. Conversa e segurança
- Português, frases curtas. O usuário não é desenvolvedor.
- Nunca mover, renomear ou apagar brutos nem arquivos do cliente. Apagar = mover para `_EDITOR-PRO/_lixo/`.
- **Uma só versão:** alterações sobrescrevem a prévia (`_EDITOR-PRO/previa.mp4`) e a entrega (`Finalizados/AAAA-MM-DD_tema.mp4`). Nada de `_v02`.
- Instalar programa ou baixar arquivo: dizer o quê e esperar o "sim". Junte tudo no pedido de aprovação do plano (trilha, Python dos efeitos) para não parar duas vezes.

## 2. Fluxo, estado e memória
- Etapas: preparar → plano → montar → som → entregar, todas na mesma conversa (o contexto do cliente e do que foi aprovado não se perde).
- **Só duas paradas para o usuário:** (1) o **plano**, numa mensagem só (direção, cenas, trilha, módulos de motion, o que foi assumido do briefing); (2) a **prévia com som**. Entre elas tudo encadeia sozinho: preparar segue direto para o plano; aprovado o plano, montar e som rodam em sequência; aprovada a prévia, o entregar renderiza e entrega. Pergunta no meio do caminho só se faltar algo sem o qual o vídeo sai errado (CTA de um anúncio, bruto ilegível); o resto se decide, se diz em uma linha e o usuário corrige se quiser. O ser humano é preguiçoso: decida por ele e mostre o porquê.
- Estado em `_EDITOR-PRO/projeto.json`, lido e mudado só pelo `ep.py` (`status`, `ver`, `set`, `etapa`, `pendencia`, `resolver`).
- **Memória travada: `_EDITOR-PRO/decisoes.md`** (no máximo 25 linhas): o que já foi decidido e não pode ser desfeito (áreas proibidas para texto, estilo aprovado, trilha escolhida, pedidos do usuário que valem até o fim). Toda etapa lê primeiro e nunca desfaz nada listado ali. É isso que garante que nada se perde entre as etapas.
- Cada etapa parte da anterior. Se algo aprovado mudar depois, refazer o que for preciso e avisar em uma linha.
- **Ponto salvo:** revisões aplicadas + arquivo gerado. Aí `ep.py etapa <pasta> <etapa>=concluido`, dizer quantos aprendizados ficaram anotados e seguir para a próxima etapa nesta mesma conversa (nunca sugerir `/clear`). Nenhum pedido pode ficar sem aplicar nem anotar (`ep.py pendencia`).

## 3. Economia de tokens (meta: cada etapa ≤ 30–40 mil)
- O Claude decide sobre texto; o `ep.py` calcula (tempos, cor, LUFS, render, conferência) e devolve poucas linhas.
- Transcrição: ler o `.txt` por frase, nunca o JSON. Volume: `ep.py medir`, nunca ebur128 cru. Render: `ep.py render`, nunca o log.
- Imagens: no máximo uma folha por take e uma da prévia. Quadro isolado só com dúvida real.
- Render e tarefas longas em segundo plano.
- Modelo sugerido: Sonnet em preparar, som e entregar; Opus em plano e montar.
- Motor: HyperFrames (HTML renderizado em vídeo, versão fixa pelo npx, telemetria desligada). O `ep.py` gera `_EDITOR-PRO/hf/` a partir do `roteiro.json` a cada render e devolve poucas linhas; os logs ficam em `_EDITOR-PRO/hf/`. Nunca ligue conta HeyGen nem use recurso pago do HyperFrames sem a pessoa pedir. Peça sob medida: `../montar/hyperframes.md`.
- **Subagente:** inspeção de imagens, limpeza de voz, render e testes de comando vão para um subagente quando a ferramenta tiver (volta só um resumo de 3–5 linhas + caminhos). Sem subagente, rode direto e nunca cole log longo no chat.

## 4. Gosto separado do ofício
- Ofício (vale para qualquer vídeo) está nas etapas e em `motion.md`. Gosto do cliente está no `perfil-edicao.md`: quando ele diz outra coisa, vale o perfil.
- **Nada genérico:** toda escolha criativa tem um porquê ligado à fala. O plano traz **uma direção decidida** (a melhor das que o diretor pensou), com o porquê e uma alternativa em uma linha; 3 caminhos só se o usuário pedir opções (`../plano/direcao.md`).
- **Variar entre vídeos:** `ep.py historico <pasta>` mostra o que os últimos vídeos do cliente usaram (direção, texto, transições, trilha); o próximo muda pelo menos a linguagem do texto e o momento-assinatura. Regras técnicas (margens, volume, sincronia) são firmes.

## 5. Acabamento (vale para todo vídeo)
- **Margens do Reels:** sem texto nos 220 px de cima, 672 de baixo (acima da descrição e dos botões do Reels) e 35 dos lados.
- **Rosto livre:** nenhum texto ou card sobre o rosto (mapear com `ep.py folha --em <s> --grade`).
- **Texto:** nunca cortar acento nem letra; palavra a palavra no tempo da fala, **sem desfoque** (entradas `corte`, `pop`, `mascara`, `tracking`; `blur` só quando o clima pede, no máximo 1 a cada 4 textos); lettering e legenda na MESMA faixa; entrelinha curta (legenda ≤ 1,06); espaço entre palavras justo; **sem viúva** (nenhuma linha com uma palavra só: linha de cima mais curta).
- **Padrões que denunciam edição automática** (vistos num teste cego contra um editor humano; cada um é erro):
  1. **Pessoa pequena no quadro:** em talking head o rosto ocupa pelo menos ~1/4 da largura e os olhos ficam perto do terço de cima. Bruto aberto: `base.punch.enquadrar` 1.1–1.25 e punch por intenção (`leve`/`enfase` alternados, `impacto` na palavra-gatilho com `base.punchEm`).
  2. **Texto sobre fundo carregado:** a legenda vai onde o fundo é liso e escuro ou de cor única (no peito, numa camisa lisa; numa parede limpa), nunca sobre cartaz, prateleira ou janela. Sem área lisa: tarja, sombra forte ou contorno.
  3. **Parágrafo se acumulando:** no máximo 4 palavras visíveis por vez na fala (estilo `palavra` ou grupos que se trocam). Frase longa que vai empilhando 3 linhas é proibida.
  4. **Duas camadas de texto:** nada de pílula-título fixa no topo enquanto a legenda corre embaixo. O tema do vídeo aparece no gancho e sai.
  5. **Destaque fraco:** a palavra de peso fica maior e mais pesada (900, itálico ou condensada) na cor da marca, com contorno ou sombra, uma por frase; nunca em fonte fina e gigante ao lado de palavras minúsculas.
  6. **Slide de fundo chapado:** tela de cards (depoimento, oferta, lista) fica sobre a própria imagem desfocada (`Fundo` com `desfocar`) ou sobre o B-roll, nunca numa cor sólida parada.
  7. **Print empilhado:** depoimento entra um card por vez, legível (≥ 34 px), no máximo 3, e cada um fica parado o tempo de ler.
  8. **Caixa vazia ou elemento sem conteúdo** na tela (card sem texto, moldura sem imagem).
  9. **Fim com o nome da marca digitado:** o fecho é a pessoa ainda na tela com o CTA grande por cima (gradiente embaixo, botão, seta) e o logo de verdade; sem logo, peça o arquivo.
  10. **Cor de celular:** toda base passa por um `cor` (estilo do motor) escolhido para o cliente; nunca a cor crua do bruto.
- **Sombra:** só quando ajuda (fundo de vídeo que não deixa ler); no bloco, nunca palavra a palavra; entra depois da entrada, com fade. Sem gradiente nem sombra colorida sobre o vídeo.
- **Animação fluida:** curva 65/65, nada para seco, nada congela, nada "dobrado" (fantasma do mesmo texto). Conferir quadro a quadro entradas e saídas de números e cards. Detalhes em `motion.md`.
- **Transições sempre**, escolhidas pelo contexto (corte, blur, flash, flash só no personagem, zoom, obturador, câmera, chicote, luz, mergulho), rápidas e com a cara do cliente; não repetir a mesma em sequência.
- **Sem buraco entre cenas:** a fala da cena seguinte entra junto com a transição.
- **Ritmo:** gancho com movimento em 1–2 s; algo novo a cada 2–4 s (≈1,3 s nos trechos de motion); b-roll ilustrando a fala.
- **Não afirmar dado não confirmado** pelo cliente (preço, prazo, duração, números). Na dúvida, só o que a pessoa fala.
- Nada de card ou tag enfeitando o óbvio: só o que soma.
- Logo de marca d'água: se um vídeo do cliente tem, todos têm.
- **Final** sem microcorte, fecho suave. **Restos de fala:** depois de cortar pausas, conferir que não sobrou sílaba solta.

## 6. Som
- Voz final ≈ -14 LUFS. SFX no mesmo nível entre si, nos respiros e nas ações da tela.
- Trilha escolhida pela emoção da mensagem, uma só, decidida no plano (`bancos.md`, seção Música; Pixabay Music e Mixkit). Medida isolada com o mesmo ganho: ≈10 dB abaixo da voz (≈ -24 LUFS), nunca abaixo de -30. Ducking: a trilha fica nesse nível sob a fala e sobe 4 dB nos respiros da voz (o `mixar` faz sozinho). Instituição de ensino ou saúde: calma (piano, ambient).
- Sem voz: master ≈ -14 LUFS.

## 7. Caderno de aprendizados (`_EDITOR-PRO/aprendizados.md`)
- Na revisão, toda correção ou elogio que vale para outros vídeos vira `- [ ] <etapa> · <pedido> · <dd/mm>`. Só deste vídeo não entra; na dúvida, "(talvez só deste vídeo)".
- Aplicar só quando o usuário pedir (`/editar aprendizados`): gosto do cliente → `perfil-edicao.md`; geral → `~/.editor-pro/regras-locais.md`. Mostrar antes, marcar `[x] → onde entrou`.
