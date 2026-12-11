# Novidades

## 0.5.0-beta — 11/12/2026
- **Editor Pro Motion entrou no Editor Pro.** Motion contínuo (`motionmaxxing`), logo animado (`pixel2motion`) e efeitos sobre a pessoa (`effects`) agora vêm no mesmo plugin, como módulos que o plano escolhe sozinho. Não há mais segundo plugin para instalar.
- Quem tinha o Editor Pro Motion: remova com `claude plugin uninstall editor-pro-motion@bylincu`, senão as skills aparecem em dobro. O `atualizar-editor-pro.bat` já faz isso.
- Banners do README atualizados.

## 0.4.3-beta — 11/12/2026
- **Três transições novas**, feitas em CSS e SVG (sem WebGL, sem nada da internet), a partir do visual dos blocos do catálogo do HyperFrames:
  - `chicote`: whip pan com borrão só na direção do movimento;
  - `luz`: light leak quente vindo do canto, cobrindo o corte (o light leak volta);
  - `mergulho`: zoom que acelera com as bordas borradas e o centro nítido.
- Transição desconhecida vira corte com aviso.

## 0.4.2-beta — 11/12/2026
- **Repertório do autor** (`skills/editar/repertorio.md`): análise crítica de 60 artes, 8 motions e 15 vídeos do portfólio do autor, virada em técnicas com nome (texto atrás do produto, repetição em pilha, objeto que sai da moldura, interface como moldura, carro anotado, P&B → cor...), sistema de marca em 5 elementos, receitas por segmento para quando o cliente não tem identidade, ritmo medido por formato e a lista dos erros a evitar. O diretor, o plano e o conferente leem.
- **Sem identidade não é mais estilo neutro:** o diretor parte do conceito que o nome ou o assunto sugerem e da receita do segmento.
- **Acabamento novo, a partir de um teste cego contra um editor humano:**
  - **Punch por intenção:** níveis leve, ênfase e impacto, origem no rosto, deriva com curva suave; `base.punchEm` dá um punch visível na palavra-gatilho; `base.punch.enquadrar` aperta quando a pessoa está pequena.
  - **Cor do motor:** campo `cor` no roteiro (18 estilos do HyperFrames, como bright-pop, food-pop, clean-studio, muted-editorial) aplicado na base, nos clipes e no B-roll, com grão de filme e vinheta no próprio vídeo. O texto mantém a cor exata da marca.
  - **Texto sem desfoque padrão:** novas entradas `corte` (padrão), `mascara` e `tracking`; saídas sem blur.
  - **Legenda compacta:** grupos de 2 a 4 palavras, espaço entre palavras pelo menor dos dois corpos, entrelinhas mais curtas, legenda padrão 58 px com sombra dupla sempre, destaque menos extremo na hierarquia.
  - **Destaque escuro ganha tarja** da cor da marca com texto claro.
  - **Sem fantasma:** dois textos no mesmo lugar nunca se sobrepõem.
  - **`Fundo` com `desfocar`:** tela de cards sobre a própria imagem desfocada, sem cara de slide.
  - **10 padrões de edição automática** nas regras, no diretor e no conferente.
- **Só duas aprovações:** o plano vem com uma direção decidida (com o porquê e uma alternativa), cenas, trilha e complementos numa mensagem só; aprovado, montagem e som rodam direto até a prévia com som; aprovada a prévia, o entregar renderiza e entrega sem folha extra. 3 caminhos só quando o usuário pede.
- **Bancos de mídia** (`skills/editar/bancos.md`): ordem de preferência (material do cliente antes de stock), como escolher um clipe sem cara de banco, fontes por tipo com a licença para uso comercial (vídeo, imagem, música, SFX, textura, ícone) e o que não usar.
- **Peça `Vidro`** (glassmorphism sobre vídeo, receita do autor), com o CSS original no guia do motor.
- Navegador com versão fixa do Playwright MCP e arquivos de trabalho fora da pasta do vídeo.
- Correções: `ep.py checar` sem aviso repetido, exemplo sem avisos de tempo e de borda, textos antigos do raea e do Remotion (GPU, light leak, `extras.tsx`) atualizados.

## 0.4.1-beta — 10/12/2026
- **Agente diretor:** propõe o conceito e o gancho a partir do briefing, da fala e da imagem, critica o plano antes da montagem e assiste à prévia como espectador.
- **Estudo do editor** (`skills/editar/estudo.md`) e **sinais de IA em português** (`sinais-de-ia.md`, com os padrões do Humanizer).
- O plano começa por um briefing: objetivo, público, CTA e referências.

## 0.4.0-beta — 10/12/2026
- **Motor único: HyperFrames.** O raea saiu. O `ep.py render` monta o vídeo no HyperFrames a partir do mesmo `roteiro.json`: base com punch-in, clipes, B-roll, textos do roteiro (7 estilos, 6 entradas), as 13 peças (com Movimento), transições, grão, vinheta, deriva, fecho e legenda contínua do catálogo. Sem GPU, sem conta e sem telemetria.
- **Peças sob medida em `extras.js`** (no lugar do `extras.tsx`), com o mesmo kit de curvas e tempos das peças padrão; vídeo dentro da peça pelo `props.video`.
- **`ep.py checar`** agora roda o check do HyperFrames (contrato, área segura das redes, texto sobre o rosto, contraste) e mede o volume do vídeo.
- **`ep.py instalar motor`** prepara o HyperFrames e o Chrome de render (antes: baixava o raea, ~335 MB).
- A transição `luz` (light leak) saiu: vira corte, com aviso.
- Projetos antigos do raea: o `roteiro.json` continua valendo; peças do `extras.tsx` precisam ser reescritas em `extras.js` (o Claude faz, pelo guia em `skills/montar/hyperframes.md`).

## 0.3.0-beta — 10/12/2026
- **Motor HyperFrames (em teste):** além da legenda, punch-in nos cortes, clipes, B-roll, os textos do roteiro (7 estilos, 6 entradas) e as 12 peças padrão.
- **Navegador (Playwright):** o plugin traz o servidor do Playwright. No plano, o Claude abre perfil, site ou referência, tira prints e puxa cores e fontes para a identidade do cliente.
- **Fontes:** pacote com 14 famílias (Poppins, DM Sans, Roboto, Roboto Condensed, Sora, Space Grotesk, Syne, Bebas Neue, Bangers, Playfair Display, Libre Caslon Condensed, além de Montserrat, Anton e Instrument Serif), com catálogo de quando usar cada uma. Use pelo nome no tema; funciona no raea e no HyperFrames.

## 0.2.2-beta — 10/12/2026
- **Regras de edição (base do Scott):** notas por take, ASL por formato, tabela de transições, critério de Murch, cor consistente entre planos, ducking explicado.
- **Muletas e retakes:** `ep.py muletas` lista candidatos (ahn, hum, tipo, né, repetições) sem cortar nada; regras no preparar, plano e montar, com conferência de cada emenda da voz.
- **Escolha de takes** por frase, folha de aprovação antes do render final, estilos nomeados mapeados nas 6 famílias.
- **Motion:** receitas de lower third e tipografia cinética, regra de 1/3, camadas de movimento, B-roll A/B/C em talking head.
- **Som:** som real da ação, sequências rápidas, reconferir o `t` se a imagem mudou, fecho com riser/impacto/plim.
- **Entregar:** checklist ampliado (um só), com revisão final embutida.
- **Motor HyperFrames (em teste):** `ep.py hf <pasta>` monta o vídeo base com legenda contínua a partir da transcrição, com 4 estilos de legenda (`ep.py hf estilos`) trocando por trecho; `--checar` roda o check, `--render [--previa]` renderiza e mixa como no raea. Telemetria desligada. O raea continua o padrão.
- **Voz:** folga mínima de 0,22 s depois da fala antes do corte de silêncio (não corta mais o fim da palavra).
- **Texto:** acento em maiúscula não corta nem encosta na linha de cima; espaço entre palavras menor.
- **Margem de baixo do Reels:** 672 px (antes 450).
- **Fluxo:** todas as etapas na mesma conversa, sem /clear, para não perder a identidade do cliente.
- **README:** uso no Antigravity (em teste) e selos atualizados.
- Créditos em `THIRD_PARTY_NOTICES.md`.
- **Atualizar:** peça ao Claude "atualiza o Editor Pro" (passo a passo no README).

## 0.2.1-beta — 01/12/2026
- **Correção:** `ep.py conferir` não quebra mais antes do render (calcula os tempos dos textos antes de conferir) e aponta texto sem tempo em vez de dar erro.
- **Correção:** vídeo com troca de trilha (`trilha.secoes`) voltou a renderizar; o formato antigo `trilhas` também é conferido.
- **Correção:** a ativação automática agora reconhece "edição", "faça" e outras palavras com acento.
- **Correção:** modelo legenda não trava mais na montagem (plano e som ficam `nao_precisa`); entregar confere se montar e som terminaram.
- **Correção:** setup dos efeitos funciona no Windows (`.venv/Scripts/python.exe`).
- **Transcrição:** sempre roda a versão do script que veio com o plugin atualizado.
- **Som:** `--stem` opcional para o sfx-stem.wav; limitador final um pouco mais baixo.

## 0.2.0-beta — 01/12/2026
- **Peças prontas:** 7 novas (Comparação, Ranking, Mito, Checklist, Medidor, Etapas, Busca), usadas antes de criar algo do zero.
- **Formato cortes:** vídeo longo (live, podcast, aula) vira 3–5 Reels.
- **`ep.py baixar`:** baixa por link (yt-dlp). `converter --x` escolhe o enquadramento vertical.
- **Trilha:** sobe nas pausas da voz, troca de música com cruzamento só na virada do vídeo e pausa de efeito.
- **Ficha de estilo por cliente:** feita uma vez a partir de 1–2 referências; evita testar estilo do zero.
- **Agente conferente:** confere a prévia sem encher a conversa de imagens (gasta menos do plano).
- **`ep.py exemplo`:** vídeo de demonstração sem bruto nenhum, para testar a instalação.
- Licença PolyForm Shield.

## 0.1.0-beta — 27/11/2026
- Motor raea (renderiza na placa de vídeo) no lugar do Remotion.
- Tempos dos textos calculados pela fala, conferência automática (`checar`, `revisar`) e `doctor`.
- Som mixado à parte pelo FFmpeg, sem renderizar a imagem de novo.
- Identidade por cliente (`design.json`, `ep.py marca`).

## 3.1 — 27/11/2026
- Direção criativa: 3 caminhos para escolher antes das cenas; texto em 7 estilos sem molde.

## 3.0 — 26/11/2026
- Editor Pro refeito do zero: 5 etapas, uma por conversa.

## 2.x — 20 a 23/11/2026
- Complementos no pacote, projeto pronto e formatos com caminhos próprios.

## 1.0 — 16/11/2026
- Primeira versão.
