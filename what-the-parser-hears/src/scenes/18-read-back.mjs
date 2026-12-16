// 18 · Have it read back. An account that ends in eight passes every check. A control tower does not
// trust that a number was heard either: the pilot says it again. So the parser's note goes back to the file.

import { stage, stageCss, staged, pencil, DAY, where, ringPath, col, row } from "./_stage.mjs";
import { term, termCss } from "./_desk.mjs";

export default {
  id: "18",
  css: `${stageCss("#s18")}${termCss("#s18")}
#s18 .plate-tower .F { fill: var(--surface); }
#s18 .talk { position: absolute; box-sizing: border-box; height: 92px; background: var(--surface); border: 2.6px solid var(--ink); border-radius: 18px; }
#s18 .talk svg { position: absolute; overflow: visible; fill: var(--surface); stroke: var(--ink); stroke-width: 2.6; stroke-linejoin: round; stroke-linecap: round; }
#s18 .talk b { position: absolute; left: 30px; top: 12px; font: 600 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s18 .talk span { position: absolute; left: 30px; top: 30px; font: var(--display-w) 54px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .talk em { font-style: normal; color: var(--link); }
#s18 .ok { position: absolute; left: 1204px; top: 724px; font: italic var(--serif-w) 46px/1 var(--serif); color: var(--ink); }
#s18 .back { position: absolute; left: ${col(13) - 14}px; top: ${row(3) - 1}px; width: ${17 * 18 + 28}px; height: 46px; box-sizing: border-box; border: 2.4px solid var(--link); border-radius: 5px; background: var(--surface); box-shadow: 0 14px 26px -14px rgba(28,27,24,.6); font: 500 30px/41px "JetBrains Mono", monospace; padding-left: 11.6px; color: var(--ink); }
#s18 .back b { font-weight: 700; color: var(--link); }`,
  html(ctx) {
    const no = ["DK", "NO", "SE"], n = where("json", "12345678901234567");
    return `${ctx.fig(13, "SAID ONCE, AND THEN SAID AGAIN")}
${stage(ctx, "s18", { states: ["json"], pages: [[no, "1234567890123456{8}", "cafe opens 7"]], board: DAY("NO") })}
<div class="small" id="s18-sm" style="left:822px;top:592px">FAA AERONAUTICAL INFORMATION MANUAL, 4-4-7</div>
<div class="pw" id="s18-tw">${ctx.plate("tower")}</div>
${term("s18", "web", { x: 480, y: 656, w: 930, h: 154 }, "THE AIRPORT'S WEBSITE", "ZOD 4.1.11", [["account   1234567890123456{8}", 70, "", 40]])}
<div class="ok" id="s18-ok">passes</div>
<div class="talk" id="s18-say1" style="left:490px;top:652px;width:486px"><svg viewBox="0 0 70 60" style="left:-61px;top:24px;width:70px;height:60px"><path d="M62 4L4 36L62 34" /></svg><b data-layout-allow-overlap>TOWER</b><span id="s18-w1" data-layout-allow-overlap>Runway <em>two seven.</em></span></div>
<div class="talk" id="s18-say2" style="left:1046px;top:772px;width:330px"><svg viewBox="0 0 110 60" style="left:321px;top:-6px;width:110px;height:60px"><path d="M8 18L104 2L8 46"/></svg><b data-layout-allow-overlap>PILOT</b><span id="s18-w2" data-layout-allow-overlap><em>Two seven.</em></span></div>
<svg class="ov"><path id="s18-tk" pathLength="100" d="M1345 748L1360 763L1388 728" style="stroke-width:5"/></svg>
<div class="back" id="s18-back" data-layout-allow-overlap>1234567890123456<b>8</b></div>
<svg class="ov"><path id="s18-r7" pathLength="100" d="${ringPath({ x: n.x + n.w - 18, y: n.y, w: 18, h: n.h }, 3, -1, 5)}"/><path id="s18-r8" pathLength="100" d="${ringPath({ x: n.x + n.w - 18, y: row(3) + 2, w: 18, h: 40 }, 3, -1, 5)}"/></svg>${pencil("s18")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.fig();
    k.drawPlate(own("tw"), S + 0.15, 2.0);
    // it can't catch everything
    k.rise(own("web"), S + 0.3, { y: 24, dur: 0.5 });
    tl.fromTo(own("web0"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, w("everything") - 0.1);
    // an account ending in eight is still an account
    G.draw("tk", w("eight") - 0.05, 0.35);
    G.in("ok", w("eight"), { y: 10 });
    // so do what control towers do when they give a pilot a number
    tl.fromTo([own("web"), own("ok"), own("tk")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, w("what") - 0.05);
    G.in("sm", w("towers") + 0.05);
    const say = (id, t, from) => tl.fromTo(own(id), { opacity: 0, scale: 0.86, transformOrigin: from }, { opacity: 1, scale: 1, transformOrigin: from, duration: 0.4, ease: "back.out(1.5)" }, t);
    say("say1", w("towers") - 0.05, "0% 60%");
    G.in("w1", w("give") - 0.1, { y: 10, dur: 0.35 });
    say("say2", w("pilot") - 0.08, "100% 30%");
    G.in("w2", w("number") + 0.35, { y: 10, dur: 0.35 });
    // have it read back
    const b = own("back"), t = w("read") - 0.2;
    tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, t);
    tl.fromTo(b, { x: 440, y: 64, rotation: 3 }, { x: 0, y: 0, rotation: 0, duration: 0.62, ease: "power3.inOut" }, t + 0.05);
    G.draw("r7", w("back") + 0.2, 0.4);
    G.draw("r8", w("back") + 0.32, 0.4);
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("everything"), vol: 0.16 },
      { name: "tick", at: ctx.word("eight"), vol: 0.22 },
      { name: "tick", at: ctx.word("give"), vol: 0.22 },
      { name: "tick", at: ctx.word("number") + 0.4, vol: 0.22 },
      { name: "page", at: ctx.word("read") - 0.1, vol: 0.28 },
    ];
  },
};
