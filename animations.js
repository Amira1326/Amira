"use strict";
const reveal = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("on")), { threshold: 0.03 });
document.querySelectorAll(".r").forEach(s => reveal.observe(s));
