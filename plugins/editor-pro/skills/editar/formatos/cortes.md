# cortes (vídeo longo → vários Reels)

Live, podcast, aula ou entrevista que vira 3–5 Reels de 20–60 s. Cada corte é um talking head curto; o que muda é achar os trechos.
**ASL alvo (duração média de plano, convenção):** 2–4 s, como talking head curto. Aqui o plano conta também a troca visual (punch-in, b-roll, texto novo), não só o corte de imagem.

**Etapas:** todas, mas o `preparar` e o `plano` acontecem UMA vez para o vídeo longo; depois cada corte vira uma pasta própria e segue `montar → som → entregar` como `talking-head`.

- **Preparar (uma vez):** `ep.py baixar <link>` se veio por link (só conteúdo do cliente ou com direito de uso). `ep.py converter` com reenquadramento vertical no rosto e `ep.py transcrever` do longo inteiro. Ler só o `.txt` por frase, nunca a folha do vídeo todo (um longo tem centenas de quadros: folha só dos trechos escolhidos).
- **Plano (uma vez): achar os cortes.** Proponha 3–5 trechos numa tabela curta: `início–fim · gancho (a 1ª frase) · por que funciona`. Um bom corte:
  - abre com uma frase que se entende sozinha e prende (pergunta, número, opinião forte, "o erro que…"); se o gancho está no meio, ele vai para o começo (cortar o trecho e repetir a frase no início);
  - fecha uma ideia inteira (sem "como eu disse antes", sem depender do resto da conversa);
  - 20–60 s depois de cortar os silêncios; um assunto só.
  O usuário escolhe. Para cada escolhido: `ep.py novo <pasta-do-corte> cliente=... modelo=talking-head tema="..."` com `takes.txt` apontando o trecho do longo (início/fim).
- **Montar, som, entregar:** iguais ao `talking-head`. Entre os cortes do mesmo longo, variar o desenho do gancho e a transição de abertura; a identidade é a mesma.
- **Duas pessoas (entrevista, podcast):** o reenquadramento segue quem fala; legenda com a cor de destaque só em quem é o cliente.
