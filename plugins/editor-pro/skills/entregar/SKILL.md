---
name: entregar
description: "Editor Pro, etapa 5: conferência final (checklist do cliente, acabamento e motion), render 1080x1920, volume medido e entrega em Finalizados. Aberta pela /editar."
---

# entregar
Fecha o vídeo sem parar: roda direto depois da prévia aprovada.

Antes: ler `../editar/regras.md` (§5 e §6) e o checklist de `../editar/motion.md`. Se `montar` e `som` não estiverem `concluido` (ou `nao_precisa`), parar.

- **Lê:** `ep.py status <pasta>`, última prévia aprovada, `perfil-edicao.md` (checklist do cliente).
- **Escreve:** `<cliente>/Finalizados/AAAA-MM-DD_tema.mp4` (o mesmo nome a cada rodada: sobrescreve) e uma linha em `_EDITOR-PRO/entregas.txt`.

## Passo a passo
1. `ep.py conferir <pasta>`: nenhum `✗`. Ler `_EDITOR-PRO/decisoes.md` e conferir que tudo ali foi respeitado.
2. **Checklist** (sim/não, curto): margens do Reels; sem viúva; rosto livre; texto fluido sem fantasma; quadro 0 pronto; nada congelado; sem buraco entre cenas; cor consistente entre planos; texto sem colisão na transição; sem dado não confirmado nem dado sensível à mostra (cliente, pessoa, chave, endereço interno em print ou b-roll de tela); pedido inteiro atendido (cada ponto pedido tem cena) e nenhuma informação repetida em duas cenas; texto de leitura legível no celular (quadro reduzido a ~480 px de largura); logo no padrão do cliente; sem sílaba solta; fecho suave, com a marca parada ≥ 1 s (fecho `logo` de ≥ ~2 s); SFX audível sem estourar. Item com "não" volta para a etapa dele (no máximo 3 rodadas; o que sobrar vai ao usuário).
3. **Sem nova aprovação:** a prévia aprovada é a aprovação; o render final usa o mesmo roteiro. Registre no `decisoes.md` "prévia aprovada em <data>". Só volte ao usuário se o checklist obrigar a mudar algo que ele ainda não viu.
4. **Render final:** `ep.py render <pasta>` em segundo plano (vai para `_EDITOR-PRO/final.mp4`).
5. **Medir:** `ep.py checar <pasta> --final` (volume e erros). Nenhum `error`. O agente `conferente` com "final" só se algo mudou depois da prévia aprovada.
6. **Entregar:** copie para `Finalizados/` do cliente (sem pasta de clientes: `Finalizados/` ao lado dos brutos) com o nome `AAAA-MM-DD_tema.mp4`, sobrescrevendo se já existir. Avise o caminho.

## Fechamento
`ep.py historico <pasta> --gravar` (registra a direção e o desenho deste vídeo, para o próximo variar). `ep.py etapa <pasta> entregar=concluido`, diga quantos aprendizados ficaram anotados e sugira `/editar aprendizados` se houver.
