// 02 · Follow the forty. The picture goes straight on from 01. A ruler is laid along your line and
// counts its characters: forty, and what hangs over. Then the two names take the terminal's place,
// each with the plain words for what it is, and a ring is drawn round the forty in the file, which
// the film will follow.

import { act } from "./_act.mjs";
import { CHAR, charX, file, lineY, RULE, ruler, sameAsBefore, stageCss, STRIP, strip, wideCss, wideTerm } from "./_stage.mjs";

const X40 = CHAR(40), END = CHAR(85), Y5 = lineY(6);
export default {
  id: "02",
  css: `${stageCss("#s02")}${wideCss("#s02")}
#s02 .who { position: absolute; top: 226px; width: 500px; }
#s02 .who .r { height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s02 .who .l { margin-top: 18px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s02 .who .b { display: block; margin-top: 20px; font: var(--display-w) 150px/1 var(--display); color: var(--ink); opacity: 1; white-space: nowrap; }
#s02 .who .w { margin-top: 14px; font: italic var(--serif-w) 37px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 #s02-a { left: 740px; width: 480px; } #s02 #s02-b { left: 1290px; width: 510px; }
#s02 .over { position: absolute; left: ${X40 + 3}px; top: ${STRIP.y + 2}px; width: ${END - X40 - 3}px; height: ${STRIP.h - 4}px; background: repeating-linear-gradient(135deg, color-mix(in oklab, var(--link) 34%, transparent) 0 1.6px, transparent 1.6px 12px); transform-origin: 0 50%; }
#s02 .n40 { left: ${X40 - 100}px; width: 200px; text-align: center; top: 776px; font-size: 92px; color: var(--link); }
#s02 #s02-m { left: ${X40 + 66}px; top: 812px; color: var(--link); }
#s02 #s02-n { left: ${STRIP.x + 4}px; top: 612px; }
`,
  html(ctx) {
    const p = 'pathLength="100"';
    return `${file("s02")}
${wideTerm("s02")}${sameAsBefore("s02")}
<div class="who" id="s02-a"><div class="r"></div><div class="l" data-layout-allow-overlap>THE FILE IS WRITTEN IN</div><span class="b">TOML</span><div class="w">a format for settings</div></div>
<div class="who" id="s02-b"><div class="r"></div><div class="l" data-layout-allow-overlap>THE PROGRAM IS CALLED</div><span class="b">Black</span><div class="w">a formatter for Python code</div></div>
<div class="mono-l" id="s02-n">YOUR CODE, week.py</div>
${ruler("s02")}${strip("s02")}<div class="same-u" id="s02-u"></div><div class="over" id="s02-over"></div>
<div class="big n40" id="s02-40">40</div><div class="mono-l" id="s02-m">CHARACTERS, AT MOST</div>
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} id="s02-cut" d="M${X40} ${RULE.y + 24}V${STRIP.y + STRIP.h + 14}"/><ellipse ${p} id="s02-ring" cx="${charX(15)}" cy="${Y5}" rx="32" ry="24"/></svg>`;
  },
  motion: act(({ S, w, tw, show, gone, rise, lit, line }) => {
    // what 01 left standing
    gone("#s02-why, #s02-same, #s02-u", S + 0.05, 0.35);
    tw("#s02-n", { y: 36 }, { y: 0 }, S + 0.15, 0.5, "power3.out");
    gone("#s02-term", w("You", 1) - 0.2, 0.4);
    tw("#s02-rule", { opacity: 0, y: -18 }, { opacity: 1, y: 0 }, S + 0.15, 0.6, "power3.out");
    // at most forty characters, and what is over
    line("#s02-cut", w("most") - 0.1, 0.45);
    rise("#s02-40", w("forty") - 0.12, 16, 0.5);
    rise("#s02-m", w("characters") - 0.1, 10, 0.45);
    tw("#s02-over", { scaleX: 0 }, { scaleX: 1 }, w("characters") + 0.25, 0.8, "power2.inOut");
    // the two names
    for (const [a, b, at] of [["#s02-a", "TOML", w("write")], ["#s02-b", "Black", w("for")]]) {
      tw(a + " .r", { scaleX: 0 }, { scaleX: 1 }, at - 0.05, 0.7, "expo.inOut");
      show(a + " .l", at + 0.2, 0.35);
      rise(a + " .b", w(b) - 0.1, 24, 0.55);
      rise(a + " .w", w(b) + 0.35, 12, 0.5);
    }
    lit(5, w("write") - 0.05, w("follow") - 0.2);
    lit(6, w("write") + 0.1);
    // let's follow that forty
    line("#s02-ring", w("that", 1) - 0.15, 0.55);
    tw("#s02-a, #s02-b, #s02-over, #s02-m", { opacity: 1 }, { opacity: 0.42 }, w("follow") - 0.1, 0.5, "none");
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.15, vol: 0.14 },
      { name: "pencil", at: ctx.word("most") - 0.05, vol: 0.14 },
      { name: "tick", at: ctx.word("TOML"), vol: 0.14 },
      { name: "tick", at: ctx.word("Black"), vol: 0.14 },
      { name: "pencil", at: ctx.word("that", 1) - 0.1, vol: 0.2 },
    ];
  },
};
