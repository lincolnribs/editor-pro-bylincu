// cada palavra sobe e pousa 0,18 s depois de começar a ser dita (sem passar do ponto)
function pouso(p) {
  var S = 0.78, R = 0.07, K = ((1 - R) / S) * 0.5;
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  if (p < S) { var x = p / S, inv = 1 - x; return (1 - R) * (0.5 * (1 - inv * inv * inv) + 0.5 * x); }
  var u = (p - S) / (1 - S), b = K * (1 - S), c = 3 * R - 2 * b, d = b - 2 * R;
  return 1 - R + b * u + c * u * u + d * u * u * u;
}
tl.set(g, { opacity: 1, visibility: "visible" }, gs);
words.forEach(function (w) {
  var land = parseFloat(w.dataset.ws) + 0.18;
  var st = Math.max(gs, land - 0.28);
  tl.set(w, { opacity: 0 }, gs);
  tl.fromTo(w, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: Math.max(0.08, land - st), ease: pouso }, st);
});
