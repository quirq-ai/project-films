// The camera goes down under the castle. The hill is cut open, and in the cellar stands what we
// imagine, in dashed lines: an hourglass that keeps counting, in step with the digits of the screen.
import { stageCss } from "./_stage.mjs";
import { question, questionCss } from "./01-what-is-running.mjs";
import { cut, cutCss, ghost } from "./_cut.mjs";
import { kit } from "./_motion.mjs";

export default {
  id: "02",
  css: `${stageCss("#s02")}${questionCss("#s02")}${cutCss("#s02")}
#s02 .nt { left: 1122px; top: 628px; }`,
  html: (ctx) => `${cut(ctx, "s02")}<div id="s02-q">${question("s02")}</div>${ghost("s02-dg", 1110, 396)}
<div class="nt" id="s02-nt">DASHED LINES SHOW<br>WHAT WE ONLY IMAGINE</div>`,
  motion: kit(function (tl, S, T, k, seg, el) {
    const cam = X.id("cam"), rock = X.id("rock"), cx = +rock.dataset.x, cy = +rock.dataset.y, ck = +rock.dataset.k;
    X.whole([X.id("cs"), rock]);
    X.flags();
    X.op(X.id("q"), [[S, 1], [S + 0.02, 0, 0.34]]);
    // from the castle alone to the castle on its hill
    X.run((t) => {
      const u = Math.max(0, Math.min(1, (t - S) / 1.5)), q = u < 0.5 ? 8 * u * u * u * u : 1 - Math.pow(-2 * u + 2, 4) / 2, s = 1 + (ck - 1) * q, r = s / ck;
      cam.style.transform = "translate(" + (cx * q).toFixed(2) + "px," + (cy * q).toFixed(2) + "px) scale(" + s.toFixed(4) + ")";
      rock.style.transform = "translate(" + (cx * q - r * cx).toFixed(2) + "px," + (cy * q - r * cy).toFixed(2) + "px) scale(" + r.toFixed(4) + ")";
      rock.style.opacity = Math.min(1, q * 3).toFixed(3);
    });
    // the digits go on, in step with the clock of frame 01 (the tap was at 0.94 s)
    const dg = X.id("dg"), l = $$("text", dg);
    X.run((t) => { const s = X.hms(28800 - (t - 0.94)); l.forEach((n, i) => { if (n.textContent !== s[i]) n.textContent = s[i]; }); });
    X.note(dg, w("screen") - 0.1, null, { y: 20, dur: 0.6 });
    // the hourglass: it has to be somewhere
    const hg = X.id("hgw"), a = w("something") - 0.1;
    X.run((t) => { const u = Math.max(0, Math.min(1, (t - a) / 0.9)); hg.style.opacity = Math.min(1, u * 2).toFixed(3); hg.style.clipPath = "inset(" + (-5 + 0 * u).toFixed(1) + "% -20% " + (100 - 106 * u).toFixed(1) + "% -20%)"; });
    X.hour("hg", [[S, 0]], [[a + 0.5, S + T + 1]]);
    X.note(X.id("nt"), w("feels") - 0.1, null);
  }),
  sfx: (ctx) => [{ name: "pencil", at: ctx.word("something") - 0.05, vol: 0.2 }],
};
