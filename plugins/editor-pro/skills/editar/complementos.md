# Módulos de motion (`motionmaxxing`, `pixel2motion`, `effects`)

Só entram quando o vídeo pede. Quem escolhe é o plano, pela direção; o usuário vê a escolha na mensagem do plano e o "sim" dele vale para usar.

## Escolha (na etapa plano, depois da direção)
Os três vêm dentro do Editor Pro (pastas irmãs desta skill em `skills/`); não há nada a instalar além do Python dos efeitos, que se prepara sozinho no primeiro uso (pedir o "sim" junto com o plano).
1. Escolha só os que servem a este vídeo (pela tabela abaixo) e ponha no plano em uma linha cada: o que faz e em que cena entra. Nenhum serve: não mencione.
2. Grave: `ep.py set <pasta> complementos '["motionmaxxing"]'` (ou `[]`).

| Módulo | Quando usar | O que entrega |
|---|---|---|
| `motionmaxxing` | O plano tem uma tela de motion pedida (abertura, explicação de produto, "plano contínuo") | Um MP4 em plano contínuo, sem corte, com câmera estilo After Effects |
| `pixel2motion` | Fecho com a logo do cliente e só existe PNG/JPG; ícones animados | `logo.svg` limpo + coreografia (`motion_spec.md`) |
| `effects` | Talking head com momento de destaque: flash só na pessoa antes do fundo mudar, palavra gigante atrás da cabeça | Trecho da base com o efeito, mesmo áudio e mesma duração |

## Ponte para o motor (na etapa montar)
As regras do Editor Pro valem por cima das do módulo: identidade do cliente, margens, rosto livre, curva 65/65, sem dado não confirmado. O som é sempre da etapa som (renderizar o módulo sem áudio).

- **motionmaxxing:** é o único motor de motion. Trabalhe em `_EDITOR-PRO/motion/<cena>/`, com 1080x1920 e 30 fps (`render.mjs ... --width 1080 --height 1920 --fps 30`, sem `--audio`). Use cores e fontes do perfil do cliente, não as do módulo. O MP4 vai para `_EDITOR-PRO/edicao/media/motion/<cena>.mp4` e entra no roteiro como `clipes` (sem fala) ou `broll` (por cima da fala), com transição na entrada e na saída. Um plano só: nada de corte dentro dele.
- **pixel2motion:** use o `logo.svg` e a coreografia do `motion_spec.md` para escrever a peça `LogoAnimado` em `extras.js` (mesmas curvas e tempos, em múltiplos de U; como escrever: `../montar/hyperframes.md`), e use-a no `fecho` ou em `pecas`. Assim tudo fica no motor, sem vídeo com transparência. Guarde o SVG e a peça no kit do cliente.
- **effects:** rode sobre a base já limpa (`_EDITOR-PRO/edicao/media/base.mp4`), só na janela do efeito (1,5–4 s), e salve como `base-fx.mp4`. A duração e o áudio não mudam: troque `base.arquivo` no roteiro. No Windows o Python dele é `.venv\Scripts\python.exe`. Confira no quadro que o efeito não cobre o rosto nem o texto.

Se o usuário pedir um módulo pelo nome, use-o seguindo esta ponte.
