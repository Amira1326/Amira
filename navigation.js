"use strict";
const go = name => $(name).scrollIntoView();
SECTIONS.forEach(name => {
  const b = document.createElement("button");
  b.textContent = name; b.onclick = () => go(name);
  b.onfocus = b.onmouseenter = () => { window.activeCluster = SECTIONS.indexOf(name); };
  b.onblur = b.onmouseleave = () => { window.activeCluster = -1; };
  $("ring").append(b);
});
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
["hero", ...SECTIONS].forEach(id => spy.observe($(id)));
