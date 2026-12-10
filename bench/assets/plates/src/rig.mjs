// rig: HOW ONE RUN IS SERVED. Frame 04. The vLLM server holds one model at a time on the
// one card; a benchmark client (`vllm bench serve`) sends the requests and times each one
// as the tokens stream back; every step is summed up in the run's files (README:64-69,
// columns from runs/inkling-2-mini__20261209-212414/users.csv:1).
//
// Scene-owned groups: X-card (the card under the server, drawn on "card"), X-client (the
// client and its stopwatch, on "client"), X-flow (the request and token arrows, on
// "request"). The accent is the stopwatch's hand and ring.
//
//   node assets/plates/src/rig.mjs

import { W, H, line, circle, rect, path_, P, arrow, arrowHead, centreLine, hatch, ticks, mono, note, display, file, register } from "./lib.mjs";
import { writePlateX } from "./more.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const card = [], client = [], flow = [];

for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(centreLine(60, 420, 1100, 420));
con.push(line(60, 610, 1100, 610));
con.push(ticks(60, 610, 1100, 610, 52, 5, 4, -1));

// ---------------------------------------------------------------- the server (vLLM)
const SV = { x: 600, y: 160, w: 420, h: 400 };
main.push(rect(SV.x, SV.y, SV.w, SV.h, 14));
main.push(rect(SV.x + 26, SV.y + 150, SV.w - 52, 70, 6)); // one model's weights
det.push(hatch(SV.x + 236, SV.y + 156, SV.w - 268, 58, 8, -45));
main.push(line(SV.x + 226, SV.y + 150, SV.x + 226, SV.y + 220));
main.push(rect(SV.x + 26, SV.y + 250, SV.w - 52, 120, 6)); // the KV cache
for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) det.push(rect(SV.x + 40 + c * 38, SV.y + 282 + r * 26, 30, 18, 2));
for (let r = 0; r < 3; r++) for (let c = 0; c < [7, 5, 3][r]; c++) det.push(hatch(SV.x + 42 + c * 38, SV.y + 284 + r * 26, 26, 14, 5, 45));
lbl.push(display(SV.x + 28, SV.y + 82, "vLLM", { size: 74 }));
lbl.push(mono(SV.x + 30, SV.y + 120, "vllm/vllm-openai · ONE MODEL AT A TIME", { size: 14, ls: 1.5 }));
lbl.push(mono(SV.x + 44, SV.y + 180, "THE MODEL'S", { size: 15, ls: 3 }));
lbl.push(mono(SV.x + 44, SV.y + 204, "WEIGHTS", { size: 15, ls: 3 }));
lbl.push(mono(SV.x + 40, SV.y + 272, "KV CACHE", { size: 15, ls: 3 }));
lbl.push(mono(SV.x + SV.w - 40, SV.y + 272, "peak_kv_cache_pct", { anchor: "end", size: 13, ls: 0.5 }));
lbl.push(mono(SV.x + SV.w / 2, SV.y + SV.h - 16, "UP TO 2,048 REQUESTS AT ONCE", { anchor: "middle", size: 14, ls: 2 }));

// ---------------------------------------------------------------- the one card, under it
const C = { x: SV.x - 10, y: 640, w: SV.w + 20, h: 96 };
card.push(path_(`M${P(SV.x + 110, SV.y + SV.h)}L${P(SV.x + 110, C.y)}M${P(SV.x + SV.w - 110, SV.y + SV.h)}L${P(SV.x + SV.w - 110, C.y)}`));
card.push(rect(C.x, C.y, C.w, C.h, 8));
card.push(rect(C.x + C.w / 2 - 36, C.y + 16, 72, 64, 3));
card.push(hatch(C.x + C.w / 2 - 30, C.y + 22, 60, 52, 7, -45));
for (let i = 0; i < 3; i++) card.push(rect(C.x + 40 + i * 44, C.y + 30, 34, 36, 2), rect(C.x + C.w - 74 - i * 44, C.y + 30, 34, 36, 2));
card.push(path_(`M${P(C.x + 70, C.y + C.h)}L${P(C.x + 70, C.y + C.h + 18)}L${P(C.x + C.w - 70, C.y + C.h + 18)}L${P(C.x + C.w - 70, C.y + C.h)}`));
card.push(mono(C.x + C.w / 2, C.y + C.h + 52, "1× RTX PRO 6000 BLACKWELL · 96 GB", { anchor: "middle", size: 17, ls: 3 }));

// ---------------------------------------------------------------- the benchmark client
const CL = { x: 60, y: 160, w: 400, h: 400 };
client.push(rect(CL.x, CL.y, CL.w, CL.h, 14));
client.push(mono(CL.x + 24, CL.y + 44, "BENCHMARK CLIENT", { size: 16, ls: 3 }));
client.push(mono(CL.x + 24, CL.y + 86, "$ vllm bench serve", { size: 22, ls: 0.5, weight: 600 }));
const SW = { cx: CL.x + CL.w / 2, cy: CL.y + 236, r: 92 };
client.push(circle(SW.cx, SW.cy, SW.r));
client.push(rect(SW.cx - 14, SW.cy - SW.r - 22, 28, 16, 3));
client.push(path_(`M${P(SW.cx, SW.cy - SW.r - 6)}L${P(SW.cx, SW.cy - SW.r)}`));
let tk = "";
for (let i = 0; i < 60; i++) {
  const a = (i / 60) * Math.PI * 2, r0 = i % 5 === 0 ? SW.r - 16 : SW.r - 9;
  tk += `M${P(SW.cx + Math.sin(a) * r0, SW.cy - Math.cos(a) * r0)}L${P(SW.cx + Math.sin(a) * (SW.r - 3), SW.cy - Math.cos(a) * (SW.r - 3))}`;
}
client.push(path_(tk));
client.push(mono(SW.cx, SW.cy + SW.r + 40, "TIMES EVERY REQUEST", { anchor: "middle", size: 15, ls: 3 }));
// accent: the hand, and the arc it has swept (time to first token)
acc.push(circle(SW.cx, SW.cy, 6));
acc.push(path_(`M${P(SW.cx, SW.cy)}L${P(SW.cx + Math.sin(1.95) * (SW.r - 22), SW.cy - Math.cos(1.95) * (SW.r - 22))}`));
acc.push(path_(`M${P(SW.cx, SW.cy - SW.r + 26)}A${SW.r - 26} ${SW.r - 26} 0 0 1 ${P(SW.cx + Math.sin(1.95) * (SW.r - 26), SW.cy - Math.cos(1.95) * (SW.r - 26))}`));

// ---------------------------------------------------------------- requests out, tokens back
for (let i = 0; i < 4; i++) flow.push(arrow(CL.x + CL.w + 14, 254 + i * 30, SV.x - 14, 254 + i * 30, 9));
for (let i = 0; i < 4; i++) {
  const y = 404 + i * 30;
  let d = "";
  for (let x = SV.x - 14; x > CL.x + CL.w + 30; x -= 22) d += `M${P(x, y)}L${P(Math.max(CL.x + CL.w + 30, x - 12), y)}`;
  flow.push(path_(d + arrowHead(CL.x + CL.w + 14, y, Math.PI, 9)));
}
flow.push(mono((CL.x + CL.w + SV.x) / 2, 238, "REQUESTS", { anchor: "middle", size: 14, ls: 3 }));
flow.push(mono((CL.x + CL.w + SV.x) / 2, 530, "TOKENS BACK", { anchor: "middle", size: 14, ls: 3 }));

// ---------------------------------------------------------------- the run's files
const FX = 1190;
lbl.push(mono(FX, 190, "EACH RUN KEEPS", { size: 16, ls: 3 }));
const FILES = ["meta.json", "users.csv", "context.csv", "longdocs.csv", "timeline.csv"];
FILES.forEach((f, i) => {
  const y = 222 + i * 66;
  main.push(file(FX, y, 40, 50));
  det.push(path_(`M${P(FX + 8, y + 22)}L${P(FX + 30, y + 22)}M${P(FX + 8, y + 31)}L${P(FX + 30, y + 31)}M${P(FX + 8, y + 40)}L${P(FX + 22, y + 40)}`));
  lbl.push(mono(FX + 60, y + 33, f, { size: 21, ls: 0.5 }));
});
lbl.push(mono(FX, 600, "users.csv, AMONG ITS COLUMNS", { size: 14, ls: 2 }));
["ttft_s_p50", "per_user_tok_s_p50", "total_output_tok_s", "peak_kv_cache_pct", "peak_gpu_power_w"].forEach((c, i) => {
  lbl.push(mono(FX + 20, 636 + i * 30, c, { size: 17, ls: 0.5 }));
});
det.push(path_(`M${P(FX, 616)}L${P(FX, 760)}`));
// the measurements flow right into the files
main.push(arrow(SV.x + SV.w + 14, 360, FX - 20, 360, 10));
lbl.push(note((SV.x + SV.w + FX) / 2 - 6, 340, "every step,", { anchor: "middle", size: 22 }));
lbl.push(note((SV.x + SV.w + FX) / 2 - 6, 394, "summed up", { anchor: "middle", size: 22 }));

writePlateX("rig", "How one run is served", { con, main, det, acc, lbl }, [
  { name: "card", w: 2.2, items: card },
  { name: "client", w: 2.4, items: client },
  { name: "flow", w: 1.6, items: flow },
]);
