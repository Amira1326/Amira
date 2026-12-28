"use strict";
// Small 2D network in About; drawn only while visible
(() => {
  const cv = $("vision"), c = cv.getContext("2d");
  const pts = Array.from({ length: 28 }, () => [Math.random(), Math.random(), (Math.random() - .5) / 900, (Math.random() - .5) / 900]);
  let visible = false;
  function draw() {
    const w = cv.width = cv.clientWidth, h = cv.height = cv.clientHeight;
    pts.forEach(p => { p[0] = (p[0] + p[2] + 1) % 1; p[1] = (p[1] + p[3] + 1) % 1; });
    pts.forEach((p, i) => {
      pts.slice(i + 1).forEach(q => {
        const d = Math.hypot((p[0] - q[0]) * w, (p[1] - q[1]) * h);
        if (d < 90) { c.strokeStyle = `rgba(57,125,206,${1 - d / 90})`; c.beginPath(); c.moveTo(p[0] * w, p[1] * h); c.lineTo(q[0] * w, q[1] * h); c.stroke(); }
      });
      c.fillStyle = i % 3 ? "#56D6E8" : "#8068C9"; c.beginPath(); c.arc(p[0] * w, p[1] * h, 2.5, 0, 7); c.fill();
    });
    if (visible && !reduced && !document.hidden) requestAnimationFrame(draw);
  }
  new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) draw(); }).observe(cv);
  document.addEventListener("visibilitychange", () => visible && !document.hidden && draw());
})();
