---
name: preparar
description: "Editor Pro, etapa 1: inventário dos brutos, conversão 1080x1920 30 fps, folha por take, cor medida e transcrição. Aberta pela /editar."
---

# preparar
Transforma brutos em algo que o Claude lê barato. Não escolhe take nem corta.

Antes: ler `../editar/regras.md` (uma vez por sessão) e o guia do modelo em `../editar/formatos/`. `ep.py` = `python "<pasta do plugin>/scripts/ep.py"` (plugin = dois níveis acima desta skill).

- **Lê:** `ep.py status <pasta>`, `perfil-edicao.md` do cliente (se existir).
- **Escreve:** `_EDITOR-PRO/inventario.txt`, `_EDITOR-PRO/midia/`, `_EDITOR-PRO/folhas/`, `_EDITOR-PRO/transcricao/*.txt`, notas no estado.
- **Próximo:** `/editar` → plano.

## Passo a passo
1. `ep.py etapa <pasta> preparar=em_andamento`.
2. **Inventário:** `ep.py inventario <pasta> <brutos ou pasta>`. Mostre só os alertas. Só os brutos do pedido (se o cliente tem plano de conteúdo com takes escolhidos, só esses).
3. **Converter:** `ep.py converter <pasta>` (1080x1920, 30 fps CFR, rotação respeitada; nunca mexe no bruto). Horizontal: avisar que vai recortar no centro.
4. **Folha por take:** `ep.py folha _EDITOR-PRO/midia/<take>.mp4 --quadros 12` (vai para `_EDITOR-PRO/folhas/`). Olhe UMA folha por take e anote uma linha: o que mostra, fala ou b-roll, melhor trecho (s), problemas (tremido, foco, mão na frente), gancho potencial (abre forte?), reação (olhar, riso, emoção), uso sugerido (fala, b-roll, abertura, fecho) e nota de qualidade de 1 a 5 (foco, exposição, tremida, áudio, atuação).
5. **Cor:** `ep.py cor _EDITOR-PRO/midia/*.mp4`. Anote só os takes que precisam de correção e o filtro sugerido (a correção é feita na montagem, take a take). **Cor consistente entre planos:** compare os números que o `ep.py cor` mostra por take (Y = brilho, temp = temperatura, sat = saturação). Se os takes do mesmo vídeo diferirem claramente entre si (um mais escuro, outro amarelado), escolha um take de referência (o melhor pela folha) e anote nos outros o ajuste para chegar perto dele, mesmo que sozinhos pareçam "ok".
6. **Com fala** (talking-head, narrado, comercial, legenda): `ep.py transcrever <pasta>` em segundo plano. Leia só os `.txt` (por frase). Trecho com som e sem palavra: retranscreva aquele take sozinho antes de concluir que não tem fala.
   **Muletas e retakes:** depois da transcrição, `ep.py muletas <pasta>` lista candidatos (só lê, não corta): hesitações (`ahn`, `hum`, `ééé`), palavras de apoio coladas numa pausa (`tipo`, `né`, `então`, `é...`), trecho repetido (`a gente a gente`) e frase que volta (retake). Anote a contagem por take em `obs` ("5 muletas, retake em 0:41"); quem decide o corte é o plano. O Whisper costuma omitir `ahn` e `hum`: se o take soa travado e a lista veio vazia, ouça o trecho.
7. **Sem fala** (reels-produto, aftermovie): anote se o som original vale (ASMR) ou é descartável.
8. **Perfil do cliente:** se não existir `perfil-edicao.md`, avise que o plano vai fazer 3–4 perguntas de estilo (cores, fontes, ritmo, trilha) e criar um simples.
9. Grave as notas: `ep.py set <pasta> takes '[{"take":"C001","tipo":"fala","melhor":"2.0-9.5","cor":"amarelado","obs":"...","gancho_potencial":true,"reacao":"...","uso_sugerido":"abertura","nota":4}]'`. Os campos novos (`gancho_potencial`, `reacao`, `uso_sugerido`, `nota`) são opcionais: o `ep.py` guarda o bloco como está, então projetos antigos continuam funcionando.

## Fechamento
Tabela curta: take × tipo × melhor trecho × gancho potencial × reação × uso sugerido × nota × observação (só as colunas que têm algo). `ep.py etapa <pasta> preparar=concluido` (sem pedir aprovação, salvo alerta) e seguir com `/editar` nesta conversa.
