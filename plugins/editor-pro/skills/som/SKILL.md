---
name: som
description: "Editor Pro, etapa 4: SFX nas ações e respiros, trilha pela emoção e volumes medidos (voz -14 LUFS, trilha ~10 dB abaixo). Aberta pela /editar."
---

# som
O som entra logo depois da montagem, sobre a imagem conferida, sem parada no meio. Menos é mais.

Antes: ler `../editar/regras.md` (§6). Se `montar` não estiver `concluido`, parar.
A trilha já foi escolhida e autorizada no plano: baixe-a sem perguntar de novo. Sem trilha no plano, escolha uma pelo clima (`../editar/bancos.md`) e pergunte só na mensagem da prévia.

- **Lê:** som por cena no plano, `_EDITOR-PRO/edicao/roteiro.json`, `perfil-edicao.md`.
- **Escreve:** `sfx` e `trilha` no roteiro, `_EDITOR-PRO/som.txt`, prévia nova. Entrega padrão: só o `.mp4` pronto para postar (vídeo + voz + trilha + SFX, masterizado). Stem de SFX (`ep.py mixar <pasta> --stem`) só se o usuário pedir.

**Nesta etapa não se renderiza a imagem.** A imagem aprovada fica em cache (`imagem-previa.mp4`) e o `ep.py mixar <pasta>` soma voz + SFX + trilha com FFmpeg em menos de 1 s. Ajustou um volume? `ep.py mixar` de novo.
- **Próximo:** aprovada a prévia, o entregar roda direto.

## Ofício
1. **O som segue o que se vê.** Ação visível pede som (transição, peça entrando, número batendo, câmera rápida); o que não aparece, não. Corte invisível (punch-in) não leva som.
2. **Um protagonista por momento**, no máximo 3 camadas (principal, grave só nos momentos fortes, apoio).
3. **Sincronia:** impacto no quadro do evento; whoosh com o **pico** no quadro da troca (use `pico` no roteiro); pop, clique e plim começam no evento.
4. **Respiro:** nada nos ~0,5 s antes do maior impacto. O maior impacto do vídeo vai no gancho.
5. **Combina com o movimento:** grande e lento → whoosh grave e longo; pequeno e rápido → curto e agudo; número → contador/plim; dinheiro → caixa; foto → obturador.
6. **Variar:** não repetir o mesmo arquivo em ~20 s. Exceção: sequência rápida (itens de lista, contagem): alterne dois arquivos e desça o `volume` em degraus (ex.: 0.5 → 0.4 → 0.3); o aviso do `conferir` é só informativo, aceitável se justificado.
6b. **Som real da ação:** ação com som próprio (clique, digitação, obturador, passos) leva o som daquela ação, não um whoosh genérico; sem o arquivo na biblioteca, use `sfx_extra` ou deixe sem som. `beep` e `notificacao` soam como alerta de sistema: só quando o vídeo trata de alerta ou app.
6c. **Imagem mudou depois do som?** O `t` dos SFX e das `pausas` é segundo absoluto e não acompanha a cena: reconfira todos antes de mixar.
6d. **Fecho com logo ou cartela** (só se o plano pediu): `riser` opcional até o quadro da marca, `impacto` quando ela assenta e um `sucesso-plim` leve depois.
7. **Nível:** todos os SFX no mesmo nível entre si, bem abaixo da voz.

## Biblioteca
`ep.py sfx` lista as categorias; `ep.py sfx <categoria>` mostra duração e tempo até o pico. Copie os escolhidos para `_EDITOR-PRO/edicao/media/sfx/`. **Não compense nível nem pico à mão:** o `mixar` mede cada som, iguala todos pela loudness (≈ -24 LUFS, 10 dB sob a voz) e alinha o pico no `t` sozinho. `volume` só ajusta o gosto: 0.5 = nível padrão, 1 = +6 dB, 0.25 = -6 dB. Pasta própria do usuário: `ep.py config sfx_extra="<pasta>"` (e `ep.py sfx-indice "<pasta>"` uma vez).

## Trilha
A do plano. Pela emoção da mensagem (`../editar/bancos.md`, seção Música). Ensino e saúde: calma (piano, ambient).

**O que o `mixar` já faz sozinho:** fade de entrada e saída; a trilha fica **mais baixa sob a fala** (no `volume`) e **volta a subir `subida` dB (padrão 4) em cada respiro da voz** (≥0,6 s), com rampas de 0,25 s: é o ducking, abaixar a música sob a voz e devolver nas pausas. Não precisa automatizar volume à mão.

**Ofício da trilha**
1. **Uma trilha só é o padrão.** A variação vem do volume (sobe nos respiros, some na pausa), não de trocar a música.
2. **Trocar só na virada do vídeo** (problema → solução, antes → depois, chamada final), no máximo uma vez num Reels. A troca cai num respiro ou numa transição, nunca no meio de uma frase, e leva um whoosh ou impacto por cima. `cruzar` 1–2 s; as duas trilhas no mesmo clima e andamento parecido.
3. **Pausa de efeito:** a música some ~0,5 s antes da frase mais forte (o gancho ou a revelação) e volta junto com um impacto. Uma ou duas por vídeo.
4. **Começo e fim:** o vídeo abre com a trilha já tocando (sem fade longo, `desde` no trecho com energia); o fim acompanha o fecho e não corta seco.
5. **Trilha e SFX não brigam:** nos impactos grandes, a pausa de efeito abre espaço.

**Formato no roteiro** (o simples continua valendo: `{"arquivo": "trilha.mp3", "volume": 0.07}`):
```json
"trilha": {
  "secoes": [
    {"arquivo": "calma.mp3", "de": 0, "volume": 0.07, "desde": 12},
    {"arquivo": "energia.mp3", "de": 14.2, "volume": 0.06, "cruzar": 1.5}
  ],
  "pausas": [{"t": 9.4, "dur": 0.6}],
  "subida": 4,
  "abaixar": true
}
```
`de` = segundo em que a seção entra (vai até a próxima); `desde` = de onde tocar a música; `pausas` = silêncio de efeito em `t` por `dur`; `abaixar: false` desliga a subida nos respiros (a trilha fica sempre no `volume`).

## Medição (sempre medir, nunca chutar)
1. Cada trilha isolada com o mesmo ganho: `ep.py medir _EDITOR-PRO/edicao/media/<trilha>.mp3 --ganho <volume>` → ≈ -24 LUFS (≈10 dB abaixo da voz), nunca abaixo de -30. Duas seções: a mesma loudness, para a troca não pular de volume.
2. `ep.py mixar <pasta>` (já mede o master e põe o limitador) e `ep.py checar <pasta>`: volume, pico, trilha sob a voz e som que corta seco. Um SFX que estoura ou some: `--ini <s> --dur 1`.
3. Registre tudo no `som.txt`.

## Fechamento
**Esta é a segunda parada.** Antes de mostrar, o agente `conferente` confere a prévia (imagem e som de uma vez) e você corrige o que ele achar. Mostre: o caminho da prévia, os números numa linha (voz, trilha, master) e o que pede atenção, se houver. Uma pergunta: "Aprovo e entrego?". `ep.py etapa <pasta> som=aguardando_aprovacao`.
Ajustes por tempo ("o whoosh do 5 s mais baixo") ou por cena (volta à montagem e remixa). Aprovado → `som=concluido` e abra o entregar em seguida.
