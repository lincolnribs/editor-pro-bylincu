# Editor Pro: o fluxo de um editor, não de um preenchedor de formulário

Proposta de 10/12/2026, depois do teste cego da Arraial Piscinas. Marque o que aprova; o que estiver marcado vira as skills novas.

## O diagnóstico

O Editor Pro de hoje não edita como um editor. Ele lê a transcrição e **preenche um formulário de componentes**: para cada frase, escolhe um estilo de texto (7), uma entrada (6), uma peça (13) e uma transição (6) de um catálogo fixo. Tudo acontece numa etapa só (o "plano"), em cima do texto, sem ver o vídeo, e o resultado aparece de uma vez no render.

Por isso todo vídeo sai com a mesma cara:

| O que um editor faz | O que o Editor Pro faz hoje |
|---|---|
| Entende o briefing: para que é o vídeo, para quem, qual ação no fim | Pergunta cores e fontes; o objetivo (anúncio, orgânico, institucional) não muda nada |
| Assiste ao bruto e sente a pessoa (energia, gesto, olhar, o melhor momento) | Lê a transcrição; a imagem só entra como folha de quadros no preparar |
| Monta o **primeiro corte** só com a fala e acerta o ritmo antes de enfeitar | Corte, texto, peças, cor e som saem juntos no primeiro render |
| Define o **look** (cor, tipografia, legenda) com um ou dois quadros de estilo | A cor é só medida e sugerida; o visual é o do plugin, não o do vídeo |
| Pensa a animação pela ideia: "qual imagem explica isto?" | Escolhe a peça do catálogo que cabe na frase (`Card`, `Pilula`, `Fundo`...) |
| Busca o B-roll e o material certo para cada argumento | Usa o que estiver na pasta; quando falta, tela sólida |
| Assiste como espectador: o gancho prende? algo novo a cada 3 s? | Confere margem, viúva e área segura |

O seu próprio fluxo (`/fluxo-de-edicao`, 8 etapas testadas) já tem quase tudo o que falta: briefing, corte travado antes do motion, **motion-mapa com storyboard** ("o conteúdo decide a animação; o catálogo é repertório, nunca obrigação"), assets e o ofício de motion. O Editor Pro encolheu isso numa tabela de componentes.

## O fluxo novo (7 etapas, cada uma travada antes da próxima)

- [ ] **1. Briefing.** Antes de tudo, 4 perguntas em uma mensagem (ou tiradas do `CLIENTES.md`): objetivo (anúncio de tráfego, orgânico, institucional), público, a única ação no fim (CTA) e 1 a 3 referências. O briefing muda tudo depois: um anúncio tem gancho de 1 s, oferta e CTA com botão; um orgânico tem respiro.
- [ ] **2. Assistir e decupar.** Transcrição **e** imagem: o Claude olha os takes (folhas e trechos) e anota energia, gestos, olhar, o melhor momento de cada frase, onde a pessoa sorri, onde está fraca. Escolhe takes por emoção > história > ritmo.
- [ ] **3. Primeiro corte (aprovado antes de qualquer enfeite).** Só a fala cortada, com punch-in e a cor já aplicada, render rápido. Você assiste e aprova o ritmo. Corte travado.
- [ ] **4. Look do vídeo (quadros de estilo).** A partir do briefing, da referência e da marca: a correção de cor **aplicada** (não sugerida), a tipografia, o desenho da legenda e da caixa de destaque. O Claude renderiza 2 ou 3 **quadros parados** (gancho, um argumento, o CTA) para você aprovar o visual antes de animar. É aqui que um vídeo deixa de parecer o outro.
- [ ] **5. Mapa de motion e material.** Para cada momento: qual ideia ele precisa passar e **qual imagem explica isso** (storyboard obrigatório no gancho: conceito, camadas, câmera, batidas, saída). Depois, a busca do material: B-roll do cliente, banco de vídeo, print pelo navegador, imagem gerada. Peça do catálogo só quando ela é a melhor resposta; o resto é desenhado para o vídeo.
- [ ] **6. Montagem e som.** Executa o mapa no HyperFrames, por trechos se for longo (gancho primeiro). SFX nas ações e trilha pela emoção.
- [ ] **7. Revisão de diretor e entrega.** Assistir como espectador: o gancho para o dedo em 1 s? Algo novo a cada 2 a 4 s? A referência ganharia? A conferência técnica (margem, volume, área segura) vira só o último filtro.

## O que muda por dentro

- [ ] **Texto e legenda refeitos.** Entradas com receitas de verdade diferentes (mola que passa e volta, máscara que revela, corte seco por palavra, escala com peso que muda, palavra-chave na cor da marca, caixa que cresce), curvas do catálogo e sem desfoque em tudo. A legenda vira parte do look (etapa 4), não um preset.
- [ ] **Catálogo vira repertório.** As peças continuam, mas o plano descreve a ideia primeiro e só depois diz se uma peça serve. O `extras.js` deixa de ser exceção: peça desenhada para o vídeo é o caminho normal no gancho.
- [ ] **Cor obrigatória.** O preparar mede; a etapa 3 aplica na base (LUT ou curvas) e mostra antes/depois.
- [ ] **B-roll de verdade.** Busca por argumento (banco gratuito, cliente, print do produto pelo navegador); vídeo do próprio fundo desfocado no lugar de tela sólida atrás de prints.
- [ ] **Modelos por objetivo.** "Anúncio de tráfego" ganha gancho, oferta, prova e CTA com botão no fecho; "orgânico" e "institucional" têm os seus.
- [ ] **Aprendizados do teste cego** entram no caderno: texto sempre igual, sem cor, B-roll fraco, fecho sem CTA num anúncio.

## O agente diretor (`agents/diretor.md`)

- [ ] **Um agente do plugin que pensa como diretor de edição**, no modelo mais capaz. A conversa principal executa; o diretor decide e critica. Ele entra em três pontos:
  1. **Conceito** (depois do briefing): lê a transcrição, os quadros do bruto, a referência e o histórico do cliente e propõe a ideia do vídeo e o gancho.
  2. **Mapa de motion** (etapa 5): critica o plano antes de montar. Para cada escolha pergunta "isto nasce desta fala ou serviria a qualquer vídeo?" e recusa o que for genérico.
  3. **Revisão** (etapa 7): assiste à prévia como espectador e compara com a referência.
- [ ] **O repertório dele vem das pesquisas que você trouxe**, num arquivo de estudo que ele lê sempre: o `MELHORIAS-EDITOR-PRO.md` (as causas do texto repetido, o catálogo de 17 legendas do HyperFrames, as 23 bibliotecas avaliadas com licença), o seu `/fluxo-de-edicao` (motion-mapa, storyboard, ofício de motion), as medições de `motion.md` (2.390 movimentos) e as regras de shotcraft, ghost-editor e motion-skills já creditadas.
- [ ] **Sinais de IA, no texto e na imagem.** Os 26 padrões do Humanizer (blader/humanizer, MIT) adaptados para o português valem para tudo o que vai para a tela (letterings, legendas, CTA) e para o que o plugin escreve para você: sem "não é X, é Y", sem frase de efeito no fim, sem trios forçados, sem travessão. Junto, a lista visual: tudo entrando igual, blur em todo texto, título que continua se mexendo, legenda em toda fala.

## Ordem de construção sugerida

1. Agente diretor e o arquivo de estudo (pesquisas + Humanizer em português).
2. Fluxo novo nas skills (etapas 1 a 7, com o motion-mapa e o storyboard do seu `/fluxo-de-edicao`).
3. Texto e legenda refeitos no HyperFrames (é o que mais denuncia o vídeo).
4. Cor aplicada no primeiro corte.
5. Quadros de estilo (render de quadro parado) e modelo de anúncio de tráfego.
6. Busca de B-roll.
7. Teste cego de novo com o mesmo vídeo da Arraial, contra a versão 2.
