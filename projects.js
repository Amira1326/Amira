"use strict";
const D = window.DATA, IMG = "assets/project-previews/", GH = "https://github.com/Amira1326/", LIVE = "https://amira1326.github.io/";
const img = (f, alt) => `<figure><img class="shot" loading="lazy" src="${IMG}${f}.jpg" alt="${alt}"><figcaption>${alt}</figcaption></figure>`;
const pair = (...x) => `<div class="pair">${x.join("")}</div>`;
const AI_RUN = "I ran the analysis; the code, analysis and writing were done with an AI assistant (Claude).";
function bars(el, rows, unit) {
  const max = Math.max(...rows.map(r => r[1]));
  el.innerHTML = rows.map(([l, v]) => `<div class="bar"><span>${l}</span><i style="width:${max ? v / max * 100 : 0}%"></i><span>${v}${unit}</span></div>`).join("");
}
function chooser(box, options, render) {
  const tabs = document.createElement("div"), out = document.createElement("div");
  tabs.className = "tabs"; box.append(tabs, out);
  options.forEach(([label, value], i) => {
    const b = document.createElement("button"); b.textContent = label;
    b.onclick = () => { [...tabs.children].forEach(x => x.setAttribute("aria-pressed", x === b)); render(out, value); };
    tabs.append(b); if (!i) b.click();
  });
}
function confusion(out, run) {
  const M = D.cm[run], cv = document.createElement("canvas"), note = document.createElement("p");
  cv.className = "cm"; cv.width = cv.height = 28; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", "Confusion matrix, errors only");
  const c = cv.getContext("2d"), max = Math.max(...M.flatMap((r, i) => r.filter((_, j) => i !== j)));
  M.forEach((r, i) => r.forEach((v, j) => { c.fillStyle = i === j ? "#1c2b49" : `rgba(86,214,232,${v ? .2 + .8 * v / max : 0})`; c.fillRect(j, i, 1, 1); }));
  note.textContent = "Rows: true letter. Columns: predicted. Tap a cell.";
  cv.onclick = e => { const b = cv.getBoundingClientRect(), j = Math.floor((e.clientX - b.left) / b.width * 28), i = Math.floor((e.clientY - b.top) / b.height * 28); note.textContent = `True ${D.letters[i]} → predicted ${D.letters[j]}: ${M[i][j]}`; };
  out.replaceChildren(cv, note);
}
const PROJECTS = [
  { id: "eye", slug: "eye-on-green-sabya", name: "Eye on Green", title: "Satellite-Based Vegetation Monitoring in Sabya, Jazan", cover: "change", tools: "Python, Sentinel-2, NDVI, Geospatial Analysis",
    key: "NDVI > 0.3: 67.8 km² (2022) and 76.1 km² (2026)",
    text: ["A satellite-based environmental monitoring project investigating vegetation changes in Sabya using Sentinel-2 imagery and NDVI.",
      "How did vegetated area differ between October–November 2022 and 2026?", "Map NDVI for both seasons, measure the area change, and test how sensitive it is.",
      "Sentinel-2 L2A via Earth Search: 81 files on 21 dates (2022), 116 files on 26 dates (2026).",
      "Cloud-filtered files, scene classification mask, NDVI at 20 m, per-pixel median.", "Thresholds 0.2, 0.3 and 0.4; per-date median and a check excluding four unconfirmed files."],
    results: "Net area was higher in 2026 at all three thresholds, but its size depends on the threshold. Excluding four files gives +18.6, +6.7 and +3.2 km².",
    limits: "Two seasons only, so no long-term trend. Rainfall and crop cycles are not controlled. No field validation.", who: AI_RUN,
    visual(box) {
      box.innerHTML = pair(img("ndvi22", "NDVI, autumn 2022"), img("ndvi26", "NDVI, autumn 2026")) + img("change", "Change: green higher in 2026, red lower");
      chooser(box, D.eye.map(r => ["NDVI > " + r.threshold, r]), (o, r) => bars(o, [["2022", r.km2_2022], ["2026", r.km2_2026], ["gain", r.gain_km2], ["loss", r.loss_km2]], " km²"));
    } },
  { id: "quiet", slug: "quiet-failures", name: "Quiet Failures", title: "Evaluating Object Detection Robustness Under Synthetic Dust", cover: "dust", tools: "Python, YOLO11, Computer Vision, COCO",
    key: "Recall fell 50% (YOLO11n) and 26% (YOLO11m) at the highest level",
    text: ["An evaluation of pretrained YOLO detectors under synthetic dust. No model was trained.",
      "Does detection confidence warn us when dust hides objects?", "Measure precision, recall and mAP across five dust levels for two model sizes.",
      "First 200 annotated COCO val2017 images.", "Blur blended with a sand colour; matching at IoU 0.5, confidence 0.25; mAP from pycocotools.", "YOLO11n and YOLO11m, identical images and settings."],
    results: "Recall and mAP fell as dust increased, while mean confidence changed by under 10%. The larger model lost less.",
    limits: "Synthetic uniform dust, general photos, two models of one family, no confidence intervals. Recall differed by up to 0.8 points from an earlier run, cause unconfirmed.", who: AI_RUN,
    visual(box) {
      box.innerHTML = pair(img("clear", "Original, with detections (a worst-case example)"), img("dust", "Dust 0.75"));
      chooser(box, ["recall", "precision", "mAP50", "mAP50_95", "confidence"].map(m => [m, m]), (o, m) => bars(o, D.quiet.map(r => [`${r.model} · ${r.dust}`, +(r[m] * 100).toFixed(1)]), "%"));
    } },
  { id: "arabic", slug: "arabic-handwriting-recognition", name: "Where Do Dots Matter?", title: "CNN-Based Handwritten Arabic Character Classification", cover: "letters", tools: "Python, CNN, Deep Learning, Image Classification",
    key: "Baseline accuracy 93.3% and 94.8% (two seeds)",
    text: ["Classification of isolated handwritten Arabic letters. This is not OCR of words or sentences.",
      "Are errors concentrated in letters that share a base shape?", "Compare a baseline CNN with augmentation and inspect its errors.",
      "AHCD: 13,440 training and 3,360 test images. Shape groups: بتث، جحخ، دذ، رز، سش، صض، طظ، عغ، فق.", "Three-block CNN, 15 epochs, 10% validation split.", "Baseline and augmented settings, two seeds each."],
    results: "35–45% of errors across the four runs fall within a shape group (3% if random), recomputed from the saved predictions. Augmentation did not improve accuracy.",
    limits: "Isolated letters, two seeds, no tuning. Not a new best result: the dataset authors reported 94.9% in 2017.", who: "I requested this study. It was implemented, run and written by an AI assistant (Claude).",
    visual(box) {
      box.innerHTML = pair(img("letters", "One test sample of each letter"), img("errors", "Sample errors (letter numbers 1–28)"));
      chooser(box, [["accuracy %", "accuracy"], ["errors", "errors"], ["same-shape %", "same_shape"]], (o, m) => bars(o, Object.entries(D.arabic).map(([n, v]) => [n, v[m]]), ""));
      box.insertAdjacentHTML("beforeend", "<h4>Confusion matrix</h4>");
      chooser(box, Object.keys(D.cm).map(n => [n, n]), confusion);
    } }
];
const HEADS = ["Project Overview", "Research Question", "Objectives", "Dataset", "Methodology", "Experimental Setup"];
const block = (h, t) => `<h3>${h}</h3><p>${t}</p>`;
function openProject(p) {
  const box = $("dc");
  box.innerHTML = `<h2>${p.title}</h2>` + HEADS.map((h, i) => block(h, p.text[i])).join("") + block("Tools and Technologies", p.tools) + block("Results", p.results) + "<h3>Visualizations</h3><div id='vis'></div>" +
    block("Limitations", p.limits) + block("My Contribution", p.who) + links(p);
  p.visual($("vis")); $("dl").showModal(); $("dl").scrollTop = 0; history.replaceState(null, "", "#project-" + p.id);
}
const links = p => `<a class="btn" href="${GH}${p.slug}" target="_blank" rel="noopener">GitHub Repository</a><a class="btn" href="${LIVE}${p.slug}/" target="_blank" rel="noopener">Live Demo</a>`;
PROJECTS.forEach(p => {
  const card = document.createElement("article"); card.className = "k";
  card.innerHTML = `<img loading="lazy" src="${IMG}${p.cover}.jpg" alt="${p.name} preview"><h3>${p.name}</h3><p>${p.title}</p><p class="mono">${p.tools}</p><p><b>${p.key}</b></p><button class="btn k">View Project</button><a class="btn" href="${GH}${p.slug}" target="_blank" rel="noopener">GitHub</a>`;
  card.querySelector("button").onclick = () => openProject(p);
  $("pj").append(card);
});
$("dl").addEventListener("close", () => history.replaceState(null, "", "#projects"));
const linked = PROJECTS.find(p => location.hash === "#project-" + p.id);
if (linked) openProject(linked);
