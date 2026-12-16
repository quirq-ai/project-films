// 17 · The program can refuse. No format reaches all the way from you to the parser. But a program that
// was told what to expect stops at a country called false, and at a cafe with a setting too many.

import { stage, stageCss, staged, pencil, DAY, line } from "./_stage.mjs";
import { term, termCss } from "./_desk.mjs";

const A = { x: 540, y: 636, w: 620, h: 244 }, B = { x: 1190, y: 636, w: 620, h: 244 };
const PLANK = [["YAML", 372], ["JSON", 640], ["TOML", 908]], END = 1156, FAR = 1400;

export default {
  id: "17",
  css: `${stageCss("#s17")}${termCss("#s17")}
#s17 .who { position: absolute; top: 690px; font: var(--display-w) 124px/1 var(--display); letter-spacing: -2px; color: var(--ink); white-space: nowrap; }
#s17 .who i { position: absolute; left: 0; top: 0; font-style: normal; color: var(--link); opacity: 0; }
#s17 .plank { position: absolute; top: 724px; width: 256px; height: 78px; box-sizing: border-box; border-radius: 10px; background: var(--ink); color: var(--surface); text-align: center; font: 600 36px/78px "JetBrains Mono", monospace; letter-spacing: 8px; text-indent: 8px; }
#s17 .ov .gap { stroke-width: 3; }
#s17 .gaps { position: absolute; left: ${END}px; width: ${FAR - END}px; top: 640px; text-align: center; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--link); }
#s17 .exp { position: absolute; left: 110px; top: 636px; width: 400px; height: 244px; box-sizing: border-box; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 12px; }
#s17 .exp .h { position: absolute; left: 24px; right: 0; top: 0; height: 44px; font: 600 18px/43px "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--ink); }
#s17 .exp .hl { position: absolute; left: 0; right: 0; top: 43px; border-bottom: 1.6px solid var(--line); }
#s17 .exp .r { position: absolute; left: 24px; white-space: nowrap; font: italic var(--serif-w) 30px/36px var(--serif); color: var(--ink2); }
#s17 .exp .r b { font: 600 25px/36px "JetBrains Mono", monospace; color: var(--ink); margin-right: 12px; }
#s17 .st { position: absolute; width: 1920px; height: 1080px; transform-origin: 160px 50px; }
#s17 .plate-stamp .L-main, #s17 .plate-stamp .L-det, #s17 .plate-stamp .L-lbl { color: var(--link); }`,
  html(ctx) {
    const no = ["DK", "NO", "SE"], digits = "12345678901234567", dash = [];
    for (let x = END + 12; x < FAR - 14; x += 26) dash.push(`M${x} 763h13`);
    return `${ctx.fig(12, "THE GAP, AND A PROGRAM THAT WAS TOLD WHAT TO EXPECT")}
${stage(ctx, "s17", { states: ["snow"], plain: true, pages: [[no, digits, "cafe closed"]], board: [...DAY("NO").slice(0, 3), line("CAFE", "CLOSED")], hot: [3], hotGlasses: true })}
<div id="s17-one"><div class="who" id="s17-you" style="left:108px">you<i id="s17-hot">you</i></div><div class="who" id="s17-par" style="left:${FAR + 14}px">the parser</div>
${PLANK.map(([t, x], i) => `<div class="plank" id="s17-k${i}" style="left:${x - 76}px">${t}</div>`).join("")}
<svg class="ov"><path class="gap" id="s17-gap" pathLength="100" d="${dash.join("")}"/></svg><div class="gaps" id="s17-gl3">a gap</div></div>
<div class="small" id="s17-sm" style="left:110px;top:592px">ONLY IF THE PROGRAM ASKS FOR IT</div>
<div class="exp" id="s17-exp"><div class="h">THE PROGRAM EXPECTS</div><div class="hl"></div><div class="r" style="top:56px"><b>flies_to</b>words</div><div class="r" style="top:100px"><b>account</b>number or words</div><div class="r" style="top:144px"><b>closed</b>yes or no</div><div class="r" style="top:188px"><b>cafe</b>opens, no more</div></div>
${term("s17", "a", A, "airport.yaml", "PYDANTIC 2.11.7", [["flies_to.1", 70, "", 34], ["Input should be a valid string", 138, "", 30], ["[..., input_value={False}, ...]", 184, "o2", 26]])}
${term("s17", "b", B, "airport.toml", "PYDANTIC 2.11.7", [["cafe.closed", 70, "", 34], ["Extra inputs are not permitted", 138, "", 30], ["[..., input_value={True}, ...]", 184, "o2", 26]])}
<div class="st" id="s17-sta" style="left:${A.x + 318}px;top:${A.y + 46}px">${ctx.plate("stamp")}</div><div class="st" id="s17-stb" style="left:${B.x + 318}px;top:${B.y + 46}px">${ctx.plate("stamp")}</div>${pencil("s17")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.fig();
    // so no format can close the gap
    G.in("you", S + 0.1, { y: 20 });
    G.in("par", S + 0.2, { y: 20 });
    ["k0", "k1", "k2"].forEach((id, i) => tl.fromTo(own(id), { opacity: 0, x: -70 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, w("no") - 0.1 + i * 0.22));
    G.draw("gap", w("close") - 0.05, 0.5);
    G.in("gl3", w("gap") - 0.1);
    // because one of the two readers is always you
    k.pulseMeter(w("two") - 0.1, 2.2);
    G.show("gl2", w("readers"), 0.4);
    G.show("hot", w("you") - 0.06, 0.25);
    tl.fromTo(own("you"), { scale: 1 }, { scale: 1.1, duration: 0.3, ease: "power2.out", transformOrigin: "0% 60%", immediateRender: false }, w("you") - 0.06);
    // but the program can refuse what it doesn't expect
    G.hide("one", w("But") - 0.02, 0.3);
    G.hide("gl2", w("But") - 0.02, 0.3);
    k.rise(own("exp"), w("program") - 0.15, { y: 24, dur: 0.5 });
    k.rise([own("a"), own("b")], w("program") - 0.05, { y: 24, dur: 0.5, stagger: 0.1 });
    G.in("sm", w("refuse") - 0.1);
    ["", "", "", ""].forEach((s, r) => G.flap(r, s, w("refuse") + r * 0.07, { min: 3, span: 4 }));
    const say = (id, t) => tl.fromTo([0, 1, 2].map((i) => own(id + i)), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.12 }, t);
    const stamp = (id, t) => {
      tl.fromTo(own(id), { opacity: 0, scale: 1.4, rotation: -10 }, { opacity: 1, scale: 0.8, rotation: -5, duration: 0.2, ease: "power3.in" }, t - 0.14);
      k.counter(t, "WARNINGS", id === "sta" ? 1 : 2, 0.3);
    };
    // false isn't a country, and the cafe has no setting called closed
    say("a", w("false") - 0.1);
    stamp("sta", w("country"));
    say("b", w("cafe") - 0.1);
    stamp("stb", w("closed"));
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("no"), vol: 0.2 },
      { name: "page", at: ctx.word("program"), vol: 0.2 },
      { name: "keys", at: ctx.word("refuse"), vol: 0.16 },
      { name: "seal", at: ctx.word("country"), vol: 0.32 },
      { name: "seal", at: ctx.word("closed"), vol: 0.32 },
    ];
  },
};
