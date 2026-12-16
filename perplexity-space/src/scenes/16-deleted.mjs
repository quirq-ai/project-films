// 16 · Deleted. The same place once more. The computer goes, then the row, then the two files; each place is
// left empty. What stays is on the agent's board, and it is written large where the computer stood.

import { WIDE, B } from "./_mount.mjs";
import { S, storeCss, row, filesText } from "./_store.mjs";
import { screen, board, arrow } from "./_parts.mjs";

const b = S.box;

export default {
  id: "16",
  css: `${storeCss("#s16")}
#s16 .board .del { position: absolute; left: 22px; font: 600 22px/1 "JetBrains Mono", monospace; color: var(--link); white-space: pre; }
#s16 .later { position: absolute; left: 1236px; top: 408px; width: 554px; text-align: center; font: italic var(--serif-w) 34px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
#s16 .out { position: absolute; left: 540px; top: 300px; width: 608px; text-align: center; }
#s16 .out i { display: block; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink2); }
#s16 .out b { display: block; margin-top: 4px; font: var(--display-w) 360px/1 var(--display); color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(14, "FROM THE SOURCE · WHAT A DELETE REMOVES")}
<div class="head" id="s16-h">Deleted</div>
<div class="pw" id="s16-pw">${ctx.plate("store")}</div>
${board("s16", [["r1", "send 12", "total 12"], ["r2", "send 20", "total 32"], ["r3", "send  8", "total 40"], ["r4", "send  2", "total 42", "on"]], { top: 84, step: 46, extra: `<div class="del" id="s16-d1" style="top:288px" data-text="DELETE">DELETE</div><div class="del" id="s16-d2" style="top:322px" data-text="/v1/sandboxes/{id}">/v1/sandboxes/{id}</div>` })}
${row("s16", [["run", "running"]], ["cut"])}
<div class="pw"><svg class="ov" viewBox="0 0 1600 1000">
  <g id="s16-scr">${screen(b, "s16", { t42: 42 })}</g>
  <g id="s16-ar">${arrow("s16-arp", 312, b.x - 18, 540)}</g>
  ${filesText("s16")}
</svg></div>
<div class="later" id="s16-later">about an hour later</div>
<div class="out"><i id="s16-o1" data-layout-allow-overlap>what came out</i><b id="s16-o2" data-layout-allow-overlap>42</b></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.rise($("#s16-h"), S + 0.05, { y: 14, dur: 0.5 });
    // the agent deletes it
    const d = w("deletes") - 0.35;
    k.typeOn($("#s16-d1"), d, 0.25);
    k.typeOn($("#s16-d2"), d + 0.25, 0.4);
    k.draw([$("#s16-arp")], d + 0.45, 0.4, 0);
    const g = w("sandbox");
    tl.fromTo([G("box"), $("#s16-scr")], { opacity: 1 }, { opacity: 0, duration: 0.8, ease: "power1.in" }, g);
    tl.fromTo($("#s16-ar"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, g + 0.6);
    k.fade(G("place"), g + 0.3, 0.6);
    // the row first
    const r = w("row") - 0.1;
    k.strike($("#s16-cut"), r, 0.45);
    tl.fromTo([$("#s16-id"), $("#s16-run"), $("#s16-cut")], { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, w("first") + 0.1);
    // the files later
    k.rise($("#s16-later"), w("files") + 0.1, { y: 10, dur: 0.5 });
    const f = w("later") + 0.05;
    [["#s16-f1", "mem", "hole1", 0], ["#s16-f2", "dsk", "hole2", 0.2]].forEach(([t, file, hole, o]) => {
      tl.fromTo([$(t), G(file)], { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "power1.in" }, f + o);
      k.fade(G(hole), f + 0.3 + o, 0.5);
    });
    // and what stays
    tl.fromTo(G("place"), { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "none", immediateRender: false }, w("lasts") - 0.1);
    k.rise($("#s16-o1"), w("what") - 0.1, { y: 14, dur: 0.5 });
    k.pop($("#s16-o2"), w("forty-two") - 0.08, { from: 0.75, dur: 0.6 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("deletes") - 0.3, vol: 0.2 },
      { name: "tick", at: ctx.word("row"), vol: 0.22 },
      { name: "page", at: ctx.word("later"), vol: 0.2 },
      { name: "seal", at: ctx.word("forty-two"), vol: 0.3 },
    ];
  },
};
