---
name: entregar
description: "Editor Pro, etapa 5: conferência final (checklist do cliente, acabamento e motion), render 1080x1920, volume medido e entrega em Finalizados. Aberta pela /editar."
---

# entregar
Fecha o vídeo (Sonnet).

Antes: ler `../editar/regras.md` (§5 e §6) e o checklist de `../editar/motion.md`. Se `montar` e `som` não estiverem `concluido` (ou `nao_precisa`), parar.

- **Lê:** `ep.py status <pasta>`, última prévia aprovada, `perfil-edicao.md` (checklist do cliente).
- **Escreve:** `<cliente>/Finalizados/AAAA-MM-DD_tema.mp4` (o mesmo nome a cada rodada: sobrescreve) e uma linha em `_EDITOR-PRO/entregas.txt`.

## Passo a passo
1. `ep.py conferir <pasta>`: nenhum `✗`. Ler `_EDITOR-PRO/decisoes.md` e conferir que tudo ali foi respeitado.
2. **Checklist** (sim/não, curto): margens do Reels; sem viúva; rosto livre; texto fluido sem fantasma; quadro 0 pronto; nada congelado; sem buraco entre cenas; cor consistente entre planos; texto sem colisão na transição; sem dado não confirmado nem dado sensível à mostra (cliente, pessoa, chave, endereço interno em print ou b-roll de tela); pedido inteiro atendido (cada ponto pedido tem cena) e nenhuma informação repetida em duas cenas; texto de leitura legível no celular (quadro reduzido a ~480 px de largura); logo no padrão do cliente; sem sílaba solta; fecho suave, com a marca parada ≥ 1 s (fecho `logo` de ≥ ~2 s); SFX audível sem estourar. Item com "não" volta para a etapa dele (no máximo 3 rodadas; o que sobrar vai ao usuário).
3. **Folha de aprovação (antes do render, que é lento):** monte um texto curto para o usuário com: a folha da prévia (`ep.py folha _EDITOR-PRO/previa.mp4 --quadros 12`), a lista de cortes (`base.cortes.json`), os textos na tela, os SFX (tempo e arquivo) e os avisos do `conferir`/`checar`. Olhe você primeiro e corrija o que estiver errado; depois mostre e **espere o "sim"**. Registre a aprovação no `decisoes.md`. Mudança visual que o usuário ainda não viu volta por esta folha antes de renderizar. (Adaptado do ghost-editor; hoje é manual: ver TODO `ep.py aprovacao`.)
4. **Render final:** `ep.py render <pasta>` em segundo plano (vai para `_EDITOR-PRO/final.mp4`).
5. **Medir e olhar:** agente `conferente` com a pasta e "final" (roda `checar --final`, `revisar --final` e a folha de 12 quadros com a régua de `../editar/revisao.md`). Nenhum `error`.
6. **Entregar:** copie para `Finalizados/` do cliente (sem pasta de clientes: `Finalizados/` ao lado dos brutos) com o nome `AAAA-MM-DD_tema.mp4`, sobrescrevendo se já existir. Avise o caminho.

## Fechamento
`ep.py historico <pasta> --gravar` (registra a direção e o desenho deste vídeo, para o próximo variar). `ep.py etapa <pasta> entregar=concluido`, diga quantos aprendizados ficaram anotados e sugira `/editar aprendizados` se houver.
