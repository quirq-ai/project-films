// 06 · None of your files. One call, and a small computer is put together on its words: the wall, then the
// system, the memory, the disk. The card on the right is what it says of itself (lab/out.txt, section 2),
// and the same card answers when it is asked for the files of the Mac it runs on.

import { WORLD as W, WIDE, B, mountCss, plateCss, px } from "./_mount.mjs";
import { arrow, board, boardCss } from "./_parts.mjs";

const bx = px(WIDE, [W.board.x, 214]), bw = Math.round(W.board.w * WIDE.s);

export default {
  id: "06",
  css: `${plateCss("#s06")}${boardCss("#s06", bx, bw)}
${mountCss("#s06 .pw", WIDE)}
#s06 .plate-svg .K-place { color: var(--muted); }
#s06 .board .c { position: absolute; left: 22px; font: 500 22px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s06 .board .c.a { color: var(--link); font-weight: 600; }
#s06 .board .c.d { color: var(--ink2); font-weight: 400; }
#s06 .board .s { position: absolute; left: 22px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s06 .in { position: absolute; left: 1206px; top: 317px; width: 604px; height: 376px; background: var(--surface); border: 2.5px solid var(--ink); border-radius: 10px; box-shadow: 0 24px 50px -30px rgba(28,27,24,.4); }
#s06 .in .h { position: absolute; left: 26px; top: 20px; font: 600 19px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink); white-space: nowrap; }
#s06 .in .h2 { position: absolute; right: 26px; top: 22px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s06 .in .w { position: absolute; left: 26px; font: 400 23px/1 "JetBrains Mono", monospace; color: var(--muted); white-space: pre; }
#s06 .in .v { position: absolute; left: 146px; font: 500 23px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s06 .in .v i { font-style: normal; color: var(--muted); font-size: 19px; }
#s06 .in .rule { position: absolute; left: 26px; right: 26px; top: 208px; height: 2px; background: var(--line); }
#s06 .in .ps { color: var(--link); }
#s06 .in .err { color: var(--ink); font-weight: 600; }
#s06 .in u { position: absolute; left: 26px; top: 343px; width: 345px; height: 4px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const row = (i, name, id, v) => `<span class="w" style="top:${74 + i * 44}px">${name}</span><span class="v" id="${id}" style="top:${74 + i * 44}px">${v}</span>`;
    return `${ctx.fig(5, "THE CALL FROM THE SOURCE · THE ANSWERS A LOCAL RUN, NOT SPACE")}
<div class="head" id="s06-h">None of your files</div>
<div class="pw" id="s06-pw">${ctx.plate("empty")}</div>
${board("s06", [], { extra: `<div class="c" id="s06-c1" style="top:84px" data-text="POST /v1/sandboxes">POST /v1/sandboxes</div>
<div class="s" id="s06-s2" style="top:212px">SPACE ANSWERS</div><div class="c a" id="s06-c2" style="top:246px">202</div><div class="c d" id="s06-c3" style="top:288px">operation  op_…</div><div class="c d" id="s06-c4" style="top:326px">sandbox    sbx_…</div>` })}
<div class="pw"><svg class="ov" viewBox="0 0 1600 1000">${arrow("s06-ar", 312, W.box.x - 20, W.line)}</svg></div>
<div class="in" id="s06-t"><div class="h">INSIDE IT</div><div class="h2">LOCAL RUN</div>
${row(0, "system", "s06-v0", "Linux <i>6.10.14-linuxkit</i>")}${row(1, "memory", "s06-v1", "222 MB")}${row(2, "disk", "s06-v2", "its own, no file of yours")}
<div class="rule"></div>
<span class="w ps" id="s06-ps" style="top:230px">$</span><span class="v" id="s06-ls" style="left:54px;top:230px" data-text="ls /Users">ls /Users</span>
<span class="v" id="s06-e1" style="left:26px;top:272px">ls: /Users:</span><span class="v err" id="s06-e2" style="left:26px;top:312px">No such file or directory</span><u id="s06-u"></u></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    const sh = (n) => Array.from(n.querySelectorAll("path,rect,circle,line"));
    const on = (key, at, dur, spread) => {
      k.draw(sh(G(key)), at, dur, spread);
      const t = Array.from(G(key).querySelectorAll("text"));
      if (t.length) k.fade(t, at + dur * 0.7, 0.3);
    };
    // the badge belongs to a sandbox, so it joins the HUD when the first one starts
    const meter = document.getElementById("hud-meter");
    if (meter) tl.fromTo(meter, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, w("starts") - 0.1);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.rise($("#s06-h"), S + 0.05, { y: 14, dur: 0.5 });
    k.drawPlate(svg, S - 0.1, T, { mainSpread: 0.05, detSpread: 0.05 });
    k.rise($("#s06-b"), S + 0.05, { y: 16, dur: 0.5 });
    k.rise($("#s06-t"), S + 0.15, { y: 16, dur: 0.5 });
    k.fade(G("place"), S + 0.3, 0.4);
    // the agent asks
    k.typeOn($("#s06-c1"), w("agent") - 0.1, 0.6);
    k.draw([$("#s06-ar")], w("asks") + 0.05, 0.5, 0);
    // a sandbox starts
    tl.fromTo(G("place"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("sandbox") + 0.3);
    on("wall", w("sandbox") - 0.1, 0.5, 0.6);
    on("name", w("sandbox") + 0.2, 0.4, 0.1);
    k.fade([$("#s06-s2"), $("#s06-c2"), $("#s06-c3"), $("#s06-c4")], w("starts") - 0.05, 0.3);
    on("mon", w("with") - 0.1, 0.4, 0.2);
    // with its own system, memory and disk
    [["system", "sys", 0], ["memory", "mem", 1], ["disk", "dsk", 2]].forEach(([x, key, i]) => {
      on(key, w(x) - 0.12, 0.35, 0.25);
      k.fade($("#s06-v" + i), w(x) + 0.05, 0.25);
    });
    // and nothing of yours
    k.typeOn($("#s06-ls"), w("Ask") + 0.1, 0.6);
    k.fade([$("#s06-e1"), $("#s06-e2")], w("files") + 0.5, 0.15);
    k.strike($("#s06-u"), w("such") - 0.1, 0.5);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("agent"), vol: 0.22 },
      { name: "pencil", at: ctx.word("sandbox"), vol: 0.2 },
      { name: "tick", at: ctx.word("system"), vol: 0.18 },
      { name: "tick", at: ctx.word("memory"), vol: 0.18 },
      { name: "tick", at: ctx.word("disk"), vol: 0.18 },
      { name: "keys", at: ctx.word("Ask") + 0.1, vol: 0.22 },
      { name: "seal", at: ctx.word("such"), vol: 0.2 },
    ];
  },
};
