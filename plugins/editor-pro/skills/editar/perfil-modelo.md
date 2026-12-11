# Ficha de estilo do cliente (`<cliente>/perfil-edicao.md`)

Complementa o `design.json` (cores, fontes, zonas proibidas, logo: criado por `ep.py marca`). A ficha guarda o resto do gosto: ritmo, texto, transições, som e o que o cliente recusa. Feita UMA vez por cliente e reaproveitada em todo vídeo dele. É o que evita testar estilo do zero (o maior gasto de tokens). Curta: no máximo ~40 linhas.

## Como montar (`/editar estilo <cliente>`)
1. Peça 1–2 referências (vídeo do próprio cliente já aprovado, ou de quem ele admira) e o logo/kit.
2. Por referência, só números e uma folha: `ep.py folha <ref> --quadros 12` (uma imagem) e `ep.py medir <ref>`. Nada de quadro a quadro. Cores e fontes vistas vão para o `design.json` (`ep.py marca <pasta>`).
3. Preencha os campos abaixo. O que não der para ver, pergunte em UMA mensagem.
4. Mostre a ficha e grave só com o "sim". Depois, os aprendizados do cliente entram aqui (`/editar aprendizados`).

## Campos
```
# Perfil de edição — <Cliente>
Referências: <arquivos/links> (atualizado dd/mm/aaaa)

## Visual
Cores: principal #...  apoio #...  texto #...
Fontes: títulos <fonte/peso> | texto <fonte/peso>
Lettering: <tamanho, caixa alta?, destaque em cor?, posição: faixa média/baixa>
Legenda: sim/não — estilo <...>
Logo/marca d'água: sim/não — onde
Cor do vídeo: <preset do motor + intensidade, ex.: clean-studio 0.6, grão 0.1> (lista em `../montar/roteiro.md`, campo cor)

## Ritmo
Velocidade: calmo / médio / acelerado — algo novo a cada <n> s
Cortes: punch-in sim/não | b-roll <muito/pouco>
Transições preferidas: <2–3, ex.: blur, flash, zoom>  Evitar: <...>
Motion: <cards de número, listas, telas cheias...>

## Som
SFX: <muito/pouco, tipos que combinam>
Trilha: sim/não — clima <...> — troca no meio: sim/não
Voz: -14 LUFS (padrão)

## Nunca
- <o que o cliente já recusou>
```
