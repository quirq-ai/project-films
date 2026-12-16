// 09 · A text file says what to make. The crane goes up with your worker in the cab; the template
// in its hands opens as a card, quoted from Coder's own example. Terraform lowers the container
// onto the plot, the disk goes under the ground, and the result runs down to the row, where a
// time to stop appears in an empty cell.

import { JIB, HOOK, LIFT, TBL, CAB } from "../../assets/plates/src/crane-geo.mjs";
import { codeCss, codeCard } from "./_code.mjs";

// examples/templates/docker/main.tf, lines 147 to 211 at v2.40.2, cut where it says "..."
const TF = [
  'resource "docker_volume" "home_volume" {',
  '  name = "coder-${data.coder_workspace.me.id}-home"',
  "  ...",
  "}",
  "",
  'resource "docker_container" "workspace" {',
  "  count = data.coder_workspace.me.start_count",
  '  image = "codercom/example-base:ubuntu"',
  "  ...",
  '    container_path = "/home/coder"',
  "  ...",
  "}",
];

export default {
  id: "09",
  css: `
${codeCss("#s09", { font: 20, lh: 28, padY: 12, padX: 24 })}
#s09 .pw { position: absolute; left: 160px; top: 108px; width: 1600px; height: 1000px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: currentColor; }
#s09 .plate-svg :is(.K-groundd, .K-mastd, .K-jibd, .K-crewd, .K-boxd, .K-diskd, .K-pegs) { color: var(--ink2); }
#s09 .plate-svg :is(.K-plot, .K-zoom) { color: var(--con); }
#s09 .plate-svg .K-cols { color: var(--muted); }
#s09 .plate-svg :is(.K-cabfill, .K-winfill, .K-sheet, .K-signt, .K-prompt, .K-stop, .K-back, .K-row) { color: var(--link); }
#s09 .plate-svg .K-row text { fill: var(--ink); }
#s09 .tint { opacity: 0.16; }
#s09 .lbl { position: absolute; font: 500 17px/1.55 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s09 .lbl b { font-weight: 600; color: var(--ink); letter-spacing: 0; font-size: 23px; }
#s09 .r { text-align: right; }
#s09 .pill { position: absolute; left: 0; top: 0; height: 34px; padding: 0 15px; margin: -17px 0 0 -62px; border-radius: 17px; background: var(--link); color: var(--surface); font: 500 18px/34px "JetBrains Mono", monospace; white-space: nowrap; }
`,
  html(ctx) {
    const geo = { hook: HOOK, jib: JIB.y, lift: LIFT, cab: CAB, row: TBL.y + TBL.head + TBL.cols + TBL.row / 2, right: TBL.x + TBL.w };
    return `${ctx.fig(5, "CODER'S OWN EXAMPLE TEMPLATE · V2.40.2")}
<div class="pw" id="s09-pw" data-geo='${JSON.stringify(geo)}'>${ctx.plate("crane")}</div>
${codeCard(ctx, "s09-q", { label: "templates/docker/main.tf · v2.40.2", lines: TF, style: "left:118px;top:212px;width:672px;height:416px" })}
<div class="lbl" id="s09-l1" style="left:1292px;top:374px"><b>my-ws</b></div>
<div class="lbl r" id="s09-l2" style="right:548px;top:716px">YOUR FILES<br><b>/home/coder</b></div>
<div class="lbl" id="s09-l3" style="left:1582px;top:716px;font-size:16px;letter-spacing:1.4px">OTHER TEMPLATES<br>MAKE A VIRTUAL<br>MACHINE OR A POD.</div>
<div class="lbl" id="s09-l4" style="left:120px;top:832px;font-size:16px;letter-spacing:1.6px">EXAMPLE: THIS TEMPLATE STOPS AFTER 8 H. THE DEFAULT IS 24 H.</div>
<div class="lbl" id="s09-l5" style="left:1124px;top:262px;font-size:16px;letter-spacing:1.4px">A PROGRAM OF ITS OWN</div>
<div class="pill" id="s09-pill">succeeded</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const g = (key) => svg.querySelector(".K-" + key);
    const shapes = (key) => Array.from(g(key).querySelectorAll("path,rect,circle,line,ellipse"));
    const on = (key, at, dur = 0.6, spread = 0.4) => {
      const els = shapes(key);
      tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at);
      k.draw(els, at, dur, spread);
      const tx = Array.from(g(key).querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at + dur * 0.5);
    };
    const G = JSON.parse($("#s09-pw").dataset.geo);
    const band = (i, t) => tl.fromTo($("#s09-q-b" + i), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out" }, t);
    const dim = (i, t) => tl.fromTo($("#s09-q-b" + i), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, t);
    const again = (i, t) => tl.fromTo($("#s09-q-b" + i), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", immediateRender: false }, t);

    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the crane goes up
    on("ground", S, 0.8, 0); on("groundd", S + 0.3, 0.6, 0);
    on("plot", S + 0.5, 0.7, 0.3); on("pegs", S + 0.5, 0.5, 0.3);
    on("mast", S + 0.3, 0.8, 0.3); on("mastd", S + 0.6, 0.7, 0.2);
    on("jib", w("building") - 0.1, 0.8, 0.5); on("jibd", w("building") + 0.4, 0.7, 0.3);
    on("trol", w("starts"), 0.4, 0.2); on("sign", w("starts") + 0.1, 0.5, 0.2);
    on("tbl", S + 0.7, 0.6, 0.2); k.fade(g("cols"), S + 1.2, 0.4); on("row", S + 1.2, 0.5, 0.1);
    on("cab", w("starts") + 0.3, 0.6, 0.3); on("crew", w("Your") - 0.1, 0.5, 0.3); on("crewd", w("worker"), 0.4, 0.2);
    tl.fromTo(g("cabfill"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("worker"));
    tl.fromTo(g("rope"), { opacity: 0, scaleY: 0.1, transformOrigin: "50% 0%" }, { opacity: 1, duration: 0.2, ease: "none" }, w("starts") + 0.3);
    // it opens the template: the small sheet, and the card it is enlarged to
    on("sheet", w("opens") - 0.15, 0.35, 0.1);
    on("zoom", w("opens") + 0.05, 0.4, 0.05);
    tl.fromTo($("#s09-q"), { clipPath: "inset(0% 0% 100% 0% round 14px)" }, { clipPath: "inset(0% 0% 0% 0% round 14px)", duration: 0.75, ease: "power3.inOut" }, w("opens") + 0.1);
    band(5, w("says")); band(0, w("make") - 0.1);
    dim(5, w("Terraform") - 0.2); dim(0, w("Terraform") - 0.1);
    // Terraform: its name on the board, then the load
    k.fade(g("signt"), w("Terraform") - 0.1, 0.3);
    k.rise($("#s09-l5"), w("Terraform") + 0.25, { y: -8, dur: 0.4 });
    const load = ["box", "boxd", "win", "eye", "winfill", "prompt", "hook"].map(g);
    const L = G.lift, rope0 = (G.hook[1] - 26 - L - G.jib - 9) / (G.hook[1] - 26 - G.jib - 9);
    const mk = w("makes") - 0.35, down = w("container") - 0.62;
    tl.fromTo(g("rope"), { scaleY: rope0, transformOrigin: "50% 0%" }, { scaleY: rope0, duration: 0.01, ease: "none", immediateRender: false }, w("starts") + 0.31);
    on("hook", w("starts") + 0.35, 0.3, 0.1);
    on("eye", mk, 0.25, 0); on("box", mk + 0.05, 0.5, 0.15); on("boxd", mk + 0.3, 0.4, 0.15); on("win", mk + 0.4, 0.3, 0.1);
    tl.fromTo(load, { y: -L }, { y: 0, duration: 0.72, ease: "power2.inOut" }, down);
    tl.fromTo(g("rope"), { scaleY: rope0 }, { scaleY: 1, duration: 0.72, ease: "power2.inOut", immediateRender: false }, down);
    again(5, w("container") - 0.1);
    tl.fromTo([g("plot"), g("pegs")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("container"));
    // the hook lets go
    const up = w("which") + 0.1;
    tl.fromTo(g("hook"), { y: 0 }, { y: -L, duration: 0.7, ease: "power2.inOut", immediateRender: false }, up);
    tl.fromTo(g("rope"), { scaleY: 1 }, { scaleY: rope0, duration: 0.7, ease: "power2.inOut", immediateRender: false }, up);
    // a computer: it has a prompt
    tl.fromTo(g("winfill"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("new"));
    tl.fromTo(g("prompt"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, w("computer") - 0.05);
    k.rise($("#s09-l1"), w("computer") - 0.05, { y: 8, dur: 0.4 });
    k.rise($("#s09-l3"), w("computer") + 0.5, { y: 8, dur: 0.5 });
    tl.fromTo($("#s09-q-b5"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, w("disk") - 0.22);
    // the disk
    on("cable", w("disk") - 0.3, 0.3, 0.05); on("disk", w("disk") - 0.15, 0.5, 0.15); on("diskd", w("disk") + 0.15, 0.4, 0.2);
    again(0, w("disk") - 0.05); band(9, w("files") - 0.1);
    k.rise($("#s09-l2"), w("files") - 0.1, { y: 8, dur: 0.4 });
    // the result goes back
    const r0 = w("result"), r1 = w("database") + 0.1, pill = $("#s09-pill");
    const [cx, cy] = G.cab, len = [G.row - cy, cx - G.right - 70], sum = len[0] + len[1], D = r1 - r0;
    k.draw(shapes("back"), r0, D, 0, "none");
    tl.fromTo(g("back"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, r0);
    tl.fromTo(pill, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, r0 - 0.1);
    tl.fromTo(pill, { x: cx, y: cy + 10 }, { x: cx, y: G.row, duration: (D * len[0]) / sum, ease: "none" }, r0);
    tl.fromTo(pill, { x: cx }, { x: G.right + 70, duration: (D * len[1]) / sum, ease: "none", immediateRender: false }, r0 + (D * len[0]) / sum);
    tl.fromTo(pill, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, r1 + 0.25);
    tl.fromTo(g("row"), { opacity: 1 }, { opacity: 0.4, duration: 0.16, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, r1);
    // with a time to stop
    tl.fromTo(g("stop"), { opacity: 0, x: 34 }, { opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }, w("time") - 0.05);
    tl.fromTo(g("stop"), { scale: 1, transformOrigin: "100% 60%" }, { scale: 1.16, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("stop"));
    k.rise($("#s09-l4"), w("database") - 0.3, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.3, vol: 0.16 },
      { name: "page", at: ctx.word("opens") + 0.1, vol: 0.2 },
      { name: "seal", at: ctx.word("container") + 0.08, vol: 0.32 },
      { name: "tick", at: ctx.word("computer"), vol: 0.16 },
      { name: "seal", at: ctx.word("disk") + 0.2, vol: 0.18 },
      { name: "tick", at: ctx.word("database") + 0.1, vol: 0.18 },
      { name: "seal", at: ctx.word("time"), vol: 0.24 },
    ];
  },
};
