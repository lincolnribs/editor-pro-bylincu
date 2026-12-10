# talking-head (pessoa falando para a câmera)

**Etapas:** todas. Base técnica completa.
**ASL alvo (duração média de plano, convenção):** 2–4 s. Aqui o plano conta também a troca visual (punch-in, b-roll, texto novo), não só o corte de imagem.

- **Preparar:** transcrever todos os takes de fala; separar fala × b-roll pela folha.
- **Plano:** decupagem por frase (o último take completo costuma ser o melhor, mas, se conflitar com um take de emoção mais genuína, vale a emoção: emoção > história > ritmo; nunca cortar no meio da frase; nome da marca nunca cortado). Gancho = a frase mais forte, com movimento em 1–2 s. Texto onde soma, desenhado pelo sentido de cada frase (`../plano/direcao.md`): gancho, número, contraste e virada com desenhos diferentes; legenda discreta só onde não há lettering (se o cliente usa legenda). B-roll nos argumentos. Faixa de texto fora do rosto.
- **Montar:** `ep.py voz --lista takes.txt -o base.mp4 --cortar-silencios --respiro 0.14 --escala 1080x1920` → base + `base.cortes.json`; retranscrever a base e conferir que nenhuma palavra sumiu nem sobrou sílaba solta. Punch-in alternado ligado (`base.punchIn`).
- **Muletas e emendas:** `ep.py muletas` no preparar, decisão no plano (`takes.txt` dividido), conferência de cada emenda no montar.
- **B-roll em Reels (A/B/C):** A = a pessoa sozinha; B = apoio sem cobrir o rosto (peça ou texto na faixa livre, `Card` como lower third: `../motion.md`); C = cobertura inteira (`broll`/`Fundo`). Alterne e abra com A.
- **Reenquadramento vertical por rosto** (vídeo deitado): hoje é `ep.py converter --x` e `folha --grade` para achar o rosto; rastreio automático é TODO.
- **Para ficar excelente:** destaque de uma palavra por lettering na cor da marca; CTA ou marca nos últimos 2 s; efeito sobre a pessoa (texto atrás da cabeça, flash só nela) pelo complemento `effects`.
- **Só montar os takes** ("corta os erros e os silêncios", sem motion): mesma decupagem, sem lettering, b-roll nem SFX; punch-in continua.
