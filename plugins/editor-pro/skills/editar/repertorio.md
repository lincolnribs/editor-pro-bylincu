# Repertório do autor

Tirado da análise crítica do portfólio do autor do Editor Pro (60 artes de feed, 8 motions e 15 vídeos editados: Reels, institucional, aftermovie, vídeo com IA), em 11/12/2026. É o padrão de qualidade do plugin: quando o vídeo não tem identidade nem referência, é daqui que sai a direção, nunca de um estilo neutro. Leem: `diretor` (sempre), `plano` (caminhos e cenas), `conferente` (seção 6).

Os nomes de técnica (em **negrito**) são o vocabulário do plano: escreva "c04 · texto atrás da pessoa" em vez de "texto animado".

## 1. Como o autor pensa
1. **O conceito nasce do nome ou do assunto.** Marca chamada Pulso → anéis de radar pulsando e "tecnologia que pulsa no campo". Concessionária em época de Copa → carros "convocados", bola vindo na câmera, troféu no lugar de uma letra, benefício escrito no idioma do futebol ("motor potente para todas as jogadas"). Pré-treino → o cenário é o grafismo da embalagem ampliado. Antes de abrir o catálogo de peças, pergunte: que imagem o nome, o produto ou a data já sugerem?
2. **Identidade é um sistema, não um enfeite.** As melhores peças são séries: mesmo cabeçalho, mesmo rodapé, mesma tarja de cor, mesma divisória, uma cor por persona ("Família", "Jovem", "Empreendedor", "Aventureiro", cada uma com a sua). O vídeo repete 3 ou 4 elementos fixos da marca e varia o resto.
3. **Texto e objeto em camadas.** A assinatura mais recorrente: o produto ou a pessoa NA FRENTE de uma palavra gigante (prato sobre "MARMITA" repetido, garrafa sobre "Heineken" vertical, haste da taça cortando "DRINK", hambúrguer assentando entre as letras de "BURGUER", "TERÇA-FEIRA" atrás da cabeça). Profundidade é o que separa o editor do template.
4. **Cor com significado.** Preto e branco pontual = gravidade ("urgências e emergências") ou passado ("tradição"); no P&B, só a cor da marca fica viva (lâmina verde segurando o texto). Volta da cor = virada.
5. **Tipografia em dupla.** Condensada pesada + palavra manuscrita ("supremo", "tanto faz", "com um clique"); sans + serifa itálica na palavra de peso ("a gente / *vai falar*", "*lesado*", "*tributária*"). Uma palavra por frase ganha a segunda fonte, nunca a frase toda.
6. **Ritmo pelo formato** (medido no portfólio, seção 5): evento e varejo cortam rápido, autoridade respira.

## 2. Catálogo de técnicas
Formato: técnica · quando · como fazer no motor (peça pronta, `extras.js`, módulo de motion).

### Texto
- **Palavra gigante atrás do produto/pessoa** · gancho, nome do produto, data · produto: imagem recortada por cima da palavra (`broll` PNG ou `extras.js`); pessoa: precisa de recorte (complemento `effects`, ou vídeo com alfa como no avatar recortado).
- **Repetição em pilha** (MARMITA ×5, STUDIO se multiplicando e colapsando, "CHEGARAM" ecoado em contorno) · ênfase de uma palavra, energia · `extras.js`: N cópias com opacidade decrescente ou contorno, entram em escada.
- **Contorno + sólido** (palavra vazada ao lado da cheia, "DES CUL PA!") · título curto · CSS `-webkit-text-stroke`.
- **Tracking que fecha** (letras espaçadas que se juntam: "V o c ê  g a n h a" → normal) · frase elegante, institucional · `letter-spacing` animado de ~0,5em para 0.
- **Letras embaralhando** (cada letra gira/cai e assenta no lugar) · rótulo curto, legenda de produto · entrada `letras` ou `extras.js`.
- **Texto em arco** seguindo o objeto (em volta do prato) · comida, produto redondo · SVG `textPath` em `extras.js`.
- **Tarja inclinada** ("LEIA ISSO!", "19 MAIO" vermelho sobre "TERÇA-FEIRA") · data, alerta, gancho · `Pilula` com `rot` ou `extras.js`.
- **Hifenização expressiva** ("vai trans-/ferir?") e lowercase pesado · marca jovem.
- **Preço herói:** "R$" pequeno + número gigante condensado + centavos sobrescritos, "a partir de" em tarja · varejo, serviço · `Contador` com prefixo, ou `extras.js`.
- **Anotação à mão:** seta curva tracejada + rótulo pequeno em caixa-alta ("a melhor marmita!"), círculo desenhado em volta do preço ou do CTA, sublinhado que se desenha · destacar sem card · SVG com `stroke-dashoffset` animado.

### Camadas e profundidade
- **Objeto que sai da moldura** (bebida derramando por cima do post, punhos saindo do quadro, ingrediente caindo na mesa na frente da pessoa) · gancho, produto.
- **Objeto passando pela câmera** (bola chutada na lente, motoboy cruzando com borrão) · transição com motivo.
- **Primeiro plano que limpa a tela** (passar atrás de um objeto) · troca natural em aftermovie.
- **Rastreamento de objeto:** moldura colorida acompanhando a TV com o rótulo "TELA GRANDE", quadrado vermelho na mão, logo 3D "pousado" no telhado no drone · apontar o que importa na cena.

### Interface como moldura
- **Busca do Google** com a marca no autocompletar · peça `Busca`.
- **Post do Instagram / card de tweet** sobre a foto, com curtidas · prova social, humor · `extras.js`.
- **Player de música** no rodapé, notificação, DM · contexto do celular · `extras.js`.
- **Vidro** (glassmorphism) · card sobre vídeo ou foto, marca moderna, lista de benefícios · peça `Vidro` (receita em `../montar/hyperframes.md`).
- **Janela arredondada (PiP)** com a pessoa sobre o B-roll (o podcast dentro do ultrassom) · manter o rosto enquanto ilustra.

### Explicação visual
- **Carro (ou produto) anotado:** pontos ligados por linhas-guia a rótulos ou a janelas ampliadas (lupa) · "o que analisamos", recursos · `extras.js` (linhas SVG + `Card` pequeno).
- **Linha do tempo numerada** (1 → 2 → 3 em círculos ligados) · razões, passos · peça `Etapas`.
- **Caminho tracejado ligando itens** (entrada → prato → sobremesa) · jornada, combo.
- **Split com divisória** (Millennial × Gen Z, 0KM × Seminovo, Corona × Heineken na diagonal com a cor de cada lado) · comparação · peça `Comparacao` ou `extras.js`.
- **Ícones planos explicando a regra** (Banco A → nota → Banco A, fundo branco) · direito, finanças, processo.

### Transições com motivo
- **Wipe de faixas de cor** (a bandeira varre a tela) · série, catálogo.
- **Chicote com borrão de movimento** para o plano seguinte · energia, mudança de lugar · transição `chicote`.
- **P&B → cor** · virada de sentido.
- **Rotação do produto** (o pote gira e a outra face vira a cena) · produto.
- **Papel rasgado revelando** · notícia, mudança.
- **Mosaico de telas** inclinado (parede de vídeos) · "tudo o que a marca faz".
- **Forma orgânica (blob) da marca** cobrindo a tela · marca com formas.
- **Espelho/caleidoscópio** curto · comida, festa.
- **Lavagem de cor da marca** (vermelho translúcido passando) · troca de bloco.

### Câmera e imagem
- Ângulo baixo heroico, câmera andando junto (fitness, esporte).
- Detalhe com fundo desfocado (chopp, comida, macro do freio): o B-roll bom é o do próprio cliente, de perto.
- Drone de abertura com o logo rastreado.
- Gradação forte da marca (verde-teal no agro, quente-teal na pista).

### Fecho e CTA
- **Logo montado por formas** (o monograma se encaixa), **contorno que preenche com brilho** e passa da câmera, **símbolo da marca animando** (traços radiais girando).
- **Bloco de data** "25 | DE MAIO / NESTE SÁB" entre filetes.
- CTA com ícone + telefone + seta para baixo (link na bio). A cartela tem micro-movimento e dura ≤ 2 s.

## 3. Sistema de marca no vídeo (checklist)
Do que o autor faz em série: (1) cor de destaque em UMA palavra por frase; (2) tarja ou caixa no formato da marca (pílula, retângulo, inclinada); (3) um grafismo próprio (linha com o nó do logo, hexágono, arco tracejado, raios da embalagem, linhas HUD com terminal em círculo); (4) assinatura fixa discreta (logo pequeno num canto, sempre o mesmo); (5) fecho com o símbolo animado. Sem `design.json`, tire esses 5 do logo e do feed do cliente pelo navegador antes de criar do zero.

## 4. Sem identidade: receita por segmento
Quando não há `design.json`, perfil nem referência, comece pela receita do segmento e pelo conceito do nome (seção 1.1). Nunca: fundo escuro com mancha de cor, texto pequeno centralizado, peças soltas.

| Segmento | Mundo e cor | Texto | Movimento e transição | Fecho |
|---|---|---|---|---|
| **Comida / bar** | foto quente, fundo escuro ou laranja/creme, formas orgânicas | condensada pesada + manuscrita, palavra gigante atrás do prato, texto em arco | zoom que passa do ponto, ingrediente caindo, gelo com borrão, chicote | preço herói + WhatsApp |
| **Automotivo** | carro em cenário real, cor da montadora, tarjas | caixa por linha, tracking que fecha, nome do modelo enorme | drone, chicote, carro anotado, mosaico | cartela da loja com contatos e CTA |
| **Saúde / jurídico / autoridade** | tons sóbrios, B-roll do próprio consultório | sans + serifa itálica na palavra de peso, legenda grande | punch-in, P&B pontual, ícones explicando | logo com símbolo animado, CTA de agendamento |
| **Agro / indústria** | verde-preto, linhas HUD, aéreo | caixa-alta espaçada, número gigante ("+25 ANOS") | paralaxe de letras vazadas, radar, P&B → cor | logo com brilho sobre pôr do sol |
| **Evento / festa** | cor da data, confete, letreiro 3D | data em bloco, repetição em pilha | cortes de 0,6 s, `luz` (light leak), `chicote`, espelho | data + local + "garanta já" |
| **Varejo / e-commerce** | produto em uso real (não só render) | numeração 1-2-3, rótulo do produto | wipe de cor, produto girando, 1 vira 3 | produto + preço + loja |
| **Imobiliário** | dourado/preto, arquitetura, painéis | itálico elegante, tracking | tríptico de painéis deslizando, contenção | cartela com símbolo animado |
| **Fitness** | externa saturada, ângulo baixo | caixa-alta com 1 palavra na cor, título atrás da pessoa | câmera junto, partículas, chicote | CTA com energia |
| **Educação** | ambiente da escola, cor da instituição | card arredondado com logo, palavra-chave grande | punch-in, círculo desenhado | logo + inscrição |

## 5. Ritmo medido no portfólio
| Formato | Duração | Plano médio | Observação |
|---|---|---|---|
| Reels de evento/varejo | 14 s | 0,6 s | cortes de 1–3 quadros: só se for proposital |
| Institucional com narração (VT) | 43–68 s | 1,2–3,4 s | 68 s é longo demais para Reels |
| Talking head autoridade | 37–44 s | 2,4–3,4 s | planos de 14 s sem punch-in cansam |
| Talking head anúncio | 18–40 s | 2,2–2,8 s | |
| Aftermovie vertical | 90 s | 2,0 s | sem texto: não diz o que foi o evento |
| Motion de produto/logo | 5–14 s | contínuo | cartela final ≤ 2 s |
Loudness boa: -14 a -16 LUFS. Fora do alvo no portfólio: -9,4 (alto demais) e -21/-24 (baixo demais).

## 6. Erros recorrentes (régua do conferente)
O que mais pesou contra o próprio portfólio. Cada um é motivo de correção:
1. **Legenda pequena:** altura de letra abaixo de ~48 px em 1080x1920 (o celular não lê). Legenda e lettering pedem 56–110 px.
2. **Cartela ou tela final parada > 2 s** sem micro-movimento; frase parada > 3 s sem evolução.
3. **Contraste baixo:** cinza sobre cinza, texto fino sobre vídeo movimentado.
4. **Duas camadas de texto ao mesmo tempo** (título + legenda pequena embaixo) disputando a leitura.
5. **Rodapé de contato ilegível** em todos os quadros: ou grande e no fim, ou nada.
6. **Banco de imagem genérico** (grávida de estúdio, "advogado ator") quando dava para usar o cliente ou o lugar dele.
7. **Fim sem CTA visual** (escurece e acaba, cartela só com informação) num vídeo que vende.
8. **Duração acima do formato:** Reels de autoridade > 45 s, VT > 50 s, aftermovie de 3 min sem cortes curtos.
9. **Final "neon de template"** (explosão de luz, sacola 3D, rastro colorido) que não pertence à marca.
10. **Tela vazia entre cenas** (corte seco para fundo sem nada) e cortes de 1–2 quadros que parecem erro.
11. **Imagem de IA com defeito** (mão, vassoura, produto deformado) no quadro final.
