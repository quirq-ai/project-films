// 10 · Forty, in memory only. Nearer to the box. The 8 comes back along the same thin line, the total is 40,
// and then the two bays say where that number is: in memory, and in no file on its disk (lab/out.txt: grep).

import { NEAR as N, WIDE, B, mountCss, plateCss, px, at } from "./_mount.mjs";
import { slip, screen, arrow, inMemory, MEM_Y, board, boardCss } from "./_parts.mjs";

const b = N.box, y = N.line, [mx] = at(b, B.MON[0] + B.MON[2], 0), [out] = at(b, B.W + 9, 0);
const [memx] = at(b, B.MEM[0] + B.MEM[2], 0), [, memy] = at(b, 0, B.MEM[1] + MEM_Y), [, dsky] = at(b, 0, B.DSK[1] + 56);
const bx = px(WIDE, [N.board.x, 214]);

export default {
  id: "10",
  css: `${plateCss("#s10")}${boardCss("#s10", bx, Math.round(N.board.w * WIDE.s))}
${mountCss("#s10 .pw", WIDE)}
#s10 .lead { stroke-width: 2.4; }
#s10 .where { position: absolute; left: 1392px; white-space: nowrap; }
#s10 .where i { display: block; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); }
#s10 .where b { display: block; margin-top: 6px; font: var(--display-w) 92px/1 var(--display); color: var(--link); }
#s10 .where b.z { color: var(--ink); }
#s10 .where code { display: block; margin-top: 10px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 0.6px; color: var(--muted); }
#s10 .from { position: absolute; left: 1400px; top: 332px; font: italic var(--serif-w) 30px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const p = `class="dr lead" pathLength="100"`;
    return `${ctx.fig(9, "LOCAL RUN · A SMALL VIRTUAL COMPUTER ON A MAC, NOT SPACE")}
<div class="head" id="s10-h">Forty, in memory only</div>
<div class="pw" id="s10-pw">${ctx.plate("near")}</div>
${board("s10", [["r1", "send 12", "total 12"], ["r2", "send 20", "total 32"], ["r3", "send  8", "total 40", "on"]])}
<div class="pw"><svg class="ov" viewBox="0 0 1600 1000">
  ${screen(b, "s10", { t32: 32, t40: 40 })}
  <g id="s10-ar">${arrow("s10-back", 1588, mx + 8, y)}</g>
  ${slip("s10-s", 8, 1500, y, { w: 62 })}
  ${inMemory(b, "s10-cell", 40)}
  <path ${p} id="s10-l1" d="M${memx - 54} ${memy}H1188"/>
  <path ${p} id="s10-l2" d="M${memx - 92} ${dsky}H1150V528H1188"/>
</svg></div>
<div class="from" id="s10-f">from the website, by way<br/>of the gateway</div>
<div class="where" id="s10-w1" style="top:332px"><i>in its memory</i><b id="s10-m">40</b></div>
<div class="where" id="s10-w2" style="top:592px"><i>files on its disk that hold it</i><b class="z" id="s10-z">0</b><code id="s10-g">grep -rl 40 /root | wc -l</code></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.rise($("#s10-h"), S + 0.05, { y: 14, dur: 0.5 });
    tl.fromTo($("#s10-pw"), { opacity: 0.35 }, { opacity: 1, duration: 0.4, ease: "none" }, S);
    k.fade(G("legs"), S, 0.2, 0.3, 1);
    // eight comes back along the line it was asked for
    k.draw([$("#s10-back")], S + 0.1, 0.7, 0);
    k.pop($("#s10-s"), S + 0.1, { from: 0.6, dur: 0.4 });
    k.fade($("#s10-f"), S + 0.2, 0.3);
    tl.fromTo($("#s10-s"), { x: 0 }, { x: -600, duration: 1.15, ease: "power2.inOut", immediateRender: false }, w("comes") - 0.1);
    tl.fromTo($("#s10-s"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, w("comes") + 0.95);
    const f = w("forty");
    tl.fromTo($("#s10-t32"), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none" }, f - 0.1);
    k.fade($("#s10-t40"), f - 0.1, 0.12);
    k.fade($("#s10-r3"), f + 0.05, 0.2);
    k.counter(f - 0.1, "TOTAL", 40, 0.4);
    tl.fromTo([$("#s10-ar"), $("#s10-f")], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, f + 0.35);
    // where is it kept?
    k.draw([$("#s10-cell rect")], w("kept") - 0.1, 0.5, 0);
    k.fade($("#s10-cell"), w("kept") - 0.1, 0.2);
    k.draw([$("#s10-l1")], w("sandbox's") - 0.2, 0.5, 0);
    k.rise($("#s10-w1"), w("sandbox's") - 0.05, { y: 12, dur: 0.5 });
    k.draw([$("#s10-l2")], w("memory") - 0.2, 0.6, 0);
    k.rise($("#s10-w2"), w("memory") - 0.05, { y: 12, dur: 0.5 });
    k.pop($("#s10-z"), w("not") - 0.02, { from: 0.6, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("comes"), vol: 0.16 },
      { name: "seal", at: ctx.word("forty"), vol: 0.24 },
      { name: "tick", at: ctx.word("memory") - 0.6, vol: 0.18 },
      { name: "tick", at: ctx.word("disk"), vol: 0.18 },
    ];
  },
};
