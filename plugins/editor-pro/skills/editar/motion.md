# Motion: o que a gente não vê, mas sente

Medido em 2.390 movimentos de projetos profissionais (1080x1920, 30 fps). Já está nas constantes do motor (`U`, `EASE`, `SOFT`, `SAIDA`, `CHEGADA`, `POP`, `POP_LEVE`, `FORMA` no kit do `extras.js`); use-as em toda peça sob medida.

## Relógio
- **U = 8 quadros (0,27 s)** é a unidade. Todo tempo é `U`, `U*2`, `U*3` ou `U/2`. Nada de duração solta.
- Entrada que atravessa a tela: 3U. Fade de opacidade: 5–10 f. Desfoque de entrada: 5–8 f. Revelação por máscara (só imagem/card): 20–30 f.
- Plano na timeline: mediana 38 f (≈1,3 s) nos trechos de motion.

## Passar do ponto e assentar (o "premium")
Nada chega e para seco. Correntes de passos de U (`corrente()` no template):
- Escala forte `POP` 0 → 1,25 → 0,90 → 1,05 → 1. Leve `POP_LEVE` 0,6 → 1,05 → 0,99 → 1.
- Posição: passa 3–5% do destino e volta em 2 passos. Entrada lateral: 1% depois do destino, volta 0,5%.
- Rotação `BALANCO` 3° → -2° → 1,5° → 0°. Formas (pílula, card) crescem de quase zero, passam ~3% e assentam (`FORMA`).
- **Parado é parado:** depois de pousar, o elemento fica quieto até sair. Oscilar parado ("respiração") é sinal de IA (`sinais-de-ia.md`); movimento secundário só com propósito (fluxo, dado, energia).

## Curvas
- Movimento principal (entrada, câmera, transição): **65/65 = `Easing.bezier(0.65, 0, 0.35, 1)`** (`EASE`).
- Passos curtos do assentamento: `bezier(0.4, 0, 0.6, 1)` (`SOFT`).
- Saídas aceleram até o fim (`SAIDA`), mais rápidas que a entrada (~U). Nunca saem freando.
- Linear só em: piscar, desfoque e máscara girando.
- Bounce, wiggle e afins conforme o estilo do cliente (perfil).

## Opacidade, desfoque, cascata
- Toda entrada e saída tem fade junto com o movimento: é o que esconde o "pulo".
- Grupo: itens com 1–2 f de diferença (`cascata()`); grupos grandes 5 ou 10 f. Nunca tudo no mesmo quadro.
- Contraste de velocidades dá fluidez: entrada rápida sobre câmera lenta.

## Texto
- Uma palavra por camada, no tempo da fala (`tempos` da transcrição). A linha desliza para continuar centrada.
- Dois eixos: **estilo** (o desenho: linha, karaokê, palavra, hierarquia, marca-texto, caixa, lateral) × **entrada** (a animação). Variar os dois, mais tamanho e lugar.
- Entrada padrão sem desfoque: `corte` (seco, no quadro da palavra) ou `pop`; `mascara` (sobe de dentro da linha) e `tracking` (letras que se juntam) para títulos; `blur` só em clima calmo e no máximo 1 a cada 4 textos.
- Duas fontes: uma sans neutra + uma condensada de impacto (do kit do cliente). Pesos médio/semibold. Entrelinha quase zero.
- Letreiro não sai colado na última palavra: segura ~1 s depois dela, se nada vier logo depois.
- Contador: troca o valor a cada quadro (65/65) e segura o final por 3U.

## Câmera
- Punch-in alternado 1,0 ↔ 1,1 a cada corte (talking head) + drift lento por baixo.
- Câmera fluida: um movimento emenda no outro sem a velocidade chegar a zero. Nada de vários movimentos que começam e terminam parados.
- Motion pedido como "plano contínuo" (held shot, sem corte, câmera estilo After Effects): complemento `motionmaxxing` (`complementos.md`).

## Visual
- Um protagonista por vez. Fundo sólido e limpo quando é tela de motion; interface simulada (cursor, toggle, chip) quando explica produto.
- Efeitos (glow, raios de luz, 3D, lag) com moderação: 1 ou 2 por peça, nos destaques.
- **Três camadas** (motion-skills): herói (o que o olho segue), apoio (reage 1–2 f depois: sombra, rótulo) e textura (fundo lento, sem pedir atenção). No máximo ~1/3 dos elementos em movimento ao mesmo tempo; o resto segura.
- **O que carrega o sentido assenta:** número, nome, preço e marca ficam parados ≥ 2U (contador: 3U; marca no fecho: ≥ 1 s) antes da troca.

## Receita: lower third (nome e cargo)
Com a peça `Card` (opaca; título 64 px, texto 40 px; posicionada pelo centro `x,y` e `largura`):
- Ancorada à esquerda: `x = 35 + largura/2`; `y` acima da margem de baixo (672 px no Reels), fora do rosto e da zona proibida do cliente (`conferir` avisa).
- Entra por `Movimento` "Entra da lateral" (`freio`) com fade; sai com `arranque`. Dura 3–5 s e aparece só 1 vez por pessoa.
- Não aparece junto de lettering na mesma faixa. Nome em 1 linha, cargo em 1 linha.

## Receita: tipografia cinética (granularidade)
Escolha pelo clima da frase, com os estilos que o template já tem: calmo → `linha`; energético → `palavra` ou `karaoke`; `letras` só em texto curto (máscara/revelação por letra arrisca cortar acento). Uma palavra por camada, no tempo da fala. Uma granularidade por trecho; mude só na virada.

## Checklist de motion (entra na conferência)
- [ ] Tempos em múltiplos de U (ou U/2).
- [ ] Toda entrada passa do ponto e assenta; nenhuma para seco.
- [ ] Toda entrada e saída com fade.
- [ ] Nada se mexe à toa depois de pousar.
- [ ] Grupos em cascata de 1–2 f.
- [ ] Texto palavra a palavra, no tempo da fala, sem máscara cortando acento.
- [ ] Sombra só onde precisa, no bloco, sem fantasma.
- [ ] Quadro 0 já pronto (nada vazio no primeiro quadro); nenhum trecho congelado.
- [ ] Texto sem colisão na transição; SFX audível sem estourar.
