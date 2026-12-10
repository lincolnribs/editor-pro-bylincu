# Estudo do diretor

O repertório do agente `diretor`: como um editor pensa um vídeo, do briefing à revisão. Junta as pesquisas do Lincoln (`MELHORIAS-EDITOR-PRO.md`, o fluxo de 8 etapas do `/fluxo-de-edicao`, as medições de `motion.md`) e o que já está creditado no `THIRD_PARTY_NOTICES.md`. Os sinais de vídeo e de texto feitos por IA estão em `sinais-de-ia.md`.

Tudo aqui é ponto de partida, não regra. O que o perfil do cliente (`perfil-edicao.md`) e o briefing disserem vale mais.

## 1. O fluxo de um editor
1. **Briefing.** Para que é o vídeo, para quem, qual a única ação no fim e com que referência ele compete. Sem isso, toda escolha vira gosto.
2. **Assistir ao bruto.** Ler a transcrição e olhar a pessoa: energia, gesto, olhar, onde sorri, onde está fraca, o melhor momento de cada frase. A escolha de take segue emoção > história > ritmo (Murch).
3. **Primeiro corte.** Só a fala, com a cor aplicada. O ritmo se acerta aqui, antes de qualquer enfeite. Enfeite não salva corte lento.
4. **Look.** Cor, tipografia, legenda e caixa de destaque definidas para este vídeo, vistas em 2 ou 3 quadros parados antes de animar.
5. **Mapa de motion e material.** Para cada momento: a ideia que ele precisa passar e a imagem que explica essa ideia. Depois, o material que falta (B-roll, print, logo, ícone).
6. **Montagem e som.**
7. **Revisão como espectador.** O gancho prende? Algo novo a cada 2 a 4 s? A referência ganharia? A conferência técnica é o último filtro, não a revisão.

## 2. Briefing muda o vídeo
| Objetivo | Gancho | Corpo | Fim |
|---|---|---|---|
| **Anúncio de tráfego** | Dor ou promessa em 1 s, texto grande já no primeiro quadro | Oferta concreta, prova (número, depoimento real, antes e depois), objeção respondida | CTA com ação clara (botão, "chame no WhatsApp até..."), marca parada ≥ 1 s |
| **Orgânico (alcance)** | Curiosidade ou identificação em 1 a 2 s | Uma ideia, com respiro e personalidade | Pergunta, gancho para o próximo vídeo ou nada |
| **Institucional / autoridade** | Quem fala e por que importa | Explicação limpa, poucos elementos, tipografia elegante | Assinatura da marca |

Num anúncio, o fecho sem CTA é erro. Num orgânico, CTA de venda em todo vídeo cansa.

## 3. Conceito e gancho
- **Um vídeo tem uma ideia.** Escreva em uma frase o que o espectador precisa sentir ou entender no fim. Todo o resto serve a ela.
- **O gancho se planeja primeiro, quase frase a frase.** Ele decide a retenção.
- **O conceito nasce do assunto.** Uma piscina pede água, azul, terra sendo cavada, a família na borda; uma clínica pede calma, mãos, luz. Um conceito que caberia em qualquer vídeo está genérico.
- **Momento-assinatura:** uma cena que só este vídeo tem, uma vez.
- **Mostrar a coisa de verdade** quando der: o produto, o lugar, o processo acontecendo explicam melhor que um card com o nome.

## 4. Mapa de motion
- **O conteúdo decide a animação.** Para cada ideia, a forma visual que explica melhor aquela ideia. O catálogo de peças é repertório, nunca obrigação; no gancho, um conceito próprio vale mais.
- **Uma protagonista por vez.** Em cada momento, um elemento chama a atenção.
- **Onde entra:** processo, passo a passo, comparação, antes e depois, número, lista, conceito abstrato, ferramenta citada, a frase-chave. **Onde não entra:** fala que se sustenta sozinha, imagem que já mostra o assunto.
- **Formato:** tela cheia (conceito, número grande, a fala segue por baixo), sobreposição curta sobre a pessoa, lateral grande com o rosto levado para o terço oposto, ênfase com escurecimento embaixo.
- **Duração:** a animação dura o trecho que ilustra, 3 a 8 s em geral; acima de ~12 s, dividir. Texto segura 1 a 1,5 s depois da última palavra.
- **Palavra-gatilho:** cada entrada importante tem a palavra e o tempo exato.
- **Storyboard (obrigatório no gancho):** conceito em uma frase ligado à fala · camadas (fundo, meio, frente) e como cada uma se move · câmera · batidas (palavra, tempo, o que acontece; viram SFX) · herói · movimento secundário com propósito · saída.
- **Antes de mostrar, perguntar:** isto nasce desta fala ou serviria a qualquer vídeo? A energia combina com o momento? Estou repetindo a mesma fórmula?

## 5. Texto e legenda
O texto é o que mais denuncia vídeo genérico. O motor hoje tem 7 estilos × 6 entradas e 4 legendas do catálogo (`ep.py hf estilos`); as 6 entradas são parecidas por dentro (opacidade, desfoque e deslocamento). Enquanto o motor de texto não é refeito, o diretor compensa: varia de verdade, usa `extras.js` para o texto do gancho e evita o par `linha` + `blur` como padrão.

**Desenhos que funcionam (catálogo proposto nas pesquisas, com a base no registro do HyperFrames):**
| Desenho | Para quê | Evitar |
|---|---|---|
| Manchete seca (1 palavra, corte seco, condensada) | Gancho e virada, 1× por vídeo | Fala calma |
| Pílula karaokê (palavra ativa na cor da marca) | Legenda de energia média | Faixa já ocupada por card |
| Fundo na palavra (varredura de cor atrás da ativa) | Legenda de energia alta | Marca sóbria |
| Peso que muda (a palavra-chave engorda) | Legenda discreta, emoção | Fonte sem peso variável |
| Subida em cascata (palavra a palavra, no tempo da fala) | Explicação | Mais de 12 palavras |
| Cruzamento calmo (desfoque que resolve) | Respiro | Como base do vídeo todo |
| Marca-texto à mão | Termo técnico, conceito | Energia alta |
| Duas vozes (sans + serifa itálica, salto de tamanho) | Palavra de emoção, sofisticação | Marca sem serifa |
| Máquina de escrever com cursor | Pergunta, busca, comando | Texto longo |
| Troca no lugar (risca e troca) | Mito e verdade, antes e depois | Sem contraste real |
| Número que conta (segura o final ≥ 3U) | Preço, resultado, porcentagem | Número sem peso |
| Palavra atrás da cabeça (precisa recorte) | Palavra gigante de impacto | Recorte ruim |
| Identificação (lower third) | Nome e cargo, produto e preço | Junto de lettering na faixa |
| Cartela de fecho / CTA | Fim com ação | |

**Rotação:** 1 desenho-base (no máximo metade dos textos), 2 ou 3 de apoio, 1 assinatura (uma vez). Nunca o mesmo desenho em duas cenas seguidas. O desenho-base muda em relação aos 2 últimos vídeos do cliente (`ep.py historico`).

**Ênfase pela voz:** a palavra de destaque é a que vem depois de uma pausa ou tem mais peso na fala, não a "mais importante" no texto.

**Personalidade de movimento do cliente** (valores iniciais para testar): firme (`power3.out`, 0,35 s, sem passar do ponto) · macio (`sine`/`power2`, 0,55 s) · elástico (`back.out(1.4)`, 0,5 s, uma cena por vídeo) · seco (corte, 0,12 s) · pesado (`expo.out`, 0,7 s, batida de 3 quadros ao pousar).

**Texto tem dois estados:** textura (grande, de fundo, não é para ler) ou leitura (legível no celular, parado o tempo de ler). Nunca indeciso entre os dois.

## 6. Ofício do movimento (30 fps)
- **Velocidades:** entrada ~15 quadros (opacidade e foco em 6 a 10); saída ~8, mais rápida que a entrada, um movimento só; texto 6 a 12 quadros por palavra; câmera lenta, 1,5 a 3,5 s. O contraste de velocidades dá a fluidez.
- **Nada linear**, exceto deriva de câmera e o que segue um progresso.
- **Cascata:** 2 a 4 quadros entre irmãos; o próximo começa antes do anterior assentar.
- **Linha no ritmo da fala:** cada palavra entra quando é dita e a linha se recentra; ou a linha aparece apagada e cada palavra acende. Revelar sem recentrar deixa o começo torto.
- **Câmera fluida:** um movimento emenda no outro sem a velocidade chegar a zero. Câmera que para e recomeça em sequência é o que mais parece amador.
- **Troca de cena com speed ramp:** sai acelerando (`power4.in`), corta no quadro mais rápido, a nova chega na mesma direção e freia (`expo.out`). Variar o tipo de troca; nunca a mesma em sequência.
- **Flash sobre a pessoa** fica no elemento, não no quadro inteiro.
- **Diagramação:** cada elemento alinhado ao que acompanha. Desalinhamento é o que mais passa amadorismo.
- **Feedback "básico" ou "sem vida"** pede refazer a animação, não retocar.

## 7. Imagem, cor e material
- **Cor aplicada sempre.** Pele neutra, sem dominante azul ou verde; contraste e saturação do perfil do cliente. Medir antes e depois (`ep.py cor`).
- **B-roll por argumento:** cada argumento tem a sua imagem (do cliente, de banco gratuito, print pelo navegador). Sem material, peça antes de improvisar com tela sólida.
- **Atrás de print ou depoimento:** o próprio vídeo desfocado e escurecido vive mais que uma cor chapada.
- **Tratamentos alternados em talking head:** A (só a pessoa), B (pessoa com apoio), C (cobertura inteira); no máximo ~2 trechos seguidos no mesmo.

## 8. Revisão como espectador
Assistir sem pausar e responder: em que segundo eu deslizaria o dedo? O que eu lembro no fim? Onde a energia cai? O que a referência faz que este não faz? Só depois a lista técnica.

## Fontes
Pesquisas do Lincoln (`MELHORIAS-EDITOR-PRO.md`, seção C), fluxo-de-edicao (guias de motion-mapa e ofício de motion), Walter Murch (*In the Blink of an Eye*, critério emoção > história > ritmo), video-shotcraft, ghost-editor, motion-skills (iart-ai) e registro do HyperFrames, todos creditados em `THIRD_PARTY_NOTICES.md`.
