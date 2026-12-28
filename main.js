"use strict";
const $ = id => document.getElementById(id);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SECTIONS = ["about", "research", "projects", "skills", "education", "contact"];
const fold = (id, list) => list.forEach(([title, text]) => $(id).insertAdjacentHTML("beforeend", `<details class="k"><summary><b>${title}</b></summary><p>${text}</p></details>`));
fold("rs", [["◎ 01 — Machine Learning", "Exploring computational approaches that allow systems to learn from data."],
  ["⧉ 02 — Deep Learning", "Studying neural network architectures and representation learning."],
  ["◉ 03 — Computer Vision", "Exploring visual recognition, object detection, image classification, and image understanding."],
  ["⚖ 04 — Responsible AI", "Investigating fairness, reliability, transparency, and responsible AI development."]]);
fold("sk", [["Programming Languages", "Python · Java · JavaScript · HTML · CSS · PHP"], ["Artificial Intelligence", "Machine Learning · Deep Learning · Computer Vision · Neural Networks"],
  ["Libraries and Frameworks", "TensorFlow · Keras · OpenCV"], ["Data and Development", "SQL · Excel · Power BI · Git · GitHub"]]);
const closeIntro = () => { $("intro").hidden = true; };
$("skip").onclick = closeIntro;
["LOADING NEURAL NETWORK...", "SYSTEM ONLINE."].forEach((t, i) => setTimeout(() => { $("boot").textContent = t; }, 450 * (i + 1)));
setTimeout(closeIntro, reduced ? 0 : 1600);
