// 01 · One browser, hundreds of projects. A scanned letter is open in a plain browser window. On
// "a separate project draws the page" the window turns and the page slides out of it; on "hundreds
// more" the rest of the browser follows, one sheet for each project (names from chrome://credits).

import { look } from "./_look.mjs";
import { FRONT, PARTS, V, foot } from "../../assets/plates/src/apart-geo.mjs";

// the turned window, close up, while there are only two pieces to look at
const Z = 1.32, TX = 96, TY = -262;
// where the window that faces us lands when it has turned: the same matrix as the close-up's frame
const s = Z / FRONT.s, A = [V.a * s, V.b * s, 0, V.d * s];
const LAND = [...A, Z * V.ox + TX - A[0] * FRONT.x, Z * V.oy + TY - A[1] * FRONT.x - A[3] * FRONT.y].map((n) => +n.toFixed(4));

export default {
  id: "01",
  css: `${look("#s01")}
#s01 .asm { position: absolute; inset: 0; transform-origin: 0 0; }
#s01 .K-pdfium { --sheet: var(--link); }
#s01 .K-pdfium > path { stroke: var(--link); }
#s01 .big { position: absolute; left: 1010px; top: 356px; font: var(--display-w) 190px/1 var(--display); color: var(--link); white-space: nowrap; }
#s01 .bigl { position: absolute; left: 1018px; top: 566px; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
#s01 .nm { position: absolute; width: 190px; text-align: right; white-space: nowrap; }
#s01 .nm b { display: block; font: var(--display-w) 35px/1 var(--display); color: var(--ink); }
#s01 .nm i { display: block; margin-top: 5px; font: italic var(--serif-w) 22px/1 var(--serif); color: var(--ink2); }
#s01 .nm.pdf b { color: var(--link); }
#s01 .q { left: 118px; top: 188px; font-size: 64px; }
#s01 .cnt { position: absolute; right: 120px; top: 776px; display: flex; align-items: center; gap: 24px; white-space: nowrap; }
#s01 .cnt b { font: var(--display-w) 100px/1 var(--display); color: var(--ink); }
#s01 .cnt span { font: 500 18px/1.6 "JetBrains Mono", monospace; letter-spacing: 2.2px; color: var(--ink2); }
#s01 .cnt em { font-style: normal; font-weight: 400; letter-spacing: 0.4px; }
`,
  html(ctx) {
    const names = PARTS.map((p, n) => {
      const [x, y] = foot(p.i);
      return `<div class="nm${n ? "" : " pdf"}" id="s01-n${n}" style="left:${Math.round(x - 186)}px;top:${Math.round(y + 9)}px"><b>${p.name}</b><i>${p.does}</i></div>`;
    }).join("");
    return `<div class="ttl q" id="s01-q"><span id="s01-q1">How do you build one browser</span><br><span id="s01-q2">from hundreds of projects?</span></div>
<div class="asm" id="s01-asm">${`<div class="pl">${ctx.plate("apart")}</div>`}${names}</div>
<div class="pl" id="s01-front" data-land="matrix(${LAND.join(",")})">${ctx.plate("front")}</div>
<div class="big" id="s01-big">PDFium</div><div class="bigl" id="s01-bigl">a project of its own:<br>it draws PDF pages</div>
<div class="cnt" id="s01-cnt"><b>463</b><span>PROJECTS CREDITED IN<br>THE CHROME ON THIS MAC<br><em>See yours: chrome://credits</em></span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const Z = 1.32, TX = 96, TY = -262, LAND = $("#s01-front").dataset.land, WX = 150, WY = -22;
    const at = [1.45, 2.45, 3.45, 4.45, 5.45, 6.45, 7.45, 8.45];
    const ids = ["pdfium", "skia", "v8", "ffmpeg", "harfbuzz", "sqlite", "angle", "webrtc"];
    const front = $("#s01-front svg"), ap = $("#s01-asm svg");
    const fw = front.querySelector(".K-win"), fl = front.querySelector(".K-letter");
    const shapes = (g) => Array.from(g.querySelectorAll("path"));
    // the window and the letter in it
    tl.fromTo([fw, fl], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.12 }, S);
    k.draw(shapes(fw), S + 0.02, 0.8, 0.4);
    k.draw(shapes(fl), S + 0.25, 0.6, 1.1);
    tl.fromTo(front, { scale: 1.03, transformOrigin: "50% 50%" }, { scale: 1, duration: 1.6, ease: "expo.out" }, S);
    // it turns
    const t1 = w("separate") - 0.55;
    const turn = { attr: { transform: LAND }, duration: 0.85, ease: "power3.inOut" };
    tl.fromTo([fw, fl], { attr: { transform: "matrix(1,0,0,1,0,0)" } }, turn, t1);
    tl.fromTo($("#s01-front"), { opacity: 1 }, { opacity: 0, duration: 0.28, ease: "none", immediateRender: false }, t1 + 0.86);
    const g = (id) => ap.querySelector(".K-" + id);
    tl.fromTo([g("win"), g("pdfium")], { opacity: 0 }, { opacity: 1, duration: 0.04, ease: "none" }, t1 + 0.82);
    // and the page slides out of it
    const t2 = t1 + 1.0;
    tl.fromTo(g("pdfium"), { x: -at[0] * WX, y: -at[0] * WY }, { x: 0, y: 0, duration: 1.15, ease: "power3.inOut" }, t2);
    tl.fromTo($("#s01-asm"), { scale: Z, x: TX, y: TY }, { scale: 1, x: 0, y: 0, duration: 1.25, ease: "power3.inOut" }, w("hundreds") - 0.5);
    k.rise($("#s01-big"), w("PDFium") - 0.1, { y: 26, dur: 0.6 });
    k.rise($("#s01-bigl"), w("draws") - 0.1, { y: 16, dur: 0.6 });
    const out = w("hundreds") - 0.5;
    tl.fromTo([$("#s01-big"), $("#s01-bigl")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, out);
    // the others come out from behind it
    ids.slice(1).forEach((id, n) => {
      const d = at[n + 1] - at[0], t = out + 0.35 + n * 0.09;
      tl.fromTo(g(id), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, t);
      tl.fromTo(g(id), { x: -d * WX, y: -d * WY }, { x: 0, y: 0, duration: 0.9 + n * 0.05, ease: "power3.out" }, t);
    });
    tl.fromTo(g("tail"), { opacity: 0, x: -520, y: 76 }, { opacity: 1, x: 0, y: 0, duration: 1.4, ease: "power3.out" }, out + 0.7);
    tl.fromTo(g("axis"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, out + 0.9);
    ids.forEach((id, n) => k.rise($("#s01-n" + n), out + 0.95 + n * 0.11, { y: 10, dur: 0.4 }));
    k.rise($("#s01-cnt"), w("inside") - 0.1, { y: 18, dur: 0.6 });
    k.rise($("#s01-q1"), w("How") - 0.12, { y: 18, dur: 0.6 });
    k.rise($("#s01-q2"), w("from") - 0.12, { y: 18, dur: 0.6 });
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("separate") + 0.45, vol: 0.2 }, { name: "tick", at: ctx.word("inside"), vol: 0.16 }];
  },
};
