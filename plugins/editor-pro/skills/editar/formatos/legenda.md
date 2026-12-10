# legenda (vídeo já editado: só legendar ou melhorar o áudio)

**Etapas:** preparar → montar → entregar (plano e som `nao_precisa`, salvo pedido).
**ASL alvo:** não se aplica (o vídeo já está editado e não se corta). O ritmo vem da legenda: frases curtas de 3–5 palavras.

- **Voz:** limpar **sem cortar** (`ep.py voz video.mp4 -o base.mp4`): a duração e a edição ficam iguais. Música já mixada no vídeo: não limpar (estraga a trilha); pedir a versão sem música ou só legendar.
- **Legenda:** frases curtas (3–5 palavras), sem pontuação no fim, nomes e marcas corrigidos, `tipo: "legenda"`, sem viúva. Faixa fora do rosto e acima de rodapés ou cards que o vídeo já tem.
- Sem punch-in, sem zoom, sem corte (`base.punchIn: false`).
