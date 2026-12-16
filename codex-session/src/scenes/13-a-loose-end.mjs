// 13: the turn that was taken back still hangs there, whole. The ring that reads for Codex slides down
// the thread and stops where the new one is tied on. Taking back is not erasing, and the screen says
// what is.
import { RUN } from "./_lab.mjs";
import { flag, labelCss, labelWords, overCord } from "./_label.mjs";
import { TH, art, css, knot1, lab, motion, newCord, peg, ring, second, tie, trunk, ttl } from "./_world.mjs";

const R = ring(TH, "CODEX READS");

export default {
  id: "13",
  css: `${css("#s13")}${labelCss("#s13")}
#s13 .place { top: 744px; }
#s13 .rl text { fill: var(--link); }
#s13 .lab.b { font-size: 22px; line-height: 32px; letter-spacing: 2px; color: var(--ink); }`,
  html: (ctx) => `${ctx.fig(6, `WHAT CODEX STILL READS · ${RUN}`)}
${art([peg(), R.far, trunk(), newCord("s13-m"), second(), knot1(), tie(), R.near, flag()])}
<div class="full was">${ctx.plate("label", "art")}${art([overCord()])}${labelWords("s13")}</div>
${lab("s13-file", 846, 770, "THE NEW FILE")}
<div class="place l" id="s13-loose">a loose end</div>
${ttl("s13-not", 880, 500, "Taking back is not erasing.")}
${lab("s13-d0", 884, 604, "DELETING THE CHAT REMOVES BOTH FILES,", "b")}${lab("s13-d1", 884, 640, "BUT A LIST OF THE LINES YOU TYPED STAYS.", "b")}`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H;
    H.hide([".was", ".flag"], S + 0.05, 0.35);
    H.rise("#s13-file", S + 0.3, { y: 6, dur: 0.3 });
    // it still hangs there
    H.sway(".loose", "740 400", w("turn"), 2.1, 6, 0.62);
    H.rise("#s13-loose", w("loose") - 0.08, { y: 18, dur: 0.45 });
    // taking back is not erasing
    H.rise("#s13-not", S + 0.32, { y: 14, dur: 0.45 });
    H.rise(["#s13-d0", "#s13-d1"], S + 0.75, { y: 8, dur: 0.4, stagger: 0.12 });
    // the ring stops before it
    H.show(".ringhalf", w("Codex") - 0.35, 0.2);
    H.run([[0, 0], [0, 124]], w("Codex") - 0.1, w("stops") + 0.15 - w("Codex"));
    H.show([".n1 .mk", ".n2 .mk", ".n3 .mk"], w("Codex") + 0.25, 0.1, { each: 0.17 });
    H.hide(".loose", w("before") - 0.1, 0.6, { to: 0.5 });
  }),
  sfx: (ctx) => [{ name: "tick", at: ctx.word("stops") + 0.1, vol: 0.28 }],
};
