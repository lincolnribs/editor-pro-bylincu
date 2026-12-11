// Ativação automática do Editor Pro.
// Dispara quando o pedido é de edição de vídeo OU quando a mensagem traz arquivos de vídeo (.mp4, .mov, .m4v...).
// No máximo uma vez por sessão (~70 tokens). Nunca bloqueia a mensagem.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

let entrada = {};
try {
  entrada = JSON.parse(readFileSync(0, "utf8") || "{}");
} catch {
  process.exit(0);
}

const texto = String(entrada.prompt || "").toLowerCase();
const sessao = String(entrada.session_id || "sem-sessao").replace(/[^a-z0-9-]/gi, "");

// Fronteira de palavra com acento: o \b do JS só entende ASCII ("edição" falhava entre "ç" e "ã").
const palavra = (corpo, inicio = true) =>
  new RegExp(`${inicio ? "(?<![\\p{L}\\d_])" : ""}(?:${corpo})(?![\\p{L}\\d_])`, "u");
const objeto = palavra("v[ií]deos?|reels?|takes?|brutos?|tiktok|shorts|stories|lettering|legendas?|talking ?head|b-?roll|motion|vinheta");
const acao = palavra("edit\\p{L}*|edi[tç]\\p{L}*|mont\\p{L}*|cort\\p{L}*|fa[zç]\\p{L}*|cri\\p{L}*|renderiz\\p{L}*|legend\\p{L}*|limp\\p{L}*|melhor\\p{L}*|trat\\p{L}*|decup\\p{L}*");
const direto = palavra("(?:edita|edite|editar|monta|monte) (?:esse|este|isso|isto|o|a|meu|minha|esses|estes|essa|esta)");
const arquivoVideo = palavra("\\.(?:mp4|mov|m4v|avi|mkv|webm|mts|3gp)", false);
const outraFerramenta = palavra("hyper ?frames");

const ehVideo =
  (arquivoVideo.test(texto) || direto.test(texto) || (objeto.test(texto) && acao.test(texto))) && !outraFerramenta.test(texto);
if (!ehVideo) process.exit(0);

const pasta = join(tmpdir(), "editor-pro");
const marca = join(pasta, sessao);
if (existsSync(marca)) process.exit(0);
try {
  mkdirSync(pasta, { recursive: true });
  writeFileSync(marca, "1");
} catch {}

const aviso =
  "Editor Pro: este pedido parece de edição de vídeo (ou trouxe arquivos de vídeo). Carregue a skill `editar` " +
  "(Skill tool) e siga o fluxo dela: tudo na mesma conversa, só duas paradas (plano e prévia), estado em _EDITOR-PRO/projeto.json. Os módulos de motion (motionmaxxing, pixel2motion, effects) " +
  "são escolhidos no plano. Se o usuário não quer editar (só perguntou algo sobre vídeo), responda normalmente.";

// Acentos viram \uXXXX para não depender da codificação do terminal.
const json = JSON.stringify({ hookSpecificOutput: { hookEventName: "UserPromptSubmit", additionalContext: aviso } }).replace(
  /[\u007f-￿]/g,
  (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"),
);
process.stdout.write(json);
