// 02 · The click draws nothing. The same two things side by side, taken back to the moment of the
// click. Its one line of code is typed (lab/page.html); the picture keeps all its dots; only the
// page in memory changes, by one word, and that word is the film's first blue.

import { act } from "./_act.mjs";
import { cursor, pageCss, picture, ring, sheets } from "./_page.mjs";

const LINE = 'first.onclick = () => { first.className = "card open"; };', WORD = '"card open"', CH = 18.6;
const CUT = LINE.indexOf(WORD), END = CUT + WORD.length;

export default {
  id: "02",
  css: `${pageCss("#s02")}
#s02 .run { position: absolute; left: 120px; top: 198px; width: 1686px; height: 66px; box-sizing: border-box; background: var(--surface); border: 1.6px solid var(--ink); border-radius: 4px; box-shadow: 0 26px 50px -30px rgba(28,27,24,.45); }
#s02 .run i { position: absolute; left: 28px; top: 23px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s02 .run b { position: absolute; left: 330px; top: 10px; font: 400 31px/44px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s02 .run b.lit { color: var(--link); font-weight: 600; }
#s02 .mem { position: absolute; left: 661px; top: 347px; font: italic var(--serif-w) 25px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
#s02 .old { position: absolute; right: 136px; top: 846px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s02 .old u { position: absolute; left: 0; right: 0; bottom: -7px; height: 2.5px; background: var(--ink); }
`,
  html(ctx) {
    const at = (n) => `left:${330 + n * CH}px`;
    return `${sheets(ctx, "s02")}
<div class="mem" id="s02-mem">in memory, not in the file</div>
${picture(ctx, "s02")}
<svg class="go" id="s02-go"><path pathLength="100" d="M958 566H1046"/><path pathLength="100" d="M1026 548L1048 566L1026 584"/></svg>
<div class="run" id="s02-run"><i>THE PAGE'S CODE</i><b id="s02-code">${ctx.esc(LINE.slice(0, CUT))}</b><b id="s02-word" data-layout-allow-overlap style="${at(CUT)}">${WORD}</b><b class="lit" id="s02-lit" data-layout-allow-overlap style="${at(CUT)}">${WORD}</b><b id="s02-end" style="${at(END)}">${ctx.esc(LINE.slice(END))}</b></div>
<div class="lab" id="s02-dots" style="left:1084px;top:852px">0 OF 1,920,000 DOTS CHANGED</div>
<div class="old" id="s02-old">the old picture<u></u></div>
${ring("s02-ring")}${cursor("s02-cur")}
<div class="ttl" id="s02-ttl">How does a page become a picture?</div>`;
  },
  motion: act(({ S, k, w, $, tw, ping }) => {
    const side = { x: 1096, y: 300, scale: 688 / 960 };
    tw($("#s02-shot"), side, side, S, 0.05, "none");
    tw("#s02-pf path", { strokeDashoffset: 0 }, { strokeDashoffset: 0 }, S, 0.05, "none");
    tw($("#s02-ttl"), { opacity: 1, y: 0 }, { opacity: 0, y: -24 }, S + 0.5, 0.4, "power2.in");
    tw($("#s02-go"), { opacity: 1 }, { opacity: 0 }, S + 0.2, 0.4, "none");
    tw($("#s02-run"), { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, w("click") + 0.12, 0.45, "power3.out");
    // back: the answer closes, and the click comes again
    tw($("#s02-low"), { y: 120 }, { y: 0 }, w("back") - 0.1, 0.55, "power2.inOut");
    tw($("#s02-cur"), { opacity: 0, x: 1500, y: 420 }, { opacity: 1, x: 1440, y: 352 }, w("back") - 0.1, 0.55, "power2.out");
    ping($("#s02-ring"), 1440, 352, w("click"));
    // "open" is not in the file: the line stands as it was until the code says so
    tw($("#s02-open"), { opacity: 0, clipPath: "inset(0 100% 0 0)" }, { opacity: 0, clipPath: "inset(0 100% 0 0)" }, S, 0.05, "none");
    tw($("#s02-rest"), { x: -72 }, { x: -72 }, S, 0.05, "none");
    const parts = ["code", "word", "end"].map((q) => $("#s02-" + q)), all = parts.reduce((n, e) => n + e.textContent.length, 0);
    const long = w("code") + 0.35 - w("ran");
    parts.reduce((t, e) => { const d = (long * e.textContent.length) / all; k.typeOn(e, t, d); return t + d; }, w("ran"));
    tw($("#s02-dots"), { opacity: 0, y: 12 }, { opacity: 1, y: 0 }, w("drew") + 0.1, 0.45, "power3.out");
    tw($("#s02-cur"), { opacity: 1 }, { opacity: 0 }, w("nothing") + 0.3, 0.4, "none");
    tw($("#s02-word"), { opacity: 1 }, { opacity: 0 }, w("marked") - 0.05, 0.3, "none");
    tw($("#s02-lit"), { opacity: 0 }, { opacity: 1 }, w("marked") - 0.05, 0.3, "none");
    tw($("#s02-rest"), { x: -72 }, { x: 0 }, w("as") - 0.1, 0.4, "power3.out");
    tw($("#s02-open"), { opacity: 0, clipPath: "inset(0 100% 0 0)" }, { opacity: 1, clipPath: "inset(0 0% 0 0)" }, w("as") + 0.02, 0.4, "power2.out");
    tw($("#s02-mem"), { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, w("open") + 0.15, 0.45, "power2.out");
    tw($("#s02-old"), { opacity: 0, y: 12 }, { opacity: 1, y: 0 }, w("picture") - 0.05, 0.45, "power3.out");
    k.strike($("#s02-old u"), w("old") - 0.1, 0.4);
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("click"), vol: 0.3 },
      { name: "keys", at: ctx.word("ran"), vol: 0.2 },
      { name: "seal", at: ctx.word("open") - 0.2, vol: 0.2 },
    ];
  },
};
