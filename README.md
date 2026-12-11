<p align="center">
  <img src="assets/readme/banner.png" alt="Editor Pro by Lincu" width="100%">
</p>

<p align="center">
  <img src="assets/readme/selos.png" alt="Beta · Claude Code e Antigravity · Render no seu computador · Em português · Ferramentas grátis" width="100%">
</p>

---

<!-- ANTES E DEPOIS: trocar pelo vídeo quando houver (arraste o .mp4 numa issue do GitHub e cole o link aqui)
## 🎞️ Antes e depois
https://github.com/user-attachments/assets/...
-->

## ✅ O que você precisa ter

- **Claude Code** (qualquer plano pago do Claude) ou **Google Antigravity** (em teste, veja abaixo).
- **Computador** Windows, macOS ou Linux, com uns 5 GB livres. Não precisa de placa de vídeo: o render usa o Chrome do HyperFrames.
- **Node.js 18+, Python 3.10+ e ffmpeg.** Não sabe se tem? Na primeira vez o Editor Pro confere sozinho (`ep.py doctor`), diz o que falta e instala com a sua permissão.

Para testar sem vídeo nenhum, peça ao Claude: **"roda o exemplo do Editor Pro"** (`ep.py exemplo`). Ele monta um vídeo de 21 s com as peças prontas.

## ⚡ Instale em 1 passo

<p align="center">
  <img src="assets/readme/instalar.png" alt="1 Copie o link deste repositório. 2 Cole no Claude ou no Antigravity e escreva instala isso. 3 Reinicie e mande o vídeo: edita esse vídeo." width="100%">
</p>

```
https://github.com/lincolnribs/editor-pro-bylincu
```

**Já tem o Editor Pro?** Para atualizar, mande o mesmo link e escreva **atualiza isso**.

Não precisa de conta, login nem chave.

## 🎬 Como funciona

<p align="center">
  <img src="assets/readme/etapas.png" alt="1 Organiza: prepara os vídeos brutos. 2 Planeja: monta o roteiro e você aprova. 3 Edita: corta, limpa a voz e anima os textos. 4 Sonoriza: trilha e efeitos no tempo certo. 5 Entrega: revisa e exporta o vídeo pronto." width="100%">
</p>

Tudo na mesma conversa, e você só para duas vezes (o plano e a prévia): o Claude guarda a identidade do cliente e tudo o que você já aprovou do começo ao fim. Se parar no meio, é só chamar `/editar` que ele continua de onde parou.

## ✨ O que deixa o vídeo premium

<p align="center">
  <img src="assets/readme/premium.png" alt="Voz limpa, texto animado no ritmo da fala, transições profissionais, animações suaves, cor corrigida cena a cena, cards e contadores prontos, efeitos sonoros no tempo certo, feito para Reels, revisão automática, roda no seu computador com ferramentas grátis, gasta pouco do seu plano e começa sozinho quando você manda o vídeo." width="100%">
</p>

**Nada sai no molde e você aprova só duas vezes:** o plano já vem com a direção decidida (com o porquê e uma alternativa), cenas, trilha e módulos de motion numa mensagem só; aprovado, a montagem e o som rodam direto até a prévia, e aprovada a prévia o vídeo é entregue. Quer escolher? Peça 3 caminhos. O texto combina 7 estilos (linha, karaokê, palavra, hierarquia, marca-texto, caixa, lateral) com 6 entradas, escolhidos pelo sentido de cada frase, e o histórico de cada cliente evita repetir o último vídeo. Um agente diretor propõe o conceito e critica o plano antes da montagem, a partir de um repertório tirado do portfólio do autor (técnicas com nome, receitas por segmento e os erros a evitar), para o vídeo não sair genérico mesmo quando o cliente ainda não tem identidade definida.

## 🧩 Motion, logo e efeitos (incluídos)

<p align="center">
  <img src="assets/readme/complementos.png" alt="Motion contínuo (motionmaxxing, Apache-2.0), logo animado (pixel2motion, MIT) e efeito na pessoa (claude-video-effects, MIT)" width="100%">
</p>

Vêm dentro do Editor Pro, sem plugin extra. O plano decide quando o vídeo pede cada um: [motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing), [pixel2motion](https://github.com/nolangz/pixel2motion) e [claude-video-effects](https://github.com/Vibha-Ramprakash/claude-video-effects).

<sub>Créditos em <a href="THIRD_PARTY_NOTICES.md">THIRD_PARTY_NOTICES.md</a>.</sub>

## ❓ Perguntas rápidas

<details>
<summary><b>O que o Claude instala na primeira vez?</b></summary>

Com a sua permissão: o motor [HyperFrames](https://github.com/heygen-com/hyperframes) (baixado pelo npx, com o Chrome que ele usa para renderizar, uma vez só; sem telemetria e sem conta) e a transcrição local. O DeepFilterNet é opcional: sem ele, a voz é limpa pelo FFmpeg.
</details>

<details>
<summary><b>Onde ficam os meus clientes e os vídeos?</b></summary>

No seu computador, fora do plugin. Na primeira vez o Editor Pro pergunta a pasta dos clientes. Cada cliente tem um `perfil-edicao.md` com o estilo dele (cores, fontes, ritmo, trilha), e cada vídeo tem uma pasta `_EDITOR-PRO/` com tudo o que o Claude gerou.
</details>

<details>
<summary><b>Funciona no Windows?</b></summary>

Sim. Foi feito e testado no Windows, e também roda em macOS e Linux.
</details>

<details>
<summary><b>Funciona no Antigravity?</b></summary>

Em teste: ainda não fechamos um vídeo inteiro lá. O Antigravity usa o mesmo formato de skill do Claude Code (`SKILL.md`), então as etapas (`editar`, `preparar`, `plano`, `montar`, `som`, `entregar`) e o `ep.py` funcionam igual. Duas coisas do Claude Code não existem lá:

- **Ativação automática:** o Editor Pro não abre sozinho quando você manda um vídeo. Peça direto: **"usa a skill editar"**.
- **Agentes diretor e conferente:** a direção e a conferência da prévia rodam na própria conversa (gasta um pouco mais).

Para instalar, cole o link deste repositório no agente do Antigravity e escreva **instala isso**. Ele segue as instruções do fim desta página.
</details>

<details>
<summary><b>Posso usar em vídeos de clientes?</b></summary>

Sim. Tudo no pacote é grátis para uso comercial, módulos de motion e efeitos sonoros incluídos. O motor HyperFrames também é grátis e de código aberto (Apache-2.0), sem conta e sem custo por render.
</details>

<details>
<summary><b>Como atualizo?</b></summary>

Mande o link deste repositório para o Claude (ou o Antigravity) e escreva **atualiza isso**. Ele vê que você já tem, atualiza e pede para reiniciar.

No Windows também dá com dois cliques: [atualizar-editor-pro.bat](https://github.com/lincolnribs/editor-pro-bylincu/raw/main/atualizar-editor-pro.bat).

Ou rode no terminal:
```
claude plugin marketplace update bylincu
claude plugin update editor-pro@bylincu
```
Se você tinha o **Editor Pro Motion** instalado, ele agora faz parte do Editor Pro: remova o antigo com `claude plugin uninstall editor-pro-motion@bylincu` (o atualizador do Windows já faz isso).
Depois reinicie o Claude. No Antigravity: `git -C ~/.editor-pro/plugin pull` e copie as skills de novo.
</details>

<details>
<summary><b>Instalação manual</b></summary>

```
/plugin marketplace add lincolnribs/editor-pro-bylincu
/plugin install editor-pro@bylincu
```
No terminal, troque `/plugin` por `claude plugin`. Para chamar direto: `/editar`.
</details>

<details>
<summary><b>Instruções para o Claude (instalar ou atualizar)</b></summary>

Se o usuário te mandou este link pedindo para instalar ou atualizar, explique cada passo em uma linha e peça permissão antes de baixar ou instalar programas.

**Primeiro, veja se já está instalado:** `claude plugin list` (ou procure `editor-pro@bylincu` em `~/.claude/plugins/installed_plugins.json`). No Antigravity, veja se existe `~/.editor-pro/plugin`.

Sem `claude` no PATH (app do Claude no Windows): use o `claude.exe` da versão mais nova em `%LOCALAPPDATA%\Claude-Data\*\claude-code\<versão>\*\claude.exe`, ou rode o `atualizar-editor-pro.bat` deste repositório, que já faz essa busca.

**Já instalado → atualize** (mesmo que ele tenha escrito "instala"):
1. Se o marketplace `bylincu` aponta para uma pasta do computador (`"source": "directory"` em `~/.claude/plugins/known_marketplaces.json`), rode antes `git -C <essa pasta> pull --ff-only`.
2. `claude plugin marketplace update bylincu`, `claude plugin update editor-pro@bylincu`. Se aparecer `editor-pro-motion@bylincu` instalado, remova com `claude plugin uninstall editor-pro-motion@bylincu`: ele agora vem dentro do Editor Pro.
3. Diga a versão nova (o que mudou está no `CHANGELOG.md`) e peça para reiniciar o Claude. Não reinstale do zero nem mexa nas pastas de clientes.
4. No Antigravity: `git -C ~/.editor-pro/plugin pull` e copie as skills de novo, como na instalação.

**Não instalado → instale:**

1. Rode no terminal: `claude plugin marketplace add lincolnribs/editor-pro-bylincu` e `claude plugin install editor-pro@bylincu`. Motion, logo animado e efeitos já vêm junto.
2. Sem o comando `claude`: peça ao usuário para digitar no chat os mesmos comandos com `/plugin` no lugar de `claude plugin`.
3. Confira Node.js, Python, ffmpeg e DeepFilterNet. Instale só o que faltar, com permissão (no Windows, prefira `winget`).
4. Peça para reiniciar o Claude Code e depois mandar o vídeo com **edita esse vídeo**.

**No Google Antigravity** (sem o comando `claude`): clone o repositório em `~/.editor-pro/plugin` (`git clone https://github.com/lincolnribs/editor-pro-bylincu ~/.editor-pro/plugin`). Copie juntas todas as pastas de `~/.editor-pro/plugin/plugins/editor-pro/skills/` para a pasta de skills globais do Antigravity (confira o caminho na documentação de skills do Antigravity) e, no `editar/SKILL.md` copiado, troque a definição de `EP` ("dois níveis acima desta skill") pelo caminho absoluto `~/.editor-pro/plugin/plugins/editor-pro`. Confira Node.js, Python e ffmpeg como no passo 3. Para atualizar: `git -C ~/.editor-pro/plugin pull` e copie as skills de novo.
</details>

---

<sub>Em Beta: tudo pode mudar. Motor: <a href="https://github.com/heygen-com/hyperframes">HyperFrames</a> (Apache-2.0). DeepFilterNet: MIT/Apache-2.0. Fluxo de etapas inspirado no <a href="https://github.com/LeiteZ/fluxo-de-edicao">fluxo-de-edicao</a> (MIT).</sub>

## 📄 Licença e novidades

[PolyForm Shield 1.0.0](LICENSE): use à vontade nos seus vídeos e nos de clientes, inclusive cobrando pela edição. Só não pode vender o plugin nem usá-lo para criar um produto concorrente. O que mudou em cada versão está no [CHANGELOG](CHANGELOG.md).
