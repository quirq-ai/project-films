// 04 · A push is four files. The quay's four places wait in outline. The crates come ashore from
// the ship on "arrives as four files" and take the places they keep for the rest of the film;
// each gets its name on its word. The list then points at the three files it names.
import { DECK, FILES, MODEL, quay, stageCss } from "./_stage.mjs";

export default {
  id: "04",
  css: `${stageCss("#s04")}
#s04 .ink { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
#s04 .ink path { fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s04 .wait path { stroke: var(--con); stroke-width: 2; stroke-dasharray: 9 8; }
#s04 .call { position: absolute; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s04 .plate-ship .L-det { color: var(--ink2); }`,
  html(ctx) {
    const wait = FILES.map((f) => `<path d="M${f.x},${f.top}H${f.x + f.w}V${DECK - 2}H${f.x}Z"/>`).join("");
    return `${ctx.fig(3, MODEL)}
<div class="ttl">A push is four files</div>
<div class="note tr" id="s04-note">Built for one kind of machine, without an attestation.<br>A push with more of either has more files.</div>
<div class="st" id="s04-ship">${ctx.plate("ship")}</div>
<svg class="ink wait" id="s04-wait" viewBox="0 0 1600 1000">${wait}</svg>
<svg class="ink" viewBox="0 0 1600 1000"><g id="s04-go"><path pathLength="100" d="M1070,452H560M578,441L560,452L578,463"/></g></svg>
<div class="call" id="s04-push" style="left:764px;top:404px">a push</div>
${quay(ctx, "s04")}
<svg class="ink" viewBox="0 0 1600 1000">
<path pathLength="100" id="s04-a3" d="M922,604C922,520 734,520 734,600M725,586L734,601L743,586"/>
<path pathLength="100" id="s04-a2" d="M930,604C930,452 530,452 530,600M521,586L530,601L539,586"/>
<path pathLength="100" id="s04-a1" d="M938,604C938,372 270,372 270,526M261,512L270,527L279,512"/></svg>
<div class="call" id="s04-names" style="left:330px;width:560px;text-align:center;top:366px;font-size:30px">the list holds the digests of the other three</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
    k.fade($("#s04-note"), S + 0.2, 0.5);
    k.drawPlate($("#s04-ship"), S, 2.6, { mainSpread: 0.35, detSpread: 0.45, lbl: 0.9 });
    k.drawPlate($("#s04-quay"), S, 1.6, { mainSpread: 0.3 });
    k.fade($("#s04-hdisk"), S + 0.5, 0.4);
    k.fade($("#s04-wait"), S + 0.5, 0.6);
    k.draw([$("#s04-go path")], w("called") - 0.1, 0.7, 0);
    k.rise($("#s04-push"), w("push") - 0.1, { y: 8, dur: 0.4 });
    const off = w("two") - 0.1;
    tl.fromTo([$("#s04-go"), $("#s04-push")], { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.4, ease: "none", immediateRender: false }, off);
    // ashore, one after another, each to its own place
    const X = [130, 436, 640, 844];
    [1, 2, 3, 4].forEach((c, i) => {
      const g = $(".K-c" + c), t = w("arrives") - 0.15 + i * 0.3;
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, t);
      tl.fromTo(g, { x: 1190 - X[i] }, { x: 0, duration: 1.25, ease: "power3.out" }, t);
    });
    k.fade($("#s04-has"), w("files") - 0.1, 0.4);
    k.rise($("#s04-lb0"), w("two") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s04-lb1"), w("layers") - 0.05, { y: 8, dur: 0.4 });
    k.rise($("#s04-lb2"), w("settings") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s04-lb3"), w("list") - 0.1, { y: 8, dur: 0.4 });
    k.draw([$("#s04-a1")], w("names") - 0.25, 0.8, 0);
    k.draw([$("#s04-a2")], w("names") - 0.05, 0.7, 0);
    k.draw([$("#s04-a3")], w("names") + 0.15, 0.6, 0);
    k.rise($("#s04-names"), w("names") - 0.2, { y: 8, dur: 0.45 });
  },
  sfx(ctx) {
    return [0, 1, 2, 3].map((i) => ({ name: "seal", at: ctx.word("arrives") + 0.75 + i * 0.3, vol: 0.16 })).concat([{ name: "pencil", at: ctx.word("names") - 0.2, vol: 0.18 }]);
  },
};
