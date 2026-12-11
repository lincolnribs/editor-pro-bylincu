---
name: montar
description: "Editor Pro, etapa 3: monta o plano aprovado no motor HyperFrames (voz, cor, cortes, texto cinético, peças, transições) e entrega a prévia já conferida. Aberta pela /editar."
---

# montar
Executa o plano aprovado. Não muda escolha criativa sem perguntar (Opus).

Antes: ler `_EDITOR-PRO/decisoes.md`, `../editar/regras.md`, `../editar/motion.md`, `roteiro.md` (nesta pasta) e o guia do modelo. Módulos de motion escolhidos: `../editar/complementos.md`. Se `plano` não estiver `concluido` (ou `nao_precisa`), parar.

- **Lê:** `ep.py ver <pasta> plano`, `_EDITOR-PRO/plano.md`, `perfil-edicao.md`, kit do cliente.
- **Escreve:** `_EDITOR-PRO/edicao/` (`roteiro.json`, `media/`, `extras.js` se houver peça sob medida; o `_EDITOR-PRO/hf/` é gerado a cada render), `_EDITOR-PRO/previa.mp4` (sempre o mesmo arquivo).
- **Próximo:** `/editar` → som (reels-produto: o som entra aqui e o próximo é entregar).

## Regra que mais economiza
**Você não escreve tempos de palavra.** Escreva cada texto só com a frase (como foi dita), o estilo e a entrada. O `ep.py render` acha a frase na fala e preenche `inicio`, `tempos` e `fim` (já sem colisão). Se a frase aparece duas vezes, ponha `"perto": <segundo>`.

## Passo a passo
1. `ep.py etapa <pasta> montar=em_andamento` e `ep.py projeto <pasta>` (cria `_EDITOR-PRO/edicao/`, liga `_EDITOR-PRO/midia` em `media/midia/` e aplica o `design.json` do cliente: não escreva cores nem fontes à mão). Faltou o motor: pedir o "sim" e `ep.py instalar motor`.
2. **Voz (com fala):** `ep.py voz --lista _EDITOR-PRO/takes.txt -o _EDITOR-PRO/edicao/media/base.mp4 --cortar-silencios --respiro 0.14 --escala 1080x1920` (um caminho só: DeepFilterNet, ou FFmpeg se ele falhar; não tente reinstalar). Depois `ep.py transcrever <pasta> _EDITOR-PRO/edicao/media/base.mp4` e leia o `base.txt`: nenhuma palavra sumiu, nenhum corte no nome da marca, nenhuma sílaba solta. Confira cada emenda (seção abaixo).
3. **Cor:** só nos takes anotados no preparar, com o filtro do `ep.py cor`, take a take. Se o preparar pediu cor consistente entre planos, corrija os takes diferentes em direção ao take de referência e confira na folha da prévia que a troca de plano não pula de cor. Talking head: corrija antes da voz (o `takes.txt` aponta para os corrigidos).
4. **Roteiro:** `_EDITOR-PRO/edicao/roteiro.json` cena a cena, com a direção e os componentes do plano. `base.trechos` = o conteúdo de `media/base.cortes.json`. Peça sob medida só em `extras.js` (como escrever: `hyperframes.md`; qual curva para qual sensação: `curvas.md`, ler só quando houver movimento sob medida ou peça `Movimento`); guarde-a também em `<cliente>/kit-codigo/`.
5. **Módulos de motion:** a ponte de `../editar/complementos.md`.
6. **reels-produto:** trilha e som original aqui (regras da etapa som).
7. **Conferir o roteiro:** `ep.py conferir <pasta>`. Corrija todo `✗`.
8. **Prévia:** `ep.py render <pasta> --previa`: calcula os tempos, **bloqueia** se a conferência achar problema (viúva, margem, zona proibida do cliente, buraco), renderiza a imagem no HyperFrames e mixa o som. Log em `_EDITOR-PRO/hf/`, nunca no chat.
9. **Conferência automática:** `ep.py checar <pasta>` (check do HyperFrames: contrato, área segura das redes, texto sobre o rosto, contraste; e o volume do vídeo). Corrija todo erro; aviso de contraste ou borda, confira no quadro antes de mexer.
10. **Olhar como diretor de arte** (`../editar/revisao.md`): `ep.py revisar <pasta>` (tiras de quadros seguidos em cada entrada e transição) e, se precisar do todo, `ep.py folha _EDITOR-PRO/previa.mp4 --quadros 12`. Delegue ao agente `conferente` do plugin (pasta do vídeo + "previa"): ele roda checar, revisar e folha e devolve só os pontos; as imagens não entram nesta conversa. Sem subagente, olhe uma vez. Junto, chame o agente `diretor` no modo `revisao` (pasta + "revisao"): ele assiste como espectador e diz onde deslizaria o dedo e o que a referência faz que este não faz. Corrija os graves dos dois e renderize de novo **antes** de mostrar (no máximo 3 rodadas: o que sobrar vai para o usuário, dito com clareza).

## Emendas da voz (conferir cada corte)
Adaptado do video-use, do auto-editor e do ghost-editor.
- **Onde cortar:** no meio do silêncio, nunca dentro da palavra. Silêncio de ~0,4 s ou mais é o corte mais limpo; pausa de 0,15–0,4 s serve com conferência; abaixo de ~0,15 s é meio de frase, não corte. No `takes.txt`, deixe margem: início ~0,10 s antes da primeira palavra e fim ~0,15 s depois da última, sem passar do início da próxima palavra (a margem absorve a imprecisão do tempo das palavras). O `voz` já faz fade de 10/12 ms em cada trecho: não precisa de mais.
- **Respiro:** o padrão `--respiro 0.14` é apertado. Nas famílias calmas (Conversa, Editorial) teste 0,25–0,35 e compare a prévia; não mude o padrão sem testar.
- **Conferir todas as emendas:** os trechos estão em `base.cortes.json` (`quadro_saida`/30 = segundo da emenda). Retranscreva a base e leia o `.txt` em volta de cada emenda: a frase continua inteira e natural, sem sílaba solta nem palavra pela metade. Rode `ep.py muletas` na base: o que aparecer ali é muleta ou retake que ficou. Em emenda duvidosa (salto de imagem, estalo), até 4 quadros soltos com `ep.py folha base.mp4 --em <s>` um pouco antes e depois da emenda.

## Resumo e revisão
Não pare aqui: com a imagem pronta e conferida, `ep.py etapa <pasta> montar=concluido` e abra a etapa `som` em seguida (o mixar leva segundos). O usuário vê uma prévia só, já com som. Modelo sem etapa som (`reels-produto`, `legenda`): a prévia desta etapa é a parada; `montar=aguardando_aprovacao`. Cada pedido do usuário que vale até o fim do vídeo vai para `_EDITOR-PRO/decisoes.md`. Ajuste de imagem pedido na prévia volta aqui por id de cena, sobrescrevendo a mesma prévia, e o som é remixado sozinho. Template novo do plugin num projeto antigo: `ep.py projeto <pasta> --atualizar`.
