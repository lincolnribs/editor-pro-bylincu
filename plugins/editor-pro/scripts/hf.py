"""Motor do Editor Pro: HyperFrames (HTML renderizado em vídeo).

Monta um projeto HyperFrames em _EDITOR-PRO/hf/ a partir do roteiro.json, do extras.js (peças sob medida)
e da transcrição da base: imagem (base, clipes, B-roll, câmera), textos, peças, legenda, acabamento e fecho.
Renderiza para _EDITOR-PRO/imagem*.mp4 e o mixar do ep.py põe SFX e trilha por cima.

  ep.py hf <pasta>                  monta (ou remonta) o projeto
  ep.py hf <pasta> --checar         monta e roda o check do HyperFrames
  ep.py render <pasta> [--previa]   monta, renderiza e mixa (também: ep.py hf <pasta> --render)
  ep.py hf estilos                  lista o catálogo

Roteiro (roteiro.json), bloco novo:
  "legenda": {"estilo": "pilula-karaoke", "trechos": [{"de": 8.5, "ate": 14, "estilo": "fundo-na-palavra"}]}
Telemetria do HyperFrames sempre desligada (HYPERFRAMES_NO_TELEMETRY=1).
"""
import html
import json
import os
import re
import shutil
import subprocess
import sys
import time

AQUI = os.path.dirname(os.path.abspath(__file__))
PLUGIN = os.path.dirname(AQUI)
HF = os.path.join(PLUGIN, "hyperframes")
ESTILOS = os.path.join(HF, "estilos")
FONTES = os.path.join(PLUGIN, "template", "media", "fontes")
VERSAO = "0.10.30"  # fixa: só subir depois de testar os estilos
W, H, FPS = 1080, 1920, 30
BASE_SEGURA = 672  # borda de baixo da legenda, px a partir do fim do quadro


def catalogo():
    with open(os.path.join(ESTILOS, "catalogo.json"), encoding="utf-8") as f:
        return {e["nome"]: e for e in json.load(f)["estilos"]}


def ambiente():
    env = dict(os.environ)
    env["HYPERFRAMES_NO_TELEMETRY"] = "1"
    env["DO_NOT_TRACK"] = "1"
    return env


def npx(args, cwd, log=None):
    exe = shutil.which("npx") or shutil.which("npx.cmd")
    if not exe:
        raise SystemExit("npx não encontrado: instale o Node.js 18+ (Windows: winget install OpenJS.NodeJS.LTS)")
    cmd = [exe, "-y", f"hyperframes@{VERSAO}"] + args
    r = subprocess.run(cmd, cwd=cwd, env=ambiente(), capture_output=True, text=True, encoding="utf-8", errors="replace")
    if log:
        with open(log, "w", encoding="utf-8") as f:
            f.write(r.stdout + "\n" + r.stderr)
    return r


# ---------------- grupos de legenda ----------------
FIM_FRASE = re.compile(r"[.!?…]$")
PAUSA = re.compile(r"[,;:]$")


def agrupar(ws, minimo=3, maximo=5):
    """ws: [(ini, fim, texto)]. Quebra no fim de frase, numa pausa de 0,15 s ou mais, na vírgula (se já tem o mínimo) ou no máximo."""
    grupos, atual = [], []
    for k, w in enumerate(ws):
        atual.append(w)
        prox = ws[k + 1] if k + 1 < len(ws) else None
        pausa = prox is not None and prox[0] - w[1] >= 0.15
        if (prox is None or len(atual) >= maximo or FIM_FRASE.search(w[2])
                or (pausa and len(atual) >= 2) or (PAUSA.search(w[2]) and len(atual) >= minimo)):
            grupos.append(atual)
            atual = []
    # grupo de uma palavra só (viúva) cola no anterior quando cabe
    saida = []
    for g in grupos:
        if len(g) == 1 and saida and len(saida[-1]) < maximo + 1 and g[0][0] - saida[-1][-1][1] < 0.4:
            saida[-1] = saida[-1] + g
        else:
            saida.append(g)
    return saida


def janelas(grupos, dur):
    """(abre, fecha) de cada grupo: abre 0,05 s antes da 1ª palavra (nunca antes de 0,1 s),
    fecha 0,35 s depois da última ou no começo do próximo grupo."""
    out = []
    for i, g in enumerate(grupos):
        ab = max(0.1, g[0][0] - 0.05)
        fe = g[-1][1] + 0.35
        if i + 1 < len(grupos):
            fe = min(fe, max(ab + 0.2, grupos[i + 1][0][0] - 0.05))
        out.append((round(ab, 3), round(min(fe, dur), 3)))
    return out


# ---------------- marcação e cena ----------------
def span(P, gi, wi, w, ini, dentro):
    return (f'<span id="{P}-w{gi}-{wi}" class="{P}-word" data-ws="{round(w[0] - ini, 3)}" '
            f'data-we="{round(w[1] - ini, 3)}">{dentro}</span>')


def marcacao(modo, P, gi, g, ini):
    esc = lambda w: html.escape(w[2])
    if modo == "pilula":
        ws = " ".join(span(P, gi, k, w, ini, esc(w)) for k, w in enumerate(g))
        return f'<div class="{P}-pilula"><div class="{P}-copy">{ws}</div></div>'
    if modo == "fundo":
        ws = "".join(span(P, gi, k, w, ini, f'<span class="{P}-fundo"></span><span class="{P}-texto">{esc(w)}</span>')
                     for k, w in enumerate(g))
        return f'<div class="{P}-linha">{ws}</div>'
    if modo == "duas-linhas":
        corte = (len(g) + 1) // 2 if len(g) >= 3 else len(g)
        linhas, base, out = ([g[:corte], g[corte:]] if corte < len(g) else [g]), 0, []
        for li, lw in enumerate(linhas):
            ws = " ".join(span(P, gi, base + k, w, ini, esc(w)) for k, w in enumerate(lw))
            out.append(f'<div class="{P}-linha" data-ls="{round(lw[0][0] - ini, 3)}">{ws}</div>')
            base += len(lw)
        return f'<div class="{P}-copy">{"".join(out)}</div>'
    ws = " ".join(span(P, gi, k, w, ini, esc(w)) for k, w in enumerate(g))
    return f'<div class="{P}-linha">{ws}</div>'


def ler(nome, ext):
    with open(os.path.join(ESTILOS, f"{nome}.{ext}"), encoding="utf-8") as f:
        return f.read()


def prefixar(txt, P):
    return re.sub(r"\.P-", f".{P}-", txt).replace('"P-', f'"{P}-')


def cena(cid, estilo, grupos, ini, dur, fontes_css):
    cat = catalogo()[estilo]
    P = re.sub(r"[^a-z0-9]", "", cid)[:10] or "c"
    jan = janelas(grupos, ini + dur)
    corpo = []
    for gi, (g, (ab, fe)) in enumerate(zip(grupos, jan)):
        corpo.append(f'      <div id="{P}-g{gi}" class="{P}-group" data-gs="{round(ab - ini, 3)}" data-ge="{round(fe - ini, 3)}">'
                     f'{marcacao(cat["marcacao"], P, gi, g, ini)}</div>')
    css = prefixar(ler(estilo, "css"), P)
    js = prefixar(ler(estilo, "js"), P)
    js = "\n".join("        " + l for l in js.splitlines())
    return f"""<template>
  <style>
{fontes_css}
    #root {{ position: absolute; inset: 0; pointer-events: none; }}
    /* faixa da legenda: largura total, borda de baixo a {BASE_SEGURA} px do fim do quadro */
    /* lados: 90 px à esquerda e 160 px à direita, fora da barra de botões do Reels/TikTok/Shorts */
    #{P}-stage {{ position: absolute; left: 90px; right: 160px; bottom: {BASE_SEGURA}px; height: 320px; overflow: visible; }}
    .{P}-group {{ position: absolute; left: 0; right: 0; bottom: 0; display: flex; justify-content: center;
      align-items: flex-end; opacity: 0; visibility: hidden; }}
{css}
  </style>
  <div id="root" data-composition-id="{cid}" data-width="{W}" data-height="{H}" data-duration="{round(dur, 3)}">
    <div id="{P}-stage">
{chr(10).join(corpo)}
    </div>
  </div>
  <script>
    (function () {{
      var tl = gsap.timeline({{ paused: true }});
      document.querySelectorAll("#{P}-stage .{P}-group").forEach(function (g) {{
        var gs = parseFloat(g.dataset.gs), ge = parseFloat(g.dataset.ge);
        var words = g.querySelectorAll(".{P}-word");
{js}
        tl.set(g, {{ opacity: 0, visibility: "hidden" }}, ge);
      }});
      window.__timelines["{cid}"] = tl;
    }})();
  </script>
</template>
"""


# ---------------- textos do roteiro (motor.js) ----------------
MARGEM_X, TOPO_SEGURO = 35, 220


def faces(rot, proj_media, destino):
    """@font-face com prefixo "EP " (o HyperFrames traz fontes embutidas com os mesmos nomes) para as famílias do tema
    e as padrão. Devolve (css, {familia: nome_css}, lista para document.fonts.load)."""
    tema = rot.get("tema") or {}
    cat = catalogo_fontes()
    pedidos = [(tema.get("fonte") or "Montserrat", tema.get("arquivoFonte")),
               (tema.get("fonteImpacto") or "Anton", tema.get("arquivoFonteImpacto")),
               (tema.get("fonteSerifa") or "Instrument Serif", tema.get("arquivoFonteSerifa")),
               ("Montserrat", None), ("Anton", None), ("Instrument Serif", None)]
    css, nomes, carregar = [], {}, []
    os.makedirs(destino, exist_ok=True)
    for fam, arq in pedidos:
        if fam in nomes:
            continue
        nome = "EP " + fam
        arquivos = []
        if arq and os.path.exists(os.path.join(proj_media, arq)):
            arquivos = [(os.path.join(proj_media, arq), "italic" if fam == tema.get("fonteSerifa") else "normal", "100 900")]
        elif fam in cat:
            e = cat[fam]
            lo, hi = e["pesos"]
            arquivos = [(os.path.join(FONTES, n), "italic" if ch == "italic" else "normal", ch if ch.isdigit() else f"{lo} {hi}")
                        for ch, n in e["arquivos"].items()]
        if not arquivos:
            print(f"aviso: fonte {fam} sem arquivo (nem no catálogo, nem do cliente): cai na Montserrat")
            continue
        nomes[fam] = nome
        for origem, estilo, peso in arquivos:
            alvo = os.path.join(destino, os.path.basename(origem))
            if not os.path.exists(alvo):
                shutil.copy2(origem, alvo)
            css.append(f'    @font-face {{ font-family: "{nome}"; src: url("assets/fonts/{os.path.basename(origem)}"); '
                       f'font-weight: {peso}; font-style: {estilo}; }}')
            p0 = peso.split()[0]
            carregar.append(f'{estilo} {p0} 100px "{nome}"')
            if " " in peso:
                carregar.append(f'{estilo} {peso.split()[1]} 100px "{nome}"')
    return "\n".join(css), nomes, carregar


def blocos_de_texto(rot):
    """Tempo de entrada de cada palavra (segundos no vídeo), com as mesmas regras do Texto.tsx."""
    fps = rot.get("fps", FPS)
    q = lambda s: round(s * fps)
    tema = rot.get("tema") or {}
    A = tema.get("adiantar", 3)
    normal = lambda p: re.sub(r'[.,!?;:"“”()…]', "", p).lower()
    out = []
    for t in rot.get("textos") or []:
        if "inicio" not in t or "fim" not in t:
            continue
        estilo, entrada = t.get("estilo", "linha"), t.get("entrada", "corte")
        de = max(0, q(t["inicio"]) - A)
        dur = max(1, q(t["fim"]) - de)
        deslocar = q(t["inicio"]) - de - A
        linhas = [l.strip().split() for l in t["texto"].split("|")]
        linhas = [l for l in linhas if l]
        if estilo == "palavra" and len(linhas) == 1:
            linhas = [[p] for p in linhas[0]]
        alvo = {normal(d) for d in t.get("destaque") or []}
        pal = [{"p": p, "linha": li, "destaque": normal(p) in alvo} for li, ps in enumerate(linhas) for p in ps]
        tempos = t.get("tempos") or []
        ini = [q(tempos[k] - t["inicio"]) if k < len(tempos) and tempos[k] is not None else k * 4 for k in range(len(pal))]
        if entrada == "maquina" and not tempos:
            acc, ini = 0.0, []
            for w in pal:
                ini.append(round(acc))
                acc += (len(w["p"]) + 1) * 1.3
        if entrada == "deslizar":
            primeiro = {}
            for k, w in enumerate(pal):
                primeiro.setdefault(w["linha"], ini[k])
            ini = [primeiro[w["linha"]] for w in pal]
        for k, w in enumerate(pal):
            w["ini"] = round((de + max(0, ini[k] + deslocar)) / fps, 4)
        b = {k: t[k] for k in ("texto", "tipo", "caixaAlta", "destaqueFonte", "lado", "y", "centro", "tamanho", "cor") if k in t}
        b.update({"estilo": estilo, "entrada": entrada, "de": round(de / fps, 4), "fim": round((de + dur) / fps, 4), "palavras": pal})
        out.append(b)
    # dois textos no mesmo lugar não se sobrepõem: o anterior termina quando o seguinte começa (sem fantasma)
    lugar = lambda b: (b.get("y"), bool(b.get("centro")), b.get("estilo") == "lateral" and b.get("lado"))
    por_ini = sorted(out, key=lambda b: b["de"])
    for i, b in enumerate(por_ini):
        for c in por_ini[i + 1:]:
            if lugar(c) == lugar(b) and c["de"] < b["fim"]:
                b["fim"] = max(round(b["de"] + 2 / fps, 4), c["de"])
                break
    return out


def tema_js(rot, nomes):
    tema = rot.get("tema") or {}
    fam = lambda f, padrao: f'"{nomes.get(f, nomes.get(padrao, "EP Montserrat"))}", "EP Montserrat", sans-serif'
    return {
        "familia": fam(tema.get("fonte") or "Montserrat", "Montserrat"),
        "impacto": fam(tema.get("fonteImpacto") or "Anton", "Anton"),
        "serifa": fam(tema.get("fonteSerifa") or "Instrument Serif", "Instrument Serif"),
        "peso": tema.get("peso", 800), "cor": tema.get("cor", "#FFFFFF"), "destaque": tema.get("destaque", "#B8E351"),
        "fundo": tema.get("fundo"), "corSobreFundo": tema.get("corSobreFundo"), "sobreDestaque": tema.get("corSobreDestaque", "#050607"),
        "corSobreDestaque": tema.get("corSobreDestaque", "#050607"),
        "tamanho": tema.get("tamanho", 92), "tamanhoLegenda": tema.get("tamanhoLegenda", 58), "pesoImpacto": tema.get("pesoImpacto", 400), "sombra": bool(tema.get("sombra")),
        "faixaY": rot.get("faixaY", 1120), "altura": H, "largura": W, "topo": TOPO_SEGURO, "baseSegura": BASE_SEGURA, "margemX": MARGEM_X,
    }


def cena_peca(rot, k, p, fcss, nomes, carregar, extras=""):
    cid = f"peca{k + 1}"
    dur = max(1 / FPS, float(p["fim"]) - float(p["inicio"]))
    with open(os.path.join(HF, "pecas", "curvas.js"), encoding="utf-8") as f:
        lib = f.read()
    with open(os.path.join(HF, "pecas", "pecas.js"), encoding="utf-8") as f:
        lib += chr(10) + f.read()
    if extras:
        lib = extras + chr(10) + lib
    props = p.get("props") or {}
    # vídeo de uma peça (props.video, ou props.arquivo de vídeo): um <video> com tempo próprio dentro de um molde
    # que a peça move (kit.video); o vídeo em si nunca é animado
    vid = props.get("video") or (props.get("arquivo") if str(props.get("arquivo", "")).lower().endswith((".mp4", ".mov", ".webm")) else None)
    molde = ""
    if vid:
        ms = f' data-media-start="{round(float(props.get("desde", 0)), 3)}"' if props.get("desde") else ""
        molde = (f'<div id="{cid}-molde" style="position:absolute; left:0; top:0; width:100%; height:100%; overflow:hidden">'
                 f'<video id="{cid}-video" class="clip" data-start="0" data-duration="{round(dur, 3)}"{ms} src="{vid}" muted playsinline '
                 f'style="width:100%; height:100%; object-fit:cover"></video></div>')
    dados = (f"var TEMA = {json.dumps(tema_js(rot, nomes), ensure_ascii=False)};" + chr(10) +
             f"var CARREGAR = {json.dumps(carregar, ensure_ascii=False)};" + chr(10) +
             f"var PECA = {json.dumps({'id': cid, 'nome': p['nome'], 'props': p.get('props') or {}, 'dur': round(dur, 4)}, ensure_ascii=False)};")
    return cid, dur, f"""<template>
  <style>
{fcss}
    #root {{ position: absolute; inset: 0; pointer-events: none; }}
    #{cid}-palco {{ position: absolute; inset: 0; }}
  </style>
  <div id="root" data-composition-id="{cid}" data-width="{W}" data-height="{H}" data-duration="{round(dur, 3)}">
    <div id="{cid}-palco" data-layout-allow-overflow>{molde}</div>
  </div>
  <script>
{dados}
{lib}
  </script>
</template>
"""


def cena_textos(rot, blocos, fcss, nomes, carregar):
    dur = float(rot["duracao"])
    T = tema_js(rot, nomes)
    with open(os.path.join(HF, "textos", "motor.js"), encoding="utf-8") as f:
        motor = f.read()
    dados = (f"var CENA = \"textos\";\nvar TEMA = {json.dumps(T, ensure_ascii=False)};\n"
             f"var CARREGAR = {json.dumps(carregar, ensure_ascii=False)};\nvar TEXTOS = {json.dumps(blocos, ensure_ascii=False)};")
    return f"""<template>
  <style>
{fcss}
    #root {{ position: absolute; inset: 0; pointer-events: none; }}
    #txt-palco {{ position: absolute; inset: 0; }}
    #txt-medidor {{ position: absolute; visibility: hidden; top: 0; left: 0; white-space: pre; }}
    .txt-bloco {{ position: absolute; display: flex; visibility: hidden; }}
  </style>
  <div id="root" data-composition-id="textos" data-width="{W}" data-height="{H}" data-duration="{round(dur, 3)}">
    <div id="txt-medidor"></div>
    <div id="txt-palco" data-layout-allow-overflow></div>
  </div>
  <script>
{dados}
{motor}
  </script>
</template>
"""


# ---------------- projeto ----------------
def catalogo_fontes():
    with open(os.path.join(FONTES, "catalogo.json"), encoding="utf-8") as f:
        return {e["familia"]: e for e in json.load(f)["fontes"]}


def fontes(tema, proj_media, destino):
    """Copia a fonte do texto (arquivo do cliente, ou a do catálogo pelo nome, ou Montserrat) e devolve o @font-face."""
    os.makedirs(destino, exist_ok=True)
    arq = tema.get("arquivoFonte")
    origem = os.path.join(proj_media, arq) if arq else None
    faces = []
    if origem and os.path.exists(origem):
        faces.append((os.path.basename(origem), "normal", "100 900"))
        pasta = os.path.dirname(origem)
    else:
        cat = catalogo_fontes()
        e = cat.get(tema.get("fonte") or "") or cat["Montserrat"]
        pasta = FONTES
        lo, hi = e["pesos"]
        for chave, nome in e["arquivos"].items():
            estilo = "italic" if chave == "italic" else "normal"
            peso = chave if chave.isdigit() else f"{lo} {hi}"
            faces.append((nome, estilo, peso))
    css = []
    for nome, estilo, peso in faces:
        shutil.copy2(os.path.join(pasta, nome), os.path.join(destino, nome))
        css.append(f'    @font-face {{ font-family: "EPTexto"; src: url("assets/fonts/{nome}"); '
                   f'font-weight: {peso}; font-style: {estilo}; }}')
    base = faces[0][0].split("-")[0].split(".")[0]
    lic = os.path.join(pasta, f"OFL-{base}.txt")
    if os.path.exists(lic):
        shutil.copy2(lic, destino)
    # nome próprio: o HyperFrames traz fontes embutidas e um nome igual cairia nelas
    return chr(10).join(css)


def variaveis(tema):
    c = lambda k, p: tema.get(k) or p
    return (f'--fonte-texto: "EPTexto", sans-serif; --cor-texto: {c("cor", "#ffffff")}; '
            f'--cor-destaque: {c("destaque", "#B8E351")}; --cor-sobre-destaque: {c("corSobreDestaque", "#050607")}; '
            f'--cor-ativa: #1c1e1d; --cor-apagada: #a6a6a6; --cor-pilula: #e7e5e7;')


def trechos_de(leg, dur):
    """[(de, ate, estilo)] cobrindo o vídeo: o estilo base e os trechos com outro estilo."""
    base = leg.get("estilo", "pilula-karaoke")
    marcas = sorted(leg.get("trechos") or [], key=lambda t: t["de"])
    out, t = [], 0.0
    for m in marcas:
        if m["de"] > t + 0.05:
            out.append((t, m["de"], base))
        out.append((max(t, m["de"]), min(dur, m.get("ate", dur)), m["estilo"]))
        t = min(dur, m.get("ate", dur))
    if t < dur - 0.05:
        out.append((t, dur, base))
    return [x for x in out if x[1] - x[0] > 0.3]


U = 8 / FPS  # unidade de tempo do Editor Pro (8 quadros)


def ligar(proj, hf, rel):
    """Liga (hardlink, ou copia) media/<rel> em hf/assets/m/<rel> e devolve o caminho do projeto HyperFrames."""
    origem = os.path.join(proj, "media", rel)
    if not os.path.exists(origem):
        raise SystemExit(f"arquivo do roteiro não encontrado em media/: {rel}")
    destino = os.path.join(hf, "assets", "m", rel)
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    if not os.path.exists(destino):
        try:
            os.link(origem, destino)
        except OSError:
            shutil.copy2(origem, destino)
    return "assets/m/" + rel.replace(os.sep, "/")


NIVEIS_PUNCH = {"neutro": 1.0, "leve": 1.07, "enfase": 1.16, "impacto": 1.27}


def escalas_punch(trechos, base=None, fps=FPS):
    """Escala de cada trecho da base, por intenção. Alterna leve <-> enfase a cada corte (plano com menos de 20 quadros
    não troca); `base.punch` = {"padrao": ["leve", "enfase"], "niveis": {...}, "enquadrar": 1.1} e
    `base.punchEm` = [{"t": s, "nivel": "impacto"}] (o trecho que contém t usa esse nível)."""
    base = base or {}
    cfg = base.get("punch") or {}
    niveis = dict(NIVEIS_PUNCH, **(cfg.get("niveis") or {}))
    padrao = cfg.get("padrao") or ["leve", "enfase"]
    k = float(cfg.get("enquadrar", 1.0))  # aperta o quadro inteiro quando a pessoa está pequena no bruto
    out, i = [], 0
    for n, t in enumerate(trechos):
        if n > 0 and t["quadros"] < 20:
            out.append(out[-1])
            continue
        out.append(round(niveis[padrao[i % len(padrao)]] * k, 3))
        i += 1
    for m in base.get("punchEm") or []:
        for n, t in enumerate(trechos):
            if t["quadro_saida"] / fps <= m["t"] < (t["quadro_saida"] + t["quadros"]) / fps:
                out[n] = round(niveis.get(m.get("nivel", "impacto"), 1.27) * k, 3)
    return out


def atributo_cor(cor):
    """data-color-grading do HyperFrames (média e cor no próprio vídeo; o texto e as peças ficam com a cor exata da marca).
    `cor` = {"preset": "bright-pop", "intensidade": 0.7, "grao": 0.15, "vinheta": 0.15, "ajuste": {...}}."""
    if not cor:
        return ""
    g = {}
    if cor.get("preset"):
        g["preset"] = cor["preset"]
        g["intensity"] = float(cor.get("intensidade", 0.7))
    if cor.get("ajuste"):
        g["adjust"] = cor["ajuste"]
    det = {}
    if cor.get("grao"):
        det["grain"] = float(cor["grao"])
    if cor.get("vinheta"):
        det["vignette"] = float(cor["vinheta"])
    if det:
        g["details"] = det
    return f' data-color-grading="{html.escape(json.dumps(g), quote=True)}"' if g else ""


def imagem(rot, proj, hf):
    """Camadas de vídeo (base, clipes, B-roll) e os tweens de câmera delas na timeline main."""
    dur = float(rot["duracao"])
    fps = rot.get("fps", FPS)
    rosto = rot.get("rosto") or {"x": 50, "y": 35}
    origem = f'{rosto["x"]}% {rosto["y"]}%'
    html, tl = [], []
    r3 = lambda x: round(float(x), 3)
    base = rot.get("base") or {}
    cor = atributo_cor(rot.get("cor"))
    if base.get("arquivo"):
        src = ligar(proj, hf, base["arquivo"])
        html.append(f'      <div id="cam-base" class="cam" style="z-index:1; transform-origin:{origem}">\n'
                    f'        <video id="base" class="clip"{cor} src="{src}" data-start="0" data-duration="{r3(dur)}" '
                    f'data-track-index="0" data-has-audio="true" data-volume="1" playsinline></video>\n      </div>')
        tr = base.get("trechos") or []
        if base.get("punchIn", True) and tr:
            esc = escalas_punch(tr, base, fps)
            for t, e in zip(tr, esc):
                ini, fim = t["quadro_saida"] / fps, (t["quadro_saida"] + t["quadros"]) / fps
                # punch visível na palavra-gatilho só quando cai no meio do plano; no corte a troca é seca (o corte esconde)
                pts = sorted(m["t"] for m in base.get("punchEm") or [] if ini + 0.2 < m["t"] < fim - 0.2)
                if not pts:
                    tl.append(f'      tl.fromTo("#cam-base", {{ scale: {e} }}, {{ scale: {round(e + 0.012, 3)}, duration: {r3(fim - ini)}, ease: "sine.inOut", immediateRender: false }}, {r3(ini)});')
                    continue
                antes = round(e / (1 + (e - 1) * 0.6), 3)  # até a palavra, um quadro mais aberto
                tl.append(f'      tl.fromTo("#cam-base", {{ scale: {antes} }}, {{ scale: {round(antes + 0.006, 3)}, duration: {r3(pts[0] - ini)}, ease: "sine.inOut", immediateRender: false }}, {r3(ini)});')
                tl.append(f'      tl.fromTo("#cam-base", {{ scale: {round(antes + 0.006, 3)} }}, {{ scale: {e}, duration: 0.167, ease: "expo.out", immediateRender: false }}, {r3(pts[0])});')
                resto = fim - pts[0] - 0.167
                if resto > 0.05:
                    tl.append(f'      tl.fromTo("#cam-base", {{ scale: {e} }}, {{ scale: {round(e + 0.01, 3)}, duration: {r3(resto)}, ease: "sine.inOut", immediateRender: false }}, {r3(pts[0] + 0.167)});')
    for k, c in enumerate(rot.get("clipes") or []):
        src = ligar(proj, hf, c["arquivo"])
        ini, fim = float(c["inicio"]), float(c["fim"])
        som = 'data-has-audio="true" data-volume="1"' if c.get("mudo") is False else "muted"
        html.append(f'      <div id="cam-c{k}" class="cam" style="z-index:{2 + k}; transform-origin:{origem}">\n'
                    f'        <video id="clipe{k}" class="clip"{atributo_cor(c.get("cor", rot.get("cor")))} src="{src}" data-start="{r3(ini)}" data-duration="{r3(fim - ini)}" '
                    f'data-media-start="{r3(c.get("desde", 0))}" data-track-index="0" {som} playsinline></video>\n      </div>')
        z0, z1 = c.get("zoom") or ([1.0, 1.06] if k % 2 == 0 else [1.06, 1.0])
        tl.append(f'      tl.fromTo("#cam-c{k}", {{ scale: {z0} }}, {{ scale: {z1}, duration: {r3(fim - ini)}, ease: "sine.inOut", immediateRender: false }}, {r3(ini)});')
    nb = len(rot.get("clipes") or [])
    for k, b in enumerate(rot.get("broll") or []):
        src = ligar(proj, hf, b["arquivo"])
        ini, fim = float(b["inicio"]), float(b["fim"])
        html.append(f'      <div id="cam-b{k}" class="cam" style="z-index:{3 + nb + k}; opacity:0">\n'
                    f'        <video id="broll{k}" class="clip"{atributo_cor(b.get("cor", rot.get("cor")))} src="{src}" data-start="{r3(ini)}" data-duration="{r3(fim - ini)}" '
                    f'data-media-start="{r3(b.get("desde", 0))}" data-track-index="2" muted playsinline></video>\n      </div>')
        z0, z1 = b.get("zoom") or [1, 1.06]
        f = r3(U / 2)
        tl.append(f'      tl.fromTo("#cam-b{k}", {{ opacity: 0, scale: {z0} }}, {{ opacity: 1, scale: {z0 + (z1 - z0) * f / (fim - ini):.4f}, duration: {f}, ease: "none", immediateRender: false }}, {r3(ini)});')
        tl.append(f'      tl.to("#cam-b{k}", {{ scale: {z1}, duration: {r3(fim - ini - f)}, ease: "sine.out" }}, {r3(ini + f)});')
        tl.append(f'      tl.to("#cam-b{k}", {{ opacity: 0, duration: {f}, ease: "none" }}, {r3(fim - f)});')
    return "\n".join(html), "\n".join(tl)


def montar(pasta, ep):
    """ep = módulo ep.py (para caminhos, roteiro e transcrição)."""
    proj = ep.projeto(pasta)
    rot0 = ep.ler_json(os.path.join(proj, "roteiro.json"))
    if rot0 and rot0.get("textos") and ep.palavras_da_base(pasta):
        ep.preencher_tempos(pasta)
    rot = ep.ler_json(os.path.join(proj, "roteiro.json"))
    if not rot:
        raise SystemExit("sem roteiro.json. Rode: ep.py projeto <pasta>")
    dur = float(rot["duracao"])
    base = (rot.get("base") or {}).get("arquivo")
    if base and not os.path.exists(os.path.join(proj, "media", base)):
        raise SystemExit(f"base.arquivo não encontrado em media/: {base}")
    if not base and not rot.get("clipes") and not rot.get("pecas"):
        raise SystemExit("o roteiro precisa de base.arquivo (talking head), clipes (montagem) ou peças (motion)")
    ws = ep.palavras_da_base(pasta) if base else []
    if base and not ws and (rot.get("legenda") or rot.get("textos")):
        print("aviso: sem transcrição da base, vídeo sai sem legenda (ep.py transcrever <pasta> _EDITOR-PRO/edicao/media/" + base + ")")
    cat = catalogo()
    leg = rot.get("legenda") or {}
    trechos = trechos_de(leg, dur) if ws and rot.get("legenda") else []
    for _, _, e in trechos:
        if e not in cat:
            raise SystemExit(f"estilo de legenda desconhecido: {e} (ep.py hf estilos)")

    hf = ep.trabalho(pasta, "hf")
    if os.path.isdir(os.path.join(hf, "compositions")):
        shutil.rmtree(os.path.join(hf, "compositions"))
    os.makedirs(os.path.join(hf, "compositions"), exist_ok=True)
    os.makedirs(os.path.join(hf, "assets", "js"), exist_ok=True)
    shutil.copy2(os.path.join(HF, "assets", "js", "gsap.min.js"), os.path.join(hf, "assets", "js", "gsap.min.js"))
    tema = rot.get("tema") or {}
    shutil.rmtree(os.path.join(hf, "assets", "fonts"), ignore_errors=True)
    fcss = fontes(tema, os.path.join(proj, "media"), os.path.join(hf, "assets", "fonts"))
    shutil.rmtree(os.path.join(hf, "assets", "m"), ignore_errors=True)
    camada, tl_img = imagem(rot, proj, hf)
    shutil.copy2(os.path.join(HF, "assets", "grao.png"), os.path.join(hf, "assets", "grao.png"))
    trs = list(rot.get("transicoes") or [])
    trs += [{"t": c["inicio"], "tipo": c["entrada"]} for k, c in enumerate(rot.get("clipes") or []) if k > 0 and c.get("entrada") not in (None, "corte")]
    TIPOS = ("flash", "blur", "obturador", "zoom", "camera", "chicote", "luz", "mergulho")
    for t in trs:
        if t.get("tipo") not in TIPOS + ("corte", None):
            print(f"aviso: transição desconhecida \"{t.get('tipo')}\" em {t.get('t')}s virou corte ({', '.join(TIPOS)})")
    trs = [t for t in trs if t.get("tipo") in TIPOS]
    acab = rot.get("acabamento") or {}
    fecho = dict(rot["fecho"]) if rot.get("fecho") else None
    tema = rot.get("tema") or {}
    camadas = ['      <div id="deriva" style="position:absolute; inset:0; z-index:1; overflow:hidden">',
               '        <div id="camera" style="position:absolute; inset:0">', camada, '        </div>', '      </div>']
    if any(t["tipo"] == "flash" for t in trs):
        camadas.append('      <div id="tr-flash" style="position:absolute; inset:0; z-index:20; background:#fff; opacity:0"></div>')
    if any(t["tipo"] == "chicote" for t in trs):  # borrão só num eixo (o CSS blur() é igual nos dois)
        camadas.append('      <svg width="0" height="0" style="position:absolute"><filter id="ep-chicote" x="-10%" y="-10%" width="120%" height="120%">'
                       '<feGaussianBlur id="ep-chicote-b" stdDeviation="0 0" edgeMode="duplicate"/></filter></svg>')
    if any(t["tipo"] == "luz" for t in trs):
        camadas.append('      <div id="tr-luz-a" style="position:absolute; inset:0; z-index:22; pointer-events:none; mix-blend-mode:screen; opacity:0"></div>')
        camadas.append('      <div id="tr-luz-b" style="position:absolute; left:-30%; right:-30%; top:6%; height:7%; z-index:22; pointer-events:none; mix-blend-mode:screen; opacity:0; '
                       'filter:blur(28px); background:linear-gradient(90deg, rgba(255,170,90,0), rgba(255,210,150,0.9) 50%, rgba(255,170,90,0))"></div>')
    if any(t["tipo"] == "mergulho" for t in trs):
        camadas.append('      <div id="tr-radial" style="position:absolute; inset:0; z-index:20; pointer-events:none; '
                       '-webkit-mask-image:radial-gradient(circle at 50% 42%, transparent 16%, #000 60%); mask-image:radial-gradient(circle at 50% 42%, transparent 16%, #000 60%)"></div>')
    if any(t["tipo"] == "blur" for t in trs):
        camadas.append('      <div id="tr-blur" style="position:absolute; inset:0; z-index:20"></div>')
    if any(t["tipo"] == "obturador" for t in trs):
        camadas.append('      <div id="tr-obt-a" style="position:absolute; left:0; right:0; top:0; height:0; z-index:21; background:#000"></div>')
        camadas.append('      <div id="tr-obt-b" style="position:absolute; left:0; right:0; bottom:0; height:0; z-index:21; background:#000"></div>')
    if acab.get("vinheta"):
        camadas.append(f'      <div id="vinheta" style="position:absolute; inset:0; z-index:30; pointer-events:none; '
                       f'background:radial-gradient(120% 85% at 50% 45%, transparent 55%, rgba(0,0,0,{min(0.4, acab["vinheta"])}) 100%)"></div>')
    if acab.get("grao") and not (rot.get("cor") or {}).get("grao"):
        camadas.append(f'      <div id="grao" style="position:absolute; inset:0; z-index:31; pointer-events:none; mix-blend-mode:overlay; '
                       f'background-image:url(assets/grao.png); background-size:256px 256px; opacity:{min(0.12, acab["grao"])}"></div>')
    if fecho:
        partes_f = []
        if fecho.get("tipo") == "logo":
            partes_f.append('<div id="fecho-blur" style="position:absolute; inset:0"></div>')
        else:
            fundo_f = fecho.get("fundo") or ("black" if fecho.get("tipo") == "fade" else tema.get("fundo") or "black")
            partes_f.append(f'<div id="fecho-fundo" style="position:absolute; inset:0; opacity:0; background:{fundo_f}"></div>')
        if fecho.get("tipo") == "cartela" and fecho.get("texto"):
            partes_f.append(f'<div id="fecho-texto" style="position:relative; font-family:var(--fonte-impacto); font-size:120px; line-height:0.98; '
                            f'text-align:center; padding:0 35px; opacity:0; color:{tema.get("corSobreFundo") or tema.get("cor") or "#fff"}">{html.escape(fecho["texto"])}</div>')
        if fecho.get("tipo") in ("logo", "cartela") and fecho.get("logo"):
            fecho["logo"] = ligar(proj, hf, fecho["logo"])
            partes_f.append(f'<img id="fecho-logo" src="{fecho["logo"]}" style="position:relative; width:{fecho.get("largura", 520)}px; opacity:0" />')
        camadas.append('      <div id="fecho" style="position:absolute; inset:0; z-index:200; visibility:hidden; display:flex; flex-direction:column; '
                       'justify-content:center; align-items:center; gap:48px">' + "".join(partes_f) + '</div>')
    with open(os.path.join(HF, "camera.js"), encoding="utf-8") as f:
        camera_js = f.read()
    dados_cam = json.dumps({"fps": rot.get("fps", FPS), "total": dur, "largura": W, "transicoes": trs,
                            "deriva": bool(acab.get("deriva")), "fecho": fecho}, ensure_ascii=False)
    camada = chr(10).join(camadas)
    tl_img += chr(10) + f"      var DADOS = {dados_cam};" + chr(10) + camera_js

    hosts = []
    for i, (de, ate, estilo) in enumerate(trechos):
        mn, mx = cat[estilo].get("palavras_por_grupo", [3, 5])
        pal = [w for w in ws if de <= (w[0] + w[1]) / 2 < ate]
        if not pal:
            continue
        grupos = agrupar(pal, mn, mx)
        cid = f"leg{i + 1}"
        with open(os.path.join(hf, "compositions", f"{cid}.html"), "w", encoding="utf-8") as f:
            f.write(cena(cid, estilo, grupos, de, ate - de, fcss))
        hosts.append(f'      <div id="{cid}" class="leg" data-composition-id="{cid}" data-composition-src="compositions/{cid}.html" '
                     f'data-start="{round(de, 3)}" data-duration="{round(ate - de, 3)}" data-track-index="1" '
                     f'data-track-kind="captions" data-width="{W}" data-height="{H}"></div>  <!-- {estilo} -->')

    blocos = blocos_de_texto(rot)
    pecas = rot.get("pecas") or []
    if True:  # fontes do tema: textos, peças e cartela do fecho
        tcss, nomes, carregar = faces(rot, os.path.join(proj, "media"), os.path.join(hf, "assets", "fonts"))
    with open(os.path.join(HF, "pecas", "pecas.js"), encoding="utf-8") as f:
        conhecidas = set(re.findall(r"^    (\w+): function", f.read(), re.M))
    extras = ""
    if os.path.isfile(os.path.join(proj, "extras.js")):
        with open(os.path.join(proj, "extras.js"), encoding="utf-8") as f:
            extras = f.read()
        conhecidas |= set(re.findall(r"^\s{0,4}(\w+): function", extras, re.M))
    feitas, puladas = 0, []
    for k, p in enumerate(pecas):
        if p.get("nome") not in conhecidas:
            puladas.append(p.get("nome"))
            continue
        if p.get("nome") == "Movimento" and (p.get("props") or {}).get("imagem"):
            p = dict(p, props=dict(p["props"], imagem=ligar(proj, hf, p["props"]["imagem"])))
        pr = p.get("props") or {}
        for chave in ("video", "arquivo"):
            if str(pr.get(chave, "")).lower().endswith((".mp4", ".mov", ".webm")):
                p = dict(p, props=dict(pr, **{chave: ligar(proj, hf, pr[chave])}))
        cid, pdur, html_p = cena_peca(rot, k, p, tcss, nomes, carregar, extras)
        with open(os.path.join(hf, "compositions", f"{cid}.html"), "w", encoding="utf-8") as f:
            f.write(html_p)
        hosts.append(f'      <div id="{cid}" class="peca" style="z-index:{40 if p["nome"] == "Fundo" else 41 + k}" data-composition-id="{cid}" '
                     f'data-composition-src="compositions/{cid}.html" data-start="{round(float(p["inicio"]), 3)}" data-duration="{round(pdur, 3)}" '
                     f'data-track-index="{4 + k % 3}" data-track-kind="graphics" data-width="{W}" data-height="{H}"></div>  <!-- {p["nome"]} -->')
        feitas += 1
    if puladas:
        print(f"aviso: peça(s) sem versão HyperFrames (nem em extras.js), fora do vídeo: {', '.join(sorted(set(puladas)))}")
    if blocos:
        with open(os.path.join(hf, "compositions", "textos.html"), "w", encoding="utf-8") as f:
            f.write(cena_textos(rot, blocos, tcss, nomes, carregar))
        hosts.insert(0, f'      <div id="textos" class="txt" data-composition-id="textos" data-composition-src="compositions/textos.html" '
                        f'data-start="0" data-duration="{round(dur, 3)}" data-track-index="3" data-track-kind="graphics" '
                        f'data-width="{W}" data-height="{H}"></div>  <!-- {len(blocos)} texto(s) do roteiro -->')

    indice = f"""<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width={W}, height={H}" />
    <!-- gerado por ep.py hf: edite o roteiro.json e rode de novo, ou ajuste aqui no Studio -->
    <script src="assets/js/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ width: {W}px; height: {H}px; overflow: hidden; background: #000; }}
{tcss}
      :root {{ {variaveis(tema)} --fonte-impacto: {tema_js(rot, nomes)['impacto']}; }}
      #root {{ position: relative; width: 100%; height: 100%; }}
      .cam {{ position: absolute; inset: 0; overflow: hidden; }}
      .cam video {{ position: absolute; left: 0; top: 0; width: {W}px; height: {H}px; object-fit: cover; }}
      .txt {{ z-index: 50; }}
      .leg {{ z-index: 100; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{round(dur, 3)}" data-fps="{FPS}" data-width="{W}" data-height="{H}">
{camada}
{chr(10).join(hosts)}
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      var tl = gsap.timeline({{ paused: true }});
{tl_img}
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
"""
    with open(os.path.join(hf, "index.html"), "w", encoding="utf-8") as f:
        f.write(indice)
    ep.gravar_json(os.path.join(hf, "hyperframes.json"), {"paths": {"blocks": "compositions", "components": "compositions/components", "assets": "assets"}})
    partes = []
    if blocos:
        partes.append(f"{len(blocos)} texto(s) do roteiro")
    if feitas:
        partes.append(f"{feitas} peça(s)")
    if trechos:
        partes.append("legenda: " + ", ".join(f"{de:.1f}-{ate:.1f}s {e}" for de, ate, e in trechos))
    print(f"ok: projeto HyperFrames em {hf} ({'; '.join(partes) or 'só imagem'})")
    return hf


def checar(hf):
    r = npx(["check", "--json"], hf, os.path.join(hf, "check.log"))
    try:
        d = json.loads(r.stdout[r.stdout.find("{"):])
    except ValueError:
        print("check: sem JSON (veja check.log)")
        return 1
    erros, avisos = [], []
    for sec, v in d.items():
        if not isinstance(v, dict):
            continue
        for f in v.get("findings") or []:
            msg = f"{sec}: {f.get('message') or f.get('code') or f}"
            if "composition file has" in msg:  # o index.html é gerado pelo ep.py: tamanho não é problema
                continue
            lista = erros if f.get("severity") == "error" else avisos
            if msg not in lista:  # o mesmo aviso vem repetido por quadro medido
                lista.append(msg)
    print(f"check: {len(erros)} erro(s), {len(avisos)} aviso(s) (detalhes em check.log)")
    for m in erros[:8]:
        print("  ✗", m[:220])
    for m in avisos[:6]:
        print("  ·", m[:220])
    return 1 if erros else 0


def render(pasta, ep, previa=False):
    hf = montar(pasta, ep)
    saida = ep.trabalho(pasta, "imagem-previa.mp4" if previa else "imagem.mp4")
    t0 = time.time()
    r = npx(["render", "--quality", "draft" if previa else "delivery", "-o", saida], hf, os.path.join(hf, "render.log"))
    if r.returncode != 0 or not os.path.exists(saida):
        print("ERRO no render do HyperFrames (log em _EDITOR-PRO/hf/render.log):")
        print("\n".join((r.stderr or r.stdout).strip().splitlines()[-10:]))
        sys.exit(1)
    print(f"imagem: {os.path.basename(saida)} em {time.time() - t0:.0f}s (HyperFrames)")
    ep.mixar(pasta, final=not previa)


def cmd(a, ep):
    if a and a[0] == "estilos":
        for e in catalogo().values():
            print(f"{e['nome']:<20} {', '.join(e['familias']):<18} {e['quando']}  Evitar: {e['evitar']}")
        return
    if not a:
        print(__doc__)
        return
    if "--render" in a:
        render(a[0], ep, previa="--previa" in a)
    else:
        hf = montar(a[0], ep)
        if "--checar" in a:
            sys.exit(checar(hf))
