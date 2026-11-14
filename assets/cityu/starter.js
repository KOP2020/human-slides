// Starting point for a deck on the CityU template (the one IS8002 groups use).
// Optional: copy what helps, drop what does not. A deck built only from these
// helpers will look like every other deck built from them, so let the content
// decide the layout of each slide.
//
// Usage:  node starter.js out.pptx      (needs `pptxgenjs`; logo.png and cover_band.jpg sit next to this file)
const pptxgen = require("pptxgenjs");
const path = require("path");
const OUT = process.argv[2] || "deck.pptx";

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5 in

// Template colors: one main color, one accent, grays. Take them from the template, not from taste.
const M = "BA1B4D", OR = "E06E33", NAVY = "12345B";
const BORDER = "D9A0B2", TINT = "FBEBEF";
const G1 = "F3F3F3", G2 = "E4E4E4", G4 = "7F7F7F", INK = "333333";
const FONT = "Arial", W = 13.333;
const LSM = 1.18, PAD = 0.24; // line spacing and inner padding: looser than the defaults

// ---- frame: red navigation bar, current section in orange, white logo at the left
const TABS = ["Section one", "Section two", "Section three", "Section four"];
const NAVX = [3.0, 5.55, 8.1, 10.65], NAVW = 2.35;
TABS.forEach((_, si) => {
  const objects = [
    { rect: { x: 0, y: 0, w: W, h: 0.73, fill: { color: M }, line: { color: M } } },
    { rect: { x: NAVX[si], y: 0, w: NAVW, h: 0.73, fill: { color: OR }, line: { color: OR } } },
    { image: { x: 0.45, y: 0.1, w: 0.95, h: 0.53, path: path.join(__dirname, "logo.png") } },
  ];
  TABS.forEach((t, j) => objects.push({ text: { text: t, options: { x: NAVX[j], y: 0.06, w: NAVW, h: 0.62, fontFace: FONT, fontSize: 13, color: "FFFFFF", bold: j === si, align: "center", valign: "middle", margin: 0 } } }));
  pres.defineSlideMaster({ title: "SEC" + si, background: { color: "FFFFFF" }, objects,
    slideNumber: { x: 12.35, y: 7.08, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 10, color: G4, align: "right" } });
});

// ---- cover and closing slide share one base: photo band on top, plain text below
function coverBase(s) {
  s.background = { color: "FFFFFF" };
  s.addImage({ path: path.join(__dirname, "cover_band.jpg"), x: 0, y: 0, w: W, h: 5.25 });
  s.addImage({ path: path.join(__dirname, "logo.png"), x: 1.02, y: 0.55, w: 2.37, h: 1.33 });
}

// ---- slide title: section number + topic label; the takeaway goes in the line below
function header(s, num, title, lead) {
  s.addText([{ text: num + "  ", options: { color: M } }, { text: title, options: { color: NAVY } }], { x: 0.5, y: 0.92, w: 12.3, h: 0.55, fontFace: FONT, fontSize: 24, bold: true, margin: 0, valign: "middle", isTextBox: true });
  if (lead) s.addText(lead, { x: 0.5, y: 1.47, w: 12.3, h: 0.42, fontFace: FONT, fontSize: 15, color: INK, margin: 0, valign: "middle", isTextBox: true });
}

// ---- rough height (inches) of wrapped text, so a box can follow its text.
// Arial averages about half an em per character. Check the render; this is an estimate.
function estH(paras, w, size, spaceAfter = 6) {
  const cpl = Math.max(8, Math.floor((w * 72) / (size * 0.5)));
  return paras.reduce((h, p) => h + (Math.max(1, Math.ceil(p.length / cpl)) * size * 1.2 * LSM + spaceAfter) / 72, 0);
}

// ---- content box: solid header bar with a left-aligned label, white body, thin solid outline.
// With o.fit the box shrinks to its text, so empty space stays outside the box.
function box(s, x, y, w, h, head, body, o = {}) {
  const hh = o.headH || 0.46, size = o.bodySize || 14;
  const paras = typeof body === "string" ? [body] : body.map(r => r.text);
  if (o.fit) h = Math.min(h, hh + estH(paras, w - 2 * PAD - 0.25, size) + 2 * PAD - 0.05);
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: "FFFFFF" }, line: { color: BORDER, width: 1 } });
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: hh, fill: { color: o.headColor || M }, line: { color: o.headColor || M, width: 1 } });
  s.addText(head, { x: x + PAD, y, w: w - 2 * PAD, h: hh, fontFace: FONT, fontSize: 15, bold: true, color: "FFFFFF", valign: "middle", margin: 0, isTextBox: true });
  s.addText(body, { x: x + PAD, y: y + hh + PAD - 0.06, w: w - 2 * PAD, h: h - hh - 2 * PAD + 0.1, fontFace: FONT, fontSize: size, color: INK, valign: "top", margin: 0, isTextBox: true, paraSpaceAfter: 6, lineSpacingMultiple: LSM });
  return h;
}

// ---- label row: colored label block on the left, text on the right (definition, key question, takeaway)
function labelRow(s, y, h, label, text) {
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 12.33, h, fill: { color: "FFFFFF" }, line: { color: BORDER, width: 1 } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 1.75, h, fill: { color: M }, line: { color: M, width: 1 } });
  s.addText(label, { x: 0.6, y, w: 1.55, h, fontFace: FONT, fontSize: 14, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0, isTextBox: true });
  s.addText(text, { x: 2.5, y, w: 10.1, h, fontFace: FONT, fontSize: 15, color: INK, valign: "middle", margin: 0, isTextBox: true, lineSpacingMultiple: LSM });
}

// ---- columns of evidence: header bar (a question or label), a tinted strip (sub-label),
// then source + finding pairs. One body size for the slide: the largest that fits the fullest column.
function columns(s, stages, arrows = true) {
  const n = stages.length, gap = 0.42, bw = (12.3 - gap * (n - 1)) / n, y = 2.0;
  const hh = stages.some(st => st.q.length > 31) ? 0.76 : 0.5, sh = 0.38, maxBody = 6.98 - y - hh - sh;
  const need = (st, size) => st.p.reduce((a, p) => a + estH([p[0]], bw - 2 * PAD, 13, 2) + estH([p[1]], bw - 2 * PAD, size, 12), 0) + 2 * PAD - 0.1;
  let size = 18;
  while (size > 14 && Math.max(...stages.map(st => need(st, size))) > maxBody) size -= 1;
  const bh = Math.min(maxBody, Math.max(...stages.map(st => need(st, size))));
  stages.forEach((st, i) => {
    const x = 0.5 + i * (bw + gap);
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: bw, h: hh + sh + bh, fill: { color: "FFFFFF" }, line: { color: BORDER, width: 1 } });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: bw, h: hh, fill: { color: M }, line: { color: M, width: 1 } });
    s.addText(st.q, { x: x + PAD, y, w: bw - 2 * PAD, h: hh, fontFace: FONT, fontSize: 15, bold: true, color: "FFFFFF", valign: "middle", margin: 0, isTextBox: true });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.01, y: y + hh, w: bw - 0.02, h: sh, fill: { color: TINT }, line: { color: TINT, width: 0 } });
    s.addText(st.c, { x: x + PAD, y: y + hh, w: bw - 2 * PAD, h: sh, fontFace: FONT, fontSize: 12, color: M, valign: "middle", margin: 0, isTextBox: true });
    if (arrows && i < n - 1) s.addShape(pres.shapes.CHEVRON, { x: x + bw + 0.1, y: y + (hh - 0.44) / 2, w: 0.22, h: 0.44, fill: { color: M }, line: { color: M } });
    const runs = [];
    st.p.forEach((p, k) => {
      runs.push({ text: p[0], options: { bold: true, color: M, fontSize: 13, breakLine: true, paraSpaceAfter: 2 } });
      runs.push({ text: p[1], options: { color: INK, fontSize: size, breakLine: k < st.p.length - 1, paraSpaceAfter: 12 } });
    });
    s.addText(runs, { x: x + PAD, y: y + hh + sh + PAD - 0.08, w: bw - 2 * PAD, h: bh - 2 * PAD + 0.16, fontFace: FONT, valign: "top", margin: 0, isTextBox: true, lineSpacingMultiple: LSM });
  });
}

// ---- table and chart text: one look for the whole deck
const tableHead = t => ({ text: t, options: { bold: true, color: "FFFFFF", fill: { color: M } } });
const TABLE = { fontFace: FONT, fontSize: 13, color: INK, rowH: 0.45, fill: { color: G1 }, border: { type: "solid", color: "FFFFFF", pt: 1 }, margin: [2, 6, 2, 6], valign: "middle" };
const CHART = { catAxisLabelColor: INK, valAxisLabelColor: G4, catAxisLabelFontFace: FONT, valAxisLabelFontFace: FONT, catAxisLabelFontSize: 11, valAxisLabelFontSize: 10, dataLabelFontFace: FONT, dataLabelFontSize: 10, dataLabelColor: INK, legendFontFace: FONT, legendFontSize: 11, legendColor: INK, valGridLine: { color: "E6E6E6", size: 0.5 }, catGridLine: { style: "none" } };

// ================= sample slides: replace with the real content =================
let s = pres.addSlide();
coverBase(s);
s.addText("Title of the Talk\nSecond Line of the Title", { x: 0.95, y: 2.3, w: 8.35, h: 1.5, fontFace: FONT, fontSize: 30, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0, isTextBox: true });
s.addText("Subtitle", { x: 0.95, y: 3.95, w: 8.35, h: 0.6, fontFace: FONT, fontSize: 18, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0, isTextBox: true });
s.addText([{ text: "Course or occasion; scope of the talk", options: { breakLine: true } }, { text: "Group; Presenters; date" }], { x: 1.02, y: 5.62, w: 11.5, h: 1.0, fontFace: FONT, fontSize: 16, color: "262626", margin: 0, isTextBox: true });

s = pres.addSlide({ masterName: "SEC0" });
header(s, "1.1", "Topic of this slide", "One sentence that says what the slide shows.");
const B = (t, last) => ({ text: t, options: { bullet: { indent: 16 }, breakLine: !last } });
box(s, 0.5, 2.1, 6.0, 3.6, "First group", [{ text: "What this group is", options: { bold: true, breakLine: true } }, B("Point one"), B("Point two"), B("Point three", true)], { bodySize: 15, fit: true });
box(s, 6.8, 2.1, 6.0, 3.6, "Second group", [B("Point one"), B("Point two", true)], { bodySize: 15, fit: true });
labelRow(s, 5.95, 0.9, "Definition", "A sentence that the whole slide depends on, with its source (Author Year).");

s = pres.addSlide({ masterName: "SEC1" });
header(s, "2.1", "Evidence in three steps", "The claim the three columns add up to.");
columns(s, [
  { q: "First question?", c: "Concept (n papers)", p: [["Author 2021, Journal", "What the study found, with its number."], ["Author 2023, Journal", "A second finding."]] },
  { q: "Second question?", c: "Concept (n papers)", p: [["Author 2022, Journal", "What the study found."]] },
  { q: "Third question?", c: "Concept (n papers)", p: [["Author 2024, Journal", "What the study found."], ["Author 2025, Journal", "A contrasting finding."]] },
]);

s = pres.addSlide({ masterName: "SEC2" });
header(s, "3.1", "A chart with its numbers", "What the chart shows.");
s.addChart(pres.charts.BAR, [{ name: "Series A", labels: ["2022", "2023", "2024", "2025"], values: [4, 9, 15, 22] }, { name: "Series B", labels: ["2022", "2023", "2024", "2025"], values: [12, 13, 14, 12] }],
  Object.assign({ x: 0.4, y: 2.0, w: 8.6, h: 4.85, barDir: "col", barGrouping: "clustered", chartColors: [M, OR], showLegend: true, legendPos: "t" }, CHART));
s.addTable([[tableHead("Year"), tableHead("A"), tableHead("B")], ["2024", "15", "14"], ["2025", "22", "12"]], Object.assign({ x: 9.4, y: 2.1, w: 3.4, colW: [1.4, 1.0, 1.0] }, TABLE));

s = pres.addSlide();
coverBase(s);
s.addText("THANK\nYOU", { x: 1.02, y: 2.1, w: 5, h: 2.3, fontFace: FONT, fontSize: 44, bold: true, color: "FFFFFF", margin: 0, valign: "middle", isTextBox: true, lineSpacingMultiple: 1.3 });
s.addText("Q&A", { x: 1.02, y: 4.35, w: 5, h: 0.6, fontFace: FONT, fontSize: 24, bold: true, color: "FFFFFF", margin: 0, isTextBox: true });

pres.writeFile({ fileName: OUT }).then(f => console.log("wrote", f));
