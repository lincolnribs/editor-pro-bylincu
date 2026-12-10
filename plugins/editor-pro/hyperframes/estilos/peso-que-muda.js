// a linha que está sendo dita fica forte (800), a outra fina (300)
var lines = g.querySelectorAll(".P-linha");
tl.set(g, { visibility: "visible" }, gs);
tl.fromTo(g, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.12, ease: "power3.out" }, gs);
if (lines.length === 2) {
  var sw = parseFloat(lines[1].dataset.ls);
  tl.set(lines[0], { fontWeight: 800 }, gs);
  tl.set(lines[1], { fontWeight: 300 }, gs);
  tl.to(lines[0], { fontWeight: 300, duration: 0.12, ease: "power2.out" }, sw);
  tl.to(lines[1], { fontWeight: 800, duration: 0.12, ease: "power2.out" }, sw);
} else {
  tl.set(lines[0], { fontWeight: 800 }, gs);
}
