---
name: plano
description: "Editor Pro, etapa 2: direção criativa decidida (uma, com o porquê), decupagem, cenas, texto pelo sentido de cada frase, transições, trilha, SFX e módulos de motion, aprovados numa mensagem só. Aberta pela /editar."
---

# plano
Olha o vídeo inteiro, pensa e decide. Não renderiza nada. Erro aqui custa uma rodada inteira: pensar bem (Opus).

Antes: ler `../editar/regras.md`, `../editar/estudo.md` (como um editor pensa), `../editar/repertorio.md` (técnicas do autor, receitas por segmento, erros), `../editar/bancos.md` (de onde vem o B-roll, a trilha e o SFX que faltam), `../editar/sinais-de-ia.md`, `../editar/motion.md`, `direcao.md` (nesta pasta) e o guia do modelo em `../editar/formatos/`. Se `preparar` não estiver `concluido` (ou `nao_precisa`), parar.

- **Lê:** `ep.py status <pasta>`, `ep.py marca <pasta>` (identidade do cliente em uma linha), `ep.py ver <pasta> takes`, `_EDITOR-PRO/inventario.txt`, `transcricao/*.txt`, `perfil-edicao.md`, **`ep.py historico <pasta>`** (o que os últimos vídeos do cliente já usaram).
- **Escreve:** `_EDITOR-PRO/plano.md` (o que o usuário aprova), bloco `plano` no estado (com `plano.direcao`), `_EDITOR-PRO/takes.txt` quando há fala.
- **Próximo:** aprovado o plano, montar e som em sequência, sem parar.

## Regra de ouro: nada é automático
Não existe estilo padrão. Todo texto, transição e peça tem um **porquê** ligado ao que está sendo dito. Se a escolha caberia em qualquer outro vídeo, ela está genérica: pense de novo. Um vídeo bom tem uma ideia; o resto serve a ela.

## Sem identidade do cliente
Sem `design.json`: `ep.py marca <pasta>` cria o modelo; tire cores e fontes do logo, do site ou do feed pelo navegador, preencha e diga na mensagem do plano o que usou (pergunte só se não achar logo nem perfil). Sem `perfil-edicao.md`: monte uma ficha simples com `../editar/perfil-modelo.md` a partir do que viu e grave; o usuário corrige quando quiser. Com ficha, siga-a: não reinvente o estilo a cada vídeo. Sem nada disso, nunca um estilo neutro: conceito pelo nome ou assunto e receita do segmento (`../editar/repertorio.md`, seções 1 e 4), com cor, tarja e grafismo tirados do logo e do feed (seção 3).

## Navegador (Playwright)
O plugin traz um navegador (ferramentas do Playwright: `browser_navigate`, `browser_take_screenshot`, `browser_resize`...). Use para:
- **Identidade do cliente:** abrir o perfil ou o site dele, tirar print do feed, dos destaques e do logo, e tirar cores e fontes para o `design.json` (grave e mostre no plano).
- **Referências:** abrir o link de vídeo ou perfil que o usuário mandou e tirar prints dos quadros-chave para a ficha (`perfil-edicao.md`) ou para a direção.
- **Print do produto ou da página** que vai aparecer no vídeo: salve em `media/broll/` com o nome do que é, em 1080 de largura (`browser_resize` 1080x1920 para tela de celular).
Só páginas públicas ou as que o usuário pediu; nunca faça login nem digite senha por ele. Print de terceiros só como referência, nunca no vídeo sem permissão.

## 0. Briefing (antes de tudo)
O objetivo muda o vídeo inteiro (`../editar/estudo.md`, seção 2). Tire do `CLIENTES.md`, do `perfil-edicao.md`, do pedido e da própria fala o que der e **assuma o resto** (diga no topo da mensagem do plano: "assumi: orgânico, CTA seguir o perfil"). Pergunte antes do plano só se for anúncio e não houver CTA nenhum em lugar algum:
- **Objetivo:** anúncio de tráfego, orgânico ou institucional.
- **Público** e a **única ação no fim** (CTA: o quê, onde, até quando).
- **Referência:** 1 a 3 vídeos ou perfis com que este compete (abra pelo navegador e tire prints dos quadros-chave para `_EDITOR-PRO/referencias/`).
Grave: `ep.py set <pasta> briefing.objetivo "<...>"`, `briefing.cta`, `briefing.publico`, `briefing.referencias`.

## 1. Entender (antes de qualquer escolha)
- Leia a transcrição inteira. Escreva para você: **o que o espectador tem que sentir ou entender no fim?** Qual é a frase-chave? Onde está a virada? Há número, lista, contraste, pergunta, emoção?
- **Decupagem (com fala):** ler e decidir por frase. Take: o último completo costuma ser o melhor; se tropeçou e um anterior está limpo, o anterior. **Critério de escolha (Murch):** emoção > história > ritmo. Se a regra do último take completo conflitar com um take de emoção mais genuína (olhar, pausa, riso), a emoção decide. Use as notas do preparar (`gancho_potencial`, `reacao`, `nota`). Nunca cortar no meio da frase; nome da marca nunca cortado. Na dúvida, não corta e marca. `takes.txt`: `"<caminho em _EDITOR-PRO/midia>" inicio fim`.
- **Escolher entre takes da mesma frase** (adaptado do ghost-editor): numere as frases que a pessoa quis dizer (peça o roteiro ou reconstrua pelo take mais completo) e marque cada trecho do `.txt` como "frase N" ou descarte (recomeço, "peraí, de novo", falsa partida). Por frase, escolha o que tem o sentido do roteiro (a palavra dita ao vivo costuma ser melhor que a escrita), sem tropeço e sem muleta que a pessoa cortaria; empatou, o mais tardio (a pessoa vai se soltando). Frases ditas num fôlego só entram como **um** trecho, não o melhor de cada: a fala fica contínua e vira um corte em vez de vários. Emenda de outra rodada só para frase solta (piada, CTA que saiu uma vez) e só se enquadramento e luz forem iguais. Frase que não foi dita não aparece, nem como letreiro: se o roteiro tinha uma, avise no plano. Prefira o take com menos desvio real de olhar (fora da lente por mais de ~0,5 s); piscada, olhada rápida e aceno ficam. Se o desvio é inevitável, a cobertura mais barata primeiro (encurtar, punch-in, segurar o gráfico) e o b-roll por último.
- **Muletas e retakes** (lista do `ep.py muletas`): decida por frase, no `takes.txt`. Hesitação (`ahn`, `hum`, `ééé`) sai sempre. `tipo`, `né`, `então`, `é...` saem só se estão soltos numa pausa ou repetidos; quando carregam o sentido ("tipo de", "então, resumindo") ficam. Falsa partida e retake: fica a versão completa e mais firme, o resto sai inteiro (nunca meia palavra). Para tirar uma muleta no meio da frase, divida a linha do `takes.txt` em duas. Em famílias de fala natural (Conversa), deixe uma ou duas: tirar todas deixa a fala seca demais. Pausas dentro do take acima de ~1 s podem sair; abaixo de ~0,5 s ficam, são o ritmo da pessoa.

## 2. Direção criativa: uma, decidida
**Chame o agente `diretor` do plugin no modo `conceito`** (pasta do vídeo + "conceito"). Ele lê o briefing, a fala, os quadros do bruto, o histórico e as referências, pensa em caminhos diferentes entre si e dos 2 últimos vídeos, e devolve **a direção que ele escolheria** e uma alternativa em uma linha. Siga a direção dele; se discordar, troque e diga por quê. Sem subagente, siga o modo `conceito` de `../../agents/diretor.md` você mesmo.
A direção vai no plano em 4–5 linhas: **nome e ideia** (ex.: "Manchete": cada argumento entra como título de jornal) · **linguagem do texto** (estilos, entradas, quanto texto, onde) · **movimento** (ritmo, transições, câmera) · **momento-assinatura** (a cena que ninguém esquece, e onde cai) · **som** (clima da trilha, densidade de SFX). A alternativa em uma linha ("se preferir mais calmo: Editorial, quase sem texto"). Não espere escolha: siga para as cenas e mostre tudo junto. Grave: `ep.py set <pasta> plano.direcao "<nome: ideia em uma frase>"`.
**3 caminhos só se o usuário pedir** ("me dá opções", "quero escolher"): aí cada um em 4–5 linhas, com a recomendação, e espere.

## 3. Cenas
Tabela por cena: `c01`… · take e trecho (s) · duração · texto na tela (estilo + entrada + lugar) · peça/motion · transição de entrada · som · **porquê** (uma frase curta ligando a escolha à fala).
- **Texto pelo sentido da frase** (dicionário em `direcao.md`): pergunta, número, lista, contraste, virada e emoção pedem desenhos diferentes. Nem toda frase precisa de texto: deixe respirar.
- **Variar dentro do vídeo:** nenhuma combinação estilo+entrada em mais de 60% dos textos; mude também tamanho e lugar. O gancho e o clímax têm desenho próprio.
- **Ritmo:** gancho com movimento em 1–2 s; algo novo a cada 2–4 s; b-roll nos argumentos; um protagonista por vez.
- **Estética (adaptado do video-shotcraft):** o que carrega o sentido (número, nome, preço, marca) assenta e fica parado por pelo menos 2U antes da troca; a marca no fecho, ≥ 1 s. Texto tem dois estados: **textura** (grande, de fundo, não é para ler) ou **para ler** (legível no celular, parado tempo suficiente); não deixe um texto indeciso entre os dois. Primeira versão costuma sair corrida: no plano, confira a duração de cada cena contra o que ela precisa mostrar. Uma técnica de destaque como protagonista só uma vez por vídeo.
- **Em talking head, três tratamentos por trecho:** A = a pessoa sozinha; B = a pessoa com apoio em cima (peça, texto ou b-roll pequeno na faixa livre ou nas bordas); C = cobertura inteira (`broll` ou `Fundo`). Alterne; não deixe mais de ~2 trechos seguidos no mesmo tratamento.
- **Transição em toda troca**, escolhida pela energia do momento, sem repetir em sequência.

**Qual transição (as 9 do motor):**

| Transição | Quando usar | Cuidado |
|---|---|---|
| `corte` | Padrão: continuidade, troca de frase, ritmo rápido | Se cai no mesmo ângulo, vira jump cut; o punch-in alternado disfarça |
| `flash` | Momentos fortes: gancho, virada, revelação, drop da música | Rápido e raro; várias seguidas cansam e podem incomodar quem é sensível a flash |
| `blur` | Troca suave entre ideias ou cenas, clima calmo, esconder uma emenda | Não usar em ritmo rápido; conferir que nenhum texto atravessa o desfoque |
| `zoom` (zoom-in) | Aproximar um conceito, número ou produto; dar energia à troca | Acelera para dentro e assenta; não exagerar a `forca` a ponto de perder qualidade |
| `obturador` | Corte seco com energia alta, cara de jornal (Manchete) | Fecha em preto: rápido, para não parecer buraco entre cenas |
| `chicote` (whip pan) | Mudança de lugar ou de assunto com energia; varejo, evento, fitness | Borrão só na direção (`direcao`); a fala não pode estar no meio de uma palavra no corte |
| `luz` (light leak) | Memória, emoção, virada quente, evento, aftermovie; abre ou fecha um bloco | Aparece mais em cena escura; no máximo 2 por vídeo |
| `mergulho` | Entrar num detalhe, número ou produto; gancho e revelação | Uma vez por vídeo; texto fora do centro desfoca junto |
| `camera` (deslize) | Mudança de ideia ou ritmo, mais suave que o `chicote`; público jovem (Pulso) | Direção (`direcao`) coerente entre a saída e a entrada; curto (0,25–0,5 s) |

- **Trilha** pela emoção: escolha uma (`../editar/bancos.md`) e ponha o nome e o link no plano; o "sim" do plano vale para baixar. **SFX** só nas ações visíveis.
- **Cor e enquadramento:** um `cor` do motor para o cliente (preset pelo segmento, `../montar/roteiro.md`) e o punch por intenção com `enquadrar` se a pessoa está pequena; a palavra-gatilho de cada bloco ganha `punchEm`.
- **Acabamento** faz parte da direção: grão, vinheta neutra, deriva da câmera, `Fundo` vivo nas telas de motion, destaque em serifa itálica (elegante) ou na condensada (força). Escolha o que serve ao caminho; não ligue tudo sempre.
- Peça sob medida (`extras.js`) quando nenhum componente expressa a ideia: descreva o que ela faz.

## Componentes do template (pelo nome)
- **Estilos de texto:** `linha` · `karaoke` · `palavra` · `hierarquia` · `marca-texto` · `caixa` · `lateral`. **Entradas:** `corte` (padrão) · `pop` · `mascara` · `tracking` · `deslizar` · `onda` · `maquina` · `letras` · `blur` (raro). Tipos: `lettering` · `legenda` · `impacto`. Mais `tamanho`, `y`, `centro`, `caixaAlta`, `cor`.
- **Destaque:** `destaqueFonte` `serifa` (itálico) ou `impacto` (condensada). **Acabamento:** `grao` · `vinheta` · `deriva`.
- **Peças:** `Pilula` · `Card` · `Vidro` (glassmorphism sobre vídeo) · `Contador` · `Lista` · `Fundo` · argumento: `Comparacao` (antes × depois) · `Ranking` · `Mito` (riscado + verdade) · `Checklist` · `Medidor` · `Etapas` (linha do tempo) · `Busca` (pergunta digitando) · `Movimento` (qualquer elemento animado por um modelo de `montar/curvas.md`: entra da lateral, carimbo, pop, degraus, suspense...). No plano, diga a curva principal do vídeo (ex.: `pico`) e o modelo de cada movimento. Peça pronta antes de peça sob medida: só crie uma nova se nenhuma servir. **Transições:** `corte` · `flash` · `blur` · `zoom` · `obturador` · `camera` · `chicote` · `luz` · `mergulho`. **Fechos:** `logo` · `fade` · `cartela`.

## Módulos de motion
Com a direção decidida, siga `../editar/complementos.md`: escolha você os que servem a ela (ou nenhum), grave e diga no plano em que cena entram.

## Crítica do diretor (antes de mostrar o plano)
Com o `plano.md` escrito, **chame o `diretor` no modo `mapa`**. Aplique as trocas dele (ou anote por que não) e reescreva os letterings pelos sinais de IA. Só então mostre ao usuário. Gancho sem storyboard (conceito, camadas, câmera, batidas, saída) não vai para aprovação.

## Mensagem de aprovação (a primeira das duas paradas)
Uma mensagem só, curta, nesta ordem: o que foi **assumido** do briefing (1 linha) · a **direção** (4–5 linhas) e a alternativa (1 linha) · as **cenas** em tabela enxuta (id, tempo, o que se vê, texto na tela) · **trilha** e **complementos** (o que vai ser baixado ou instalado, se houver) · as cores e fontes usadas, se vieram do logo ou do feed. Termine com uma pergunta só: "Aprovo e sigo para a montagem?". `ep.py etapa <pasta> plano=aguardando_aprovacao`.
Ajustes por id ("c03 mais curta") e reenvie só o que mudou. Anote aprendizados na hora. Aprovado → grave `plano` no estado, `ep.py etapa <pasta> plano=concluido`; o plano trava. Abra a montagem em seguida.
