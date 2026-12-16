// 04 Caught as you press Enter. The same sentence, typed at the prompt; a small script adds it to
// a file on your own disk the moment the key goes down, and in the house a card falls through
// the door into the tray. The file waits empty until then.

import { css, house, homeLabel, mini, head, esc } from "./_parts.mjs";
import { TRAY, SLOT } from "../../assets/plates/src/house-geo.mjs";

const LINE = ['{"text":"No calls before ten. I walk my daughter to school.",', ' "tier":"episodic","role":"user","ts":"2026-06-02T10:12:00Z"}'];
export default {
  id: "04",
  css: `
${css("#s04")}
#s04 .prompt { position: absolute; left: 1000px; top: 216px; width: 660px; height: 104px; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 10px; }
#s04 .prompt span { position: absolute; top: 34px; font: 500 20px/1.7 "JetBrains Mono", monospace; letter-spacing: -0.3px; color: var(--ink); white-space: pre; }
#s04 .prompt .gt { left: 18px; color: var(--link); } #s04 .prompt .tx { left: 42px; }
#s04 .key { position: absolute; left: 1684px; top: 208px; width: 122px; height: 122px; }
#s04 .key svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
#s04 .key .base { fill: color-mix(in oklab, var(--ink) 16%, var(--bg)); stroke: var(--ink); stroke-width: 2.4; }
#s04 .key .kcap { fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; } #s04 .key .in { fill: none; stroke: var(--ink2); stroke-width: 1.2; }
#s04 .key .arr { fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s04 .key text { font: 500 19px "JetBrains Mono", monospace; fill: var(--ink); }
#s04 .name { position: absolute; left: 1000px; top: 384px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s04 .sheetfile { position: absolute; left: 1000px; top: 596px; width: 806px; height: 236px; }
#s04 .sheetfile svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
#s04 .sheetfile .b { fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; stroke-linejoin: round; } #s04 .sheetfile .f { fill: color-mix(in oklab, var(--ink) 10%, var(--surface)); stroke: var(--ink); stroke-width: 2; stroke-linejoin: round; }
#s04 .sheetfile .r { fill: none; stroke: var(--line); stroke-width: 1.6; }
#s04 .fname { position: absolute; left: 24px; top: 20px; font: 500 20px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s04 .line { position: absolute; left: 24px; font: 500 20px/1.5 "JetBrains Mono", monospace; letter-spacing: -0.5px; color: var(--link); white-space: pre; }
#s04 .ring { fill: none; stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const rows = [1, 2, 3].map((i) => `<path class="r" d="M24,${58 + i * 41}H782"/>`).join("");
    return `${ctx.fig(1, "CAUGHT AS YOU PRESS ENTER")}
${house(ctx, "s04", { on: ["door", "tray"], under: { tray: `<g id="s04-dropclip">${mini({ id: "s04-drop", me: true, x: TRAY[0], y: TRAY[1] - 6, w: 44, h: 30 })}</g>` }, hide: ["night", "light", "hands3", "row0", "row1", "row2", "row3", "row4"] })}
${homeLabel("s04")}
<div class="prompt" id="s04-prompt"><span class="gt">&gt;</span><span class="tx" id="s04-tx">No calls before ten. I walk my daughter to school.</span></div>
<div class="key" id="s04-key"><svg viewBox="0 0 122 122"><rect class="base" x="2" y="12" width="118" height="108" rx="14"/><g id="s04-cap"><rect class="kcap" x="2" y="2" width="118" height="102" rx="14"/><rect class="in" x="13" y="9" width="96" height="80" rx="9"/><text x="22" y="36">enter</text><path class="arr" d="M92,50v16H46M56,56l-10,10l10,10"/></g></svg></div>
<div class="name" id="s04-name">iai-memory</div>
<div class="fine" id="s04-cred" style="left:1000px;top:462px">an open project, MIT licence, by Areg Aramovich Noya<br>and Lilli Noya. Read 16 December 2026.</div>
<svg class="ov" viewBox="0 0 1920 1080"><path class="go one" pathLength="100" id="s04-arr" d="M1745,344V576"/><path class="go one" pathLength="100" id="s04-arrh" d="${head(1745, 580, 90)}"/>
<ellipse class="ring" pathLength="100" id="s04-ring" cx="${TRAY[0]}" cy="${TRAY[1] - 2}" rx="54" ry="42"/></svg>
<div class="say" id="s04-script" style="right:196px;top:384px;text-align:right">a small script,<br>about 5 ms</div>
<div class="sheetfile" id="s04-file"><svg viewBox="0 0 806 236"><path class="b" d="M1,1H772L805,34V235H1Z"/><path class="f" d="M772,1V34H805Z"/><path class="r" d="M24,56H782" style="stroke:var(--ink);stroke-width:1.2"/>${rows}</svg>
<span class="fname" id="s04-fname">a file on your disk</span>
<span class="line" id="s04-l0" style="top:68px">${esc(LINE[0])}</span><span class="line" id="s04-l1" style="top:109px">${esc(LINE[1])}</span></div>
<div class="tag" id="s04-src" style="left:1000px;top:844px;font-size:16px;letter-spacing:1.4px">THE PROJECT'S OWN FORMAT, SHORTENED. 5 MS ON ITS AUTHOR'S MACHINE.</div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $ } = k, w = (x, n) => k.word(seg, x, n);
    // the prompt, the key and an empty file are there from the first second
    k.fade($("#s04 .fig"), S + 0.05, 0.4);
    k.rise($("#s04-prompt"), S + 0.1, { y: 14, dur: 0.5 });
    k.rise($("#s04-key"), S + 0.25, { y: 14, dur: 0.5 });
    k.rise($("#s04-file"), S + 0.45, { y: 18, dur: 0.6 });
    k.typeOn($("#s04-tx"), S + 0.7, 2.5);
    k.draw([$("#s04-ring")], w("home") - 0.1, 0.6, 0);
    tl.fromTo($("#s04-ring"), { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "none" }, w("project") + 0.2);
    k.rise($("#s04-name"), w("project") - 0.1, { y: 18, dur: 0.6 });
    k.rise($("#s04-cred"), w("iai-memory"), { y: 10 });
    k.rise($("#s04-script"), w("script") - 0.2, { y: 10 });
    k.draw([$("#s04-arr")], w("adds") - 0.15, 0.8, 0);
    k.draw([$("#s04-arrh")], w("adds") + 0.6, 0.2, 0);
    k.fade($("#s04-src"), w("file") + 0.1, 0.5);
    // the badge is earned on this word, and stays to the end of the film
    tl.fromTo("#hud-meter", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, w("disk"));
    k.pulseMeter(w("disk") + 0.1, 2.0);
    // the key goes down: the line is in the file, the card is in the tray
    const p = w("enter") - 0.05, cap = $("#s04-cap");
    tl.fromTo(cap, { y: 0 }, { y: 10, duration: 0.1, ease: "power2.in" }, p);
    tl.fromTo(cap, { y: 10 }, { y: 0, duration: 0.25, ease: "power2.out", immediateRender: false }, p + 0.32);
    for (const [id, d, dur] of [["#s04-l0", 0.12, 0.3], ["#s04-l1", 0.38, 0.28]]) tl.fromTo($(id), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: dur, ease: "none" }, p + d);
    const c = $("#s04-drop");
    tl.fromTo($("#s04-dropclip"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, p + 0.1);
    tl.fromTo(c, { x: 242, y: 750, scaleY: 0.12 }, { x: 242, y: 756, scaleY: 1, duration: 0.18, ease: "power1.out" }, p + 0.1);
    tl.fromTo(c, { x: 242, y: 756 }, { x: 242, y: 774, duration: 0.3, ease: "bounce.out", immediateRender: false }, p + 0.28);
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [{ name: "keys", at: S + 0.8, vol: 0.22 }, { name: "keys", at: S + 2.0, vol: 0.18 }, { name: "tick", at: ctx.word("enter") - 0.05, vol: 0.5 }, { name: "page", at: ctx.word("enter") + 0.2, vol: 0.28 }];
  },
};
