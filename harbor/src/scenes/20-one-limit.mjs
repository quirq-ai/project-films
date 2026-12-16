// 20 · The limit. Two sentences side by side, each with its source: what the docs page says, and
// on the ledger's own place what the code asks. It is said as a fact, once, with no comment.
import { BOOK, MODEL, bareQuay, stageCss } from "./_stage.mjs";

const SX = 120, SW = 730;
const CODE = ["for _, acc := range art.Accessories {", "    if acc.GetData().Type == signatureType {", "        hasSignature = true", "        break", "    }", "}"];
export default {
  id: "20",
  css: `${stageCss("#s20")}
#s20 .plate-ledger .L-det { display: none; }
#s20 .page { position: absolute; left: ${BOOK.x}px; top: ${BOOK.y}px; width: ${BOOK.w}px; height: ${BOOK.h}px; background: var(--surface); }
#s20 .doc { position: absolute; left: ${SX}px; top: 328px; width: ${SW}px; height: 452px; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 4px; box-sizing: border-box; }
#s20 .hd { color: var(--ink); letter-spacing: 3px; }
#s20 .says { position: absolute; left: ${SX + 36}px; font: var(--display-w) 52px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s20 .says u { position: absolute; left: 0; right: 0; bottom: -7px; height: 3.5px; background: var(--ink); transform-origin: 0 50%; }
#s20 .says span { position: relative; display: inline-block; }
#s20 .cl { position: absolute; left: 1124px; font: 400 20px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s20 .cl i { font-style: normal; color: var(--muted); }
#s20 .cl span { position: relative; display: inline-block; }
#s20 .cl u { position: absolute; left: 0; right: 0; bottom: -8px; height: 3px; background: var(--ink); transform-origin: 0 50%; }
#s20 .asks { position: absolute; left: 1122px; top: 592px; font: var(--display-w) 52px/1.06 var(--display); color: var(--ink); white-space: nowrap; }
#s20 .fl { position: absolute; top: 738px; font: 400 16px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s20 .nt { position: absolute; left: ${SX + 36}px; top: 648px; font: italic var(--serif-w) 33px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s20 .yours { position: absolute; left: 110px; width: 1700px; top: 826px; text-align: center; font: italic var(--serif-w) 38px/1 var(--serif); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    const e = ctx.esc;
    const line = (s, i) => `<div class="cl" id="s20-c${i}" style="top:${372 + i * 33}px"><i>${102 + i}  </i>${i === 1 ? `    <span>${e(s.trim())}<u id="s20-u2"></u></span>` : e(s)}</div>`;
    return `${ctx.fig(17, MODEL)}
<div class="ttl">One limit: a row is not proof</div>
${bareQuay(ctx, "s20")}
<div class="hd" id="s20-h0" style="left:${SX}px">WHAT THE DOCS PAGE SAYS</div>
<div class="doc" id="s20-doc"></div>
<div id="s20-says"><div class="says" style="top:372px">“When checked, Harbor will</div>
<div class="says" style="top:434px"><span>only allow verified images<u id="s20-u0"></u></span></div>
<div class="says" style="top:496px"><span>to be pulled<u id="s20-u1"></u></span> from the</div>
<div class="says" style="top:558px">project.”</div></div>
<div class="nt" id="s20-nt">a signature should prove who made it</div>
<div class="fl" id="s20-f0" style="left:${SX + 36}px">goharbor.io · Implementing Content Trust · read 16 Dec 2026</div>
<div class="hd" id="s20-h1" style="left:${BOOK.x}px">WHAT THE CODE ASKS</div>
<div class="page" id="s20-page"></div><div class="st" id="s20-book">${ctx.plate("ledger")}</div>
<div id="s20-code">${CODE.map(line).join("")}</div>
<div class="asks" id="s20-asks">Does one of its rows<br>have the signature type?</div>
<div class="fl" id="s20-f1" style="left:1124px">contentrust.go, lines 102 to 107 · Harbor v2.16.0</div>
<div class="yours" id="s20-yours">is the signature genuine? that is yours to check</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
    k.rise($("#s20-doc"), S, { y: 20, dur: 0.5 });
    k.fade($("#s20-page"), S, 0.3);
    k.drawPlate($("#s20-book"), S, 1.0, { mainSpread: 0.3 });
    k.fade([$("#s20-h0"), $("#s20-f0")], S + 0.35, 0.4);
    k.fade($("#s20-says"), S + 0.5, 0.5);
    // it believes its rows
    k.fade([$("#s20-h1"), $("#s20-f1")], w("believes") - 0.1, 0.4);
    k.fade($("#s20-code"), w("believes") - 0.05, 0.5);
    k.strike($("#s20-u0"), w("trust") - 0.1, 0.6);
    k.strike($("#s20-u1"), w("trust") + 0.4, 0.35);
    k.rise($("#s20-nt"), w("signature") - 0.05, { y: 8, dur: 0.4 });
    k.rise($("#s20-asks"), w("but") - 0.1, { y: 14, dur: 0.5 });
    k.strike($("#s20-u2"), w("row") - 0.1, 0.6);
    k.rise($("#s20-yours"), w("Whether") - 0.05, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("believes") - 0.1, vol: 0.18 }, { name: "pencil", at: ctx.word("trust") - 0.1, vol: 0.18 }, { name: "pencil", at: ctx.word("row") - 0.1, vol: 0.18 }, { name: "tick", at: ctx.word("Whether"), vol: 0.18 }];
  },
};
