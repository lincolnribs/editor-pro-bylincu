// a palavra acende quando é dita; a pílula aparece seca no começo do grupo
var ATIVA = getComputedStyle(document.documentElement).getPropertyValue("--cor-ativa").trim() || "#1c1e1d";
var APAGADA = getComputedStyle(document.documentElement).getPropertyValue("--cor-apagada").trim() || "#a6a6a6";
tl.set(g, { opacity: 1, visibility: "visible" }, gs);
words.forEach(function (w, i) {
  tl.set(w, { color: i === 0 ? ATIVA : APAGADA }, gs);
  if (i === 0) return;
  tl.to(w, { color: ATIVA, duration: 0.1, ease: "none" }, Math.max(gs, parseFloat(w.dataset.ws) - 0.05));
});
