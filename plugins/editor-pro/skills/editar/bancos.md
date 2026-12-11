# Bancos de mídia (B-roll, música, SFX, textura, ícone)

Onde buscar o que falta no vídeo e como escolher sem cair no "banco de imagem genérico" (erro 6 de `repertorio.md`). Leem: `plano` (material que falta, trilha), `som`, `montar`. Regra fixa: **só fontes que liberam uso comercial para qualquer pessoa**, sem exigir conta paga, já que quem usa o plugin edita para clientes. Licenças mudam: confira a página do item antes de baixar e anote fonte e licença em `_EDITOR-PRO/creditos.txt`.

## 1. Ordem de preferência (stock é o último recurso)
1. **Material do cliente:** brutos não usados, fotos do feed, vídeos antigos aprovados (`Clientes/<cliente>/`).
2. **O mundo real do cliente pelo navegador:** print do site, do produto na loja, do perfil, do Google Maps (`browser_take_screenshot`, salvar em `media/broll/`). Interface como moldura vale mais que stock (`repertorio.md` seção 2).
3. **Pedir ao cliente** 3 a 5 tomadas de celular (lista curta no plano: "mão pegando o produto, fachada, equipe rindo"), quando o vídeo depende delas.
4. **Stock de objeto, textura e lugar** (mãos, macro, fumaça, cidade, natureza, papel, luz): funciona porque não finge ser o cliente.
5. **Stock de pessoa** só sem cara de ator: sem olhar posado para a câmera, luz real, vertical de verdade. Nunca para representar o próprio cliente, a equipe ou um paciente.

## 2. Como escolher um clipe de stock
- **Vertical nativo** (busca com filtro retrato). Horizontal recortado perde 2/3 da imagem; só se o assunto estiver no centro.
- **Cor e luz da marca:** o clipe parece ter sido filmado para este vídeo? Se destoa, passa pelo mesmo look da base ou fica de fora.
- **2 a 3 s do melhor momento**, nunca o clipe inteiro; corte no movimento.
- **Concreto, não metáfora:** "mão contando notas" para economia, não "homem de terno sorrindo". Aperto de mão, lâmpada e quebra-cabeça estão proibidos.
- **Sem marca de terceiros nem rosto em destaque** sem autorização de uso (o banco não garante release).
- **IA (Lummi e afins):** só como textura ou fundo; nunca produto, mão ou pessoa em destaque (`sinais-de-ia.md`).

## 3. Fontes por tipo
Tudo abaixo permite uso comercial. Onde a licença varia por item, só entra o item com licença comercial (CC0, domínio público ou a licença própria do site).

| Tipo | Usar primeiro | Licença (resumo) | Observação |
|---|---|---|---|
| **Vídeo** | Pexels, Pixabay, Coverr, Mixkit | uso comercial grátis, sem crédito; não revender o arquivo solto | Os quatro têm vertical; Pexels e Pixabay têm filtro de orientação |
| Vídeo de arquivo | Internet Archive (Prelinger), NASA | domínio público, **por item** | Só para estética retrô, documentário ou espaço; filtre por domínio público |
| **Imagem** | Pexels, Pixabay, Unsplash | comercial, sem crédito | Openverse junta muitas fontes: filtrar "uso comercial + modificação" |
| Arte e museu | The Met Open Access, Openverse (filtro "uso comercial") | CC0 nas obras Open Access | Fundo artístico, textura, colagem |
| **Música** | Pixabay Music, Mixkit (já usados) | comercial grátis | Ver a seção 4 |
| **SFX** | a biblioteca do plugin (48) + a do usuário (`sfx_extra`) | já liberados | Ver a seção 5 |
| SFX extra | Pixabay, Mixkit, Freesound (só filtro **CC0**) | livre para uso comercial | |
| **Textura, HDRI, 3D** | Poly Haven, ambientCG | CC0 | Papel, concreto, tecido, metal para fundo de motion; pode até ir para o projeto sem crédito |
| **Ícone** | Iconify (conjuntos MIT/Apache: Lucide, Tabler, Material Symbols, Phosphor) | depende do conjunto | Para "ícones planos explicando a regra"; evite conjuntos CC BY-SA |
| **Fonte** | as 14 do pacote; Google Fonts | OFL | Baixar do repositório do Google Fonts, sem chave |

**Fora da lista:** tudo o que é só para uso não comercial (não entra, nem como sugestão). Bancos pagos (Envato, Motion Array, Artlist, Cinepacks, Sonniss) não podem ser baixados pelo plugin nem ir para o repositório: quem assina baixa e aponta a pasta local (`sfx_extra` para sons).

## 4. Música
- Escolha pela emoção da mensagem e pela energia do corte (evento e varejo: 110–128 bpm com batida marcada; autoridade: 70–90 bpm, piano ou ambient; institucional: crescente, sem vocal).
- **Sem vocal** sob a fala. Música com voz só em vídeo sem narração (aftermovie, produto).
- A trilha tem começo forte? Use `desde` para entrar na parte boa, não no silêncio inicial.
- Pixabay e Mixkit às vezes geram reclamação de Content ID no YouTube por terceiros: em vídeo de YouTube, guarde o link do item para contestar.
- No plano: nome, link e o porquê numa linha. O "sim" do plano vale para baixar.

## 5. SFX
- Primeiro os 48 do plugin. Se o usuário tem biblioteca própria (comprada), aponte uma vez: `ep.py config sfx_extra="<pasta>"` e `ep.py sfx-indice "<pasta>"`; ela entra nas buscas sem ir para o repositório.
- Faltou um tipo (papel, digitação, foley de cozinha, motor de carro): Pixabay, Mixkit ou Freesound com filtro CC0; o arquivo vai só para `media/sfx/` do vídeo.

## 6. Como buscar
- **Pelo navegador do plugin** (Playwright): abra a busca do site com o termo em inglês e o filtro de orientação vertical, leia os resultados, escolha 2 ou 3 e anote os links. Baixar arquivo pede "sim": junte os links na mensagem do plano.
- Termos concretos em inglês ("hands kneading dough close up vertical", "car headlight night macro"), nunca abstratos ("success", "business").
- Nenhuma conta, chave de API ou login sem o usuário pedir (criar conta é com ele).
- Anote em `_EDITOR-PRO/creditos.txt`: arquivo · fonte · link · licença. Se alguma pedir crédito, avise na entrega com o texto pronto para a legenda do post.
