// fundo na cor de destaque varre a palavra enquanto ela é dita
var SOBRE = getComputedStyle(document.documentElement).getPropertyValue("--cor-sobre-destaque").trim() || "#fff";
tl.set(g, { visibility: "visible" }, gs);
tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power2.out" }, gs);
words.forEach(function (w) {
  var ws = parseFloat(w.dataset.ws), we = parseFloat(w.dataset.we);
  var bg = w.querySelector(".P-fundo"), tx = w.querySelector(".P-texto");
  tl.fromTo(bg, { opacity: 0, scaleX: 0 }, { opacity: 1, scaleX: 1, duration: Math.min(0.15, we - ws), ease: "power2.out" }, ws);
  tl.set(w, { webkitTextStroke: "0px rgba(0,0,0,0)" }, ws);
  tl.set(tx, { color: SOBRE }, ws);
  tl.to(bg, { opacity: 0, duration: 0.1, ease: "power2.in" }, we);
  tl.set(tx, { clearProps: "color" }, we + 0.1);
  tl.set(w, { clearProps: "webkitTextStroke" }, we + 0.1);
});
tl.to(g, { opacity: 0, duration: 0.1, ease: "power2.in" }, ge - 0.1);
