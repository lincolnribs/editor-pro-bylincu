# Direção criativa

Ferramentas para o plano sair pensado, não padrão. Ponto de partida, não regra: o que conta é a ideia deste vídeo.

## Dicionário: o sentido da frase escolhe o desenho
| A frase é… | Desenho que costuma funcionar | Por quê |
|---|---|---|
| **Gancho / promessa** | `palavra` + `pop` grande, ou `hierarquia` com a palavra-chave gigante | Uma ideia de cada vez prende o olho no 1º segundo |
| **Pergunta** | `maquina` (digitando), ou `linha` com a pergunta inteira e pausa | Dá tempo de o espectador pensar junto |
| **Número / resultado** | `Contador` + `hierarquia` (o número na condensada) | Número subindo é prova sentida, não lida |
| **Lista / passos** | `Lista`, ou `palavra` trocando item a item | Cada item ganha o próprio momento |
| **Contraste (antes × depois, X não, Y sim)** | `hierarquia` (o lado certo gigante), ou dois textos em lugares opostos | O tamanho mostra o que importa |
| **Termo técnico / conceito** | `marca-texto` no termo, ou `caixa` | Destaca sem gritar; parece anotação |
| **Emoção / história** | `karaoke` lento, pouco texto, `mascara` ou `blur` suave nas trocas | O texto acompanha a voz, não compete com ela |
| **Virada / revelação** | `palavra` + `impacto` + `flash` ou `zoom`, depois respiro | O maior impacto do vídeo, uma vez só |
| **Fala com o rosto de lado** | `lateral` do lado livre | Usa o espaço vazio do quadro |
| **CTA / fecho** | `caixa` ou `cartela` com a ação clara | Precisa ser lido em 1 segundo |
| **Frase que se explica sozinha** | nenhum texto | Respiro também é ritmo |

## Famílias de caminho (para montar os 3)
Misture e renomeie; não use igual em vídeos seguidos do mesmo cliente.
- **Manchete:** `hierarquia` e `impacto` nos argumentos, `palavra` no gancho, cortes secos com `obturador`/`flash`. Energia alta, jornalística.
- **Conversa:** `karaoke` e `legenda` discreta, quase sem peças, entrada `corte` e corte seco. Próximo, confiável, calmo.
- **Aula:** `caixa`, `marca-texto` e `Lista`, transições `zoom` para "aproximar o conceito". Didático, organizado.
- **Pulso:** `palavra` trocando no ritmo da fala, `pop` e `letras`, `camera` (chicote) entre ideias. Rápido, para público jovem.
- **Editorial:** `lateral` com o rosto de lado, tipografia grande e respiro, poucas trocas, `tracking` e `mascara` lentos. Sofisticado, premium.
- **Prova:** `Contador`, `Card` e `Pilula` sustentando números e benefícios, `zoom` no número-chave. Comercial, venda.

### Estilos nomeados (ghost-editor)
O nome da família é a forma de conversar ("vai de Conversa"). Equivalência com os estilos do ghost-editor: `clean` → Conversa · `editorial`/`cinematic` → Editorial · `meme`/`kinetic`/`pop` → Pulso · `launch`/product-page → Prova · caption-news/news-package → Manchete · explainer/step-deck → Aula.
- A energia da pessoa decide mais que o tema: aula calma em Pulso soa errado; lançamento animado em Conversa fica sem graça.
- Não misture os movimentos-assinatura de duas famílias no mesmo vídeo.
- Mantendo a casa: troque a cor de destaque e a trilha, a ordem e o tipo das cenas, e traga **um** movimento novo por vídeo; o resto é o que já funcionou.
- Variação do cliente com nome próprio (ex.: "Conversa da Dra. Ana": karaoke lento + `mascara` + serifa): grave no `perfil-edicao.md` (campo Ritmo) e use como ponto de partida; o plano só muda o momento-assinatura.

## Tipografia que quebra o template
- **Fontes do pacote** (`template/media/fontes/catalogo.json`, 14 famílias com acento): escolha pelo tom do cliente e use pelo nome em `tema.fonte` (texto), `fonteImpacto` (condensada/título) e `fonteSerifa`. Montserrat e Anton não são obrigatórias: Poppins ou DM Sans para tom acolhedor/sóbrio, Sora ou Space Grotesk para tech, Syne para criativo, Playfair para premium, Bebas Neue no lugar da Anton quando pedir algo mais leve. Fonte do cliente (`design.json`) sempre vence. No máximo 2 famílias por vídeo (3 com a serifa de destaque).
- Misture famílias com intenção: frase na sans, **palavra-chave em serifa itálica** (`destaqueFonte: "serifa"`) para elegância, emoção, sofisticação; na **condensada** (`"impacto"`) para força, número, urgência.
- Mude a escala de propósito: uma palavra 2× maior diz mais que uma frase inteira em negrito.
- Mude o lugar: topo, centro, lateral, embaixo; o olho acompanha o que se move.

## Como saber se ficou genérico
- Se trocar a transcrição por outra, o plano continua servindo? Então está genérico.
- Todos os textos têm o mesmo tamanho, lugar e entrada? Genérico.
- Existe um momento-assinatura que só este vídeo tem? Se não, crie.
- O texto repete tudo o que a pessoa fala? Corte metade: destaque só o que importa.
- O caminho escolhido é igual ao do último vídeo do cliente (`ep.py historico`)? Mude pelo menos a linguagem do texto e o momento-assinatura.
