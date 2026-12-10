# Créditos e licenças de terceiros

## Complementos (plugin `editor-pro-motion`)

Copiados dos projetos abaixo (sem demos, GIFs, vídeos e documentação do site). Cada pasta mantém a licença original (LICENSE/NOTICE). Os direitos são dos autores.

**Única alteração:** o campo `description` do `SKILL.md` de cada um foi trocado por uma descrição curta em português, para que o complemento só seja usado quando o Editor Pro chamar. Nenhum código foi alterado.

| Pasta em `plugins/editor-pro-motion/skills/` | Projeto | Versão (commit) | Licença |
|---|---|---|---|
| `motionmaxxing` | [Tejashmakwana/motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) | `8c8ec0f2a6f6` | Apache-2.0 |
| `pixel2motion` | [nolangz/pixel2motion](https://github.com/nolangz/pixel2motion) | `e9faedb28930` | MIT |
| `effects` | [Vibha-Ramprakash/claude-video-effects](https://github.com/Vibha-Ramprakash/claude-video-effects) | `60840acc7e12` | MIT |

## Tutor do fluxo

As regras de ofício das etapas (uma etapa por vez, estado em arquivo, caderno de aprendizados, gosto separado do ofício, decupagem, câmera, som em camadas e o ofício de motion) foram adaptadas do **[fluxo-de-edicao](https://github.com/LeiteZ/fluxo-de-edicao)**, de Lucas Leite, sob a licença MIT:

> MIT License — Copyright (c) 2026 Lucas Leite. Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED.

## Regras adaptadas de outros projetos

Regras de ofício dos guias do Editor Pro (`skills/preparar`, `plano`, `montar`, `entregar`, `som` e `editar`) foram **adaptadas e reescritas em português** para o fluxo e o motor deste plugin. Nenhum código ou skill desses projetos foi incluído; só ideias e procedimentos, adaptados.

| Projeto | Licença | O que inspirou |
|---|---|---|
| [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | Apache-2.0 | Regras estéticas (o que assenta, texto de leitura × textura), revisão final no checklist de `entregar`, pontos de design de som em `som`. **Material adaptado e modificado** (traduzido do chinês, reescrito e reduzido); os arquivos originais não são distribuídos. |
| [kurbaitaev/ghost-editor](https://github.com/kurbaitaev/ghost-editor) | MIT (© 2026 kurbaitaev) | Escolha entre takes, folha de aprovação antes do render final, estilos nomeados (mapeados nas 6 famílias), tratamentos A/B/C de b-roll. |
| [browser-use/video-use](https://github.com/browser-use/video-use) | MIT (© 2026 Browser Use) | Margens de corte, silêncios como pontos de corte, conferência de cada emenda, limite de 3 rodadas de correção. |
| [WyattBlue/auto-editor](https://github.com/WyattBlue/auto-editor) | Unlicense (domínio público) | Margem em volta dos cortes por silêncio (`--margin`), base da conversa sobre respiro. |
| [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) | MIT (© 2026 iart.ai) | Camadas de movimento, regra de 1/3, antecipação, receitas de lower third e tipografia cinética. |

O comando `ep.py muletas` é código original deste plugin.

## Ferramentas usadas (não incluídas no pacote)

- [raea](https://github.com/shinyobjectz/raea) (motor de renderização, instalado à parte em `~/.raea`, versão fixa 0.1.11) — FSL-1.1-ALv2: uso livre, exceto produto concorrente; cada versão vira Apache-2.0 dois anos depois.
- Transcrição local: pacotes `@remotion/install-whisper-cpp` e `@remotion/whisper-webgpu` (instalados à parte em `~/.editor-pro/base`) e [whisper.cpp](https://github.com/ggerganov/whisper.cpp) (MIT).

- [HyperFrames](https://github.com/heygen-com/hyperframes) (motor de renderização em teste, chamado por `npx hyperframes@0.10.30`, telemetria desligada) — Apache-2.0. Os estilos de legenda em `plugins/editor-pro/hyperframes/estilos/` são adaptados dos componentes `caption-pill-karaoke`, `caption-highlight`, `caption-weight-shift` e `per-word-rise` do registro do HyperFrames (Apache-2.0).
- [GSAP 3.15](https://gsap.com) (cópia em `plugins/editor-pro/hyperframes/assets/js/gsap.min.js`) — licença padrão gratuita da GreenSock (https://gsap.com/standard-license): uso livre, inclusive comercial, desde que o produto final não seja vendido por assinatura para quem usa.

- [Playwright MCP](https://github.com/microsoft/playwright-mcp) (navegador do plugin, chamado por `npx @playwright/mcp`) — Apache-2.0.

## Fontes incluídas no template (`plugins/editor-pro/template/media/fontes/`)

Montserrat, Anton, Instrument Serif, Poppins, DM Sans, Roboto, Roboto Condensed, Sora, Space Grotesk, Syne, Bebas Neue, Bangers, Playfair Display e Libre Caslon Condensed (Google Fonts), sob a SIL Open Font License 1.1 (licenças `OFL-*.txt` ao lado de cada arquivo).
- [DeepFilterNet](https://github.com/Rikorose/DeepFilterNet) — MIT/Apache-2.0.
- [whisper.cpp](https://github.com/ggerganov/whisper.cpp) — MIT.
