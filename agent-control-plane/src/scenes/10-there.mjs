// 10 · The same question, four times through the same door. Between the trips only the tag is
// changed. Then each translator puts it the way its agent needs: the real messages from the lab
// (lab/out.txt, "handed over"), cut with "...".

import { withKit } from "./_motion.mjs";
import { AGENTS } from "../../assets/plates/src/geo.mjs";
import { FOLDERS, leafHtml, mapCss, minisHtml, noteCss, noteHtml, platesHtml, roomKinds, roomNames, routesHtml, slipCss, slipHtml, stripCss, stripTop, winCss, winHtml } from "./_map.mjs";

const Q = `"<b>What is 17 times 23?</b>"`;
const SENT = [
  `{"type": "user", "message": {"role": "user", "content":\n[{"type": "text", "text": ${Q}}]}, ...}`,
  `{<b>"id":3</b>,"method":"turn/start","params":{...,"input":\n[{"type":"text","text":${Q}}],...}}`,
  `<b>POST /v1/chat/completions</b> {"model": "hermes-agent", ...\n[{"role": "user", "content": ${Q}}]}`,
  `<b>POST /v1/chat/completions</b> {"model": "openclaw/default", ...\n[{"role": "user", "content": ${Q}}]}`,
];
const KIND = ["A MESSAGE", "A NUMBERED REQUEST", "A CALL AT ITS WEB ADDRESS", "A CALL AT ITS WEB ADDRESS"];

export default {
  id: "10",
  css: `${mapCss("#s10")}${slipCss("#s10")}${stripCss("#s10")}${winCss("#s10")}${noteCss("#s10")}
#s10 .core .K:not(.K-stand):not(.K-standd) { display: none; }
#s10 .rooms .K-t4, #s10 .rooms .K-t4d, #s10 .rooms .K-a4, #s10 .rooms .K-a4d, #s10 .rooms .K-a4c { display: none; }
#s10 .st { font-size: 18px; }`,
  html(ctx) {
    const four = [0, 1, 2, 3];
    return `${ctx.fig(ctx.seg.fig, "THE WAY THERE")}
<div class="map core">${ctx.plate("core")}</div>
${winHtml("s10")}
<div class="map rooms" id="s10-rooms">${ctx.plate("rooms")}</div>
${routesHtml("s10")}
<div class="map front" id="s10-front">${ctx.plate("front")}</div>
${leafHtml("s10-leaf")}
${platesHtml("s10")}
${roomNames("s10")}${roomKinds("s10", KIND)}
${four.map((i) => `<div class="slot" id="s10-slot${i}" style="top:${stripTop(i)}px"></div><div class="st" id="s10-st${i}" style="top:${stripTop(i)}px">${SENT[i]}</div>`).join("")}
${minisHtml("s10")}
${noteHtml("s10")}
${slipHtml("s10", FOLDERS.slice(0, 4))}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const four = [0, 1, 2, 3], slip = $("#s10-slip"), tag = (i) => $("#s10-tag-" + G.LABELS[i]);
    k.rise($("#s10-win"), S + 0.05, { y: 20, dur: 0.5 });
    k.fade(four.map((i) => $("#s10-slot" + i)), S + 0.2, 0.4);
    k.fade([$("#s10-lab0"), $("#s10-lab1"), $("#s10-lab2")], S + 0.5, 0.5);
    // the same slip, four times; between the trips only the tag changes
    const t0 = w("send") - 0.05, P = 1.75;
    H.door($("#s10-leaf"), t0 - 0.1, t0 + 4 * P - 0.2);
    four.forEach((i) => {
      const t = t0 + i * P;
      k.rise([$("#s10-wq" + i), $("#s10-wt" + i)], t - 0.2, { y: 10, dur: 0.35 });
      k.fade($("#s10-wd" + i), t + 0.15, 0.3);
      H.goIn(slip, t, 0.4, i === 0);
      H.route($("#s10-way" + i), t + 0.5, 0.35);
      tl.fromTo($("#s10-way" + i), { opacity: 1 }, { opacity: i === 3 ? 0.28 : 0.28, duration: 0.4, ease: "none", immediateRender: false }, t + 1.4);
      H.land($("#s10-mini" + i), t + 0.78);
      H.comeOut(slip, t + 0.76, 0.36);
      if (i < 3) H.turnTag(tag(i), tag(i + 1), t + 1.33);
    });
    // each translator puts it the way its agent needs
    const at = [w("gets") - 0.05, w("numbered") - 0.3, w("call") - 0.3, w("call") - 0.1];
    four.forEach((i) => {
      tl.fromTo($("#s10-slot" + i), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, at[i]);
      k.fade($("#s10-st" + i), at[i], 0.12);
      H.wipe($("#s10-st" + i), at[i], 0.75);
      k.fade($("#s10-rk" + i), [w("message") - 0.1, w("numbered") - 0.05, w("call"), w("call") + 0.2][i], 0.35);
    });
  }),
  sfx(ctx) {
    const t0 = ctx.word("send") - 0.05;
    return [
      { name: "lock", at: t0, vol: 0.24 },
      ...[0, 1, 2, 3].map((i) => ({ name: "whoosh", at: t0 + i * 1.75 + 0.3, vol: 0.11 })),
      ...[0, 1, 2].map((i) => ({ name: "tick", at: t0 + i * 1.75 + 1.45, vol: 0.2 })),
      ...["gets", "numbered", "call"].map((x) => ({ name: "keys", at: ctx.word(x) - 0.1, vol: 0.2 })),
    ];
  },
};
