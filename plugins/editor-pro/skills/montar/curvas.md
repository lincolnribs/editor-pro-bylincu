# Curvas de velocidade e modelos de animação

O movimento bonito está na **velocidade**, não no caminho. Mesmo trajeto, curva diferente = sensação diferente. O motor usa o modelo do After Effects (gráfico de velocidade): cada chave tem velocidade (%/s) e influência (0–1) de entrada e de saída, e pode ser hold, linear ou Auto Bézier. Código em `hyperframes/pecas/curvas.js`; ver todas lado a lado: `ep.py exemplo --curvas`.

## Como usar
- **No roteiro, sem código:** peça `Movimento` com `curva` em cada passo (formato em `roteiro.md`).
- **No código (`extras.js`):** `ease: function (p) { return EP_CURVAS.progresso("freio", p); }` num tween do `k.tl`, ou `EP_CURVAS.progresso("pico", p)` direto (0..1, pode passar de 1 nas curvas que voltam).
- **Curva do cliente:** um `cubic-bezier(...)` copiado do Editor de Curvas também vale como nome (`"cubic-bezier(0.8, 0, 0.15, 1)"`). Curva de várias chaves vira um objeto `{D, K:[{t,v,is,ii,os,oi}]}` (o "Copiar chaves" do editor). Uma curva que o cliente aprovou vai para o `perfil-edicao.md` (Ritmo → Motion).

## Catálogo (o que cada uma sente)
| Nome | Sensação | Usar em |
|---|---|---|
| `pico` | segura, dispara no meio, freia longo (pico ~82%) | entrada principal, câmera, transição — **padrão** |
| `pico_suave` | o mesmo, mais macio | texto, card, elementos de apoio |
| `freio` | sai rápido e desliza até parar | chegada de algo que "aterrissa", número, logo |
| `arranque` | parado e acelera até o fim | saída, empurrar para fora, antes de um corte |
| `geo` | equilibrado, levemente adiantado | movimentos contínuos, UI, setas |
| `easy` | Easy Ease clássico (F9) | movimentos neutros, fade de posição |
| `suave` | começa macio e assenta suave | legenda, elementos discretos |
| `ease_in` / `ease_out` | só acelera / só freia | saída / entrada simples |
| `estalo` | chega quase instantâneo e assenta | impacto, palavra-chave, selo, preço |
| `passa_volta` | passa do ponto e volta | ícone, botão, escala de destaque (não usar em texto longo) |
| `linear` | velocidade constante | rolagem, letreiro, rotação contínua, barra de progresso |
| `avanca_respira` | anda, quase para no meio, termina | revelar em duas partes (pergunta → resposta) |
| `dois_picos` / `tres_picos` | 2 ou 3 impulsos com paradas | passos, lista, contagem em degraus |
| `segura_meio` | vai até a metade, para, completa | suspense, "antes/depois", comparação |
| `freia_deriva` | chega quase lá e desliza devagar o resto | câmera lenta final, logo de fecho, plano de produto |

## Regras de ofício
- **Um caráter por vídeo:** 1 curva principal (geralmente `pico` ou a do cliente) + 1 de apoio (`pico_suave`/`suave`) + `estalo` só nos impactos. Misturar todas vira bagunça.
- **Entrada freia, saída acelera:** entrar com `freio`/`pico`; sair com `arranque`/`ease_in`. Nunca sair freando.
- **Duração pela distância:** atravessar a tela 0,6–1 s; deslocamento curto 0,25–0,4 s; escala/pop 0,3 s. Múltiplos de U (8 quadros) quando der.
- **Curvas que voltam** (`passa_volta`, `estalo`) passam do valor final: em opacidade e escala o `Movimento` já limita; em posição, deixe margem até a borda.
- **Rastro** (`rastro: true`) só em movimentos rápidos (`pico`, `estalo`, `arranque`): o desfoque segue a velocidade, como o motion blur da câmera.
- **Regra de 1/3** (motion-skills): nenhum elemento atravessa mais de ~1/3 da tela sem uma chave intermediária ou mudança de escala/opacidade; com 3+ elementos, no máximo ~1/3 em movimento ao mesmo tempo. Cascata de lista: 0,04–0,08 s por item, o grupo todo em menos de ~0,7 s (o `atraso` de 0,05–0,1 s abaixo vale para poucos itens).
- **Cascata:** vários elementos com a mesma curva e `atraso` de 0,05–0,1 s entre eles parecem um grupo; com curvas diferentes parecem acidente.

## Modelos de animação (receitas de `passos` para a peça `Movimento`)
| Modelo | `de` → `passos` |
|---|---|
| **Entra da lateral** | `{x:-300,opacidade:0}` → `[{ate:{x:540,opacidade:1},dur:0.7,curva:"freio"}]` + `rastro:true` |
| **Sobe e assenta** | `{y:+120,opacidade:0}` relativo à faixa → `[{ate:{y:faixa,opacidade:1},dur:0.5,curva:"pico_suave"}]` |
| **Carimbo** | `{escala:2.2,opacidade:0}` → `[{ate:{escala:1,opacidade:1},dur:0.3,curva:"estalo"}]` (+ SFX de impacto) |
| **Pop de ícone** | `{escala:0}` → `[{ate:{escala:1},dur:0.4,curva:"passa_volta"}]` |
| **Pergunta → resposta** | `{x:-300}` → `[{ate:{x:540},dur:1.2,curva:"avanca_respira"}]` |
| **Degraus** | `{y:1500}` → `[{ate:{y:960},dur:1.5,curva:"tres_picos"}]` (lista que sobe em 3 impulsos) |
| **Suspense** | `{escala:0.6,opacidade:0}` → `[{ate:{escala:1,opacidade:1},dur:1.4,curva:"segura_meio"}]` |
| **Atravessa e sai** | `{x:-300}` → `[{ate:{x:540},dur:0.6,curva:"freio"},{ate:{x:1400},dur:0.5,curva:"arranque",espera:1}]` |
| **Fecho de logo** | `{escala:0.85,opacidade:0}` → `[{ate:{escala:1,opacidade:1},dur:2,curva:"freia_deriva"}]` |
| **Antecipa e salta** (botão, ícone; não testado em render) | `{escala:1}` → `[{ate:{escala:0.92},dur:0.1,curva:"ease_out"},{ate:{escala:1.12},dur:0.25,curva:"estalo"},{ate:{escala:1},dur:0.2,curva:"suave"}]` |
| **Lower third** | `{x:-300,opacidade:0}` → `[{ate:{x:<35+largura/2>,opacidade:1},dur:0.5,curva:"freio"},{ate:{x:-300,opacidade:0},dur:0.35,curva:"arranque",espera:3}]` (peça `Card`) |
| **Balanço** | `{rot:-8}` → `[{ate:{rot:4},dur:0.3,curva:"pico_suave"},{ate:{rot:0},dur:0.3,curva:"suave"}]` |

Varie o modelo entre vídeos do mesmo cliente (o histórico evita repetir); a curva principal fica a mesma, é a assinatura dele.
