// 11 · One command (night). FIG. 7: the setup script itself, typeset from setup.ps1 at the
// pinned commit: lines 26 to 38 (the pinned release URLs and their SHA-256 hashes) and 53 to 57
// (the check). The command is README.md:13 (and setup.ps1:13). On "pins" the three pinned
// versions are marked, on "SHA-256" the three hashes and the Get-FileHash call, on "refuses" the
// delete and the throw. Nothing is altered; the gap between 38 and 53 is marked.

const ROWS = [
  [26, "$packages = @{"],
  [27, "    Godot = @{"],
  [28, "        Url    = \"https://github.com/godotengine/godot/releases/download/4.7.2-stable/Godot_v4.7.2-stable_win64.exe.zip\""],
  [29, "        Sha256 = \"731980f9608d61333e5baf54a2ef17210acc7a538446c0cb9969f002aca1e953\""],
  [30, "    }"],
  [31, "    Terrain3D = @{"],
  [32, "        Url    = \"https://github.com/TokisanGames/Terrain3D/releases/download/v1.1.0-stable/Terrain3D_v1.1.0-stable.zip\""],
  [33, "        Sha256 = \"51b78bc758f5759cbc8eaaab14e5cf4e8661717e265fdd760f5abf945f15b243\""],
  [34, "    }"],
  [35, "    Effekseer = @{"],
  [36, "        Url    = \"https://github.com/effekseer/EffekseerForGodot4/releases/download/1.80.5.1/EffekseerForGodot4-180_5_1.zip\""],
  [37, "        Sha256 = \"1a4987f748156b4707659e9b96b9e28dad42614e2862dc63ec0da8408e089cb6\""],
  [38, "    }"],
  [0, ""],
  [53, "        $hash = (Get-FileHash $file -Algorithm SHA256).Hash"],
  [54, "        if ($hash -ine $p.Sha256) {"],
  [55, "            Remove-Item $file -Force"],
  [56, "            throw \"Checksum mismatch for $name (got $hash). Refusing to install.\""],
  [57, "        }"],
];

// what each word marks: [id, line, the exact text in that line]
const MARKS = [
  ["p1", 28, "4.7.2-stable"], ["p2", 32, "v1.1.0-stable"], ["p3", 36, "1.80.5.1"],
  ["h1", 29, "731980f9608d61333e5baf54a2ef17210acc7a538446c0cb9969f002aca1e953"],
  ["h2", 33, "51b78bc758f5759cbc8eaaab14e5cf4e8661717e265fdd760f5abf945f15b243"],
  ["h3", 37, "1a4987f748156b4707659e9b96b9e28dad42614e2862dc63ec0da8408e089cb6"],
  ["h4", 53, "Get-FileHash $file -Algorithm SHA256"],
  ["r1", 55, "Remove-Item $file -Force"], ["r2", 56, "Refusing to install."],
];
const PX = 120, PY = 282, PW = 1690, HEAD = 44, LH = 25, CODE_Y = PY + HEAD + 12;
const rowY = (n) => CODE_Y + ROWS.findIndex((r) => r[0] === n) * LH;

export default {
  id: "11",
  css: `
#s11 .cmd { position: absolute; left: ${PX}px; top: 204px; display: flex; align-items: center; gap: 16px; padding: 14px 30px 14px 22px; border: 2px solid var(--link); border-radius: 14px; background: var(--surface); box-shadow: 0 18px 40px -24px rgba(0, 0, 0, 0.5); white-space: nowrap; }
#s11 .cmd svg { width: 26px; height: 26px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s11 .cmd .t { font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--ink); min-width: 784px; }
#s11 .cmdcap { position: absolute; left: ${PX + 1010}px; top: 226px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s11 .panel { position: absolute; left: ${PX}px; top: ${PY}px; width: ${PW}px; height: ${HEAD + 12 + ROWS.length * LH + 16}px; background: var(--surface); outline: 1.5px solid var(--line); outline-offset: 10px; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08), 0 40px 80px -30px rgba(0, 0, 0, 0.45); }
#s11 .head { position: absolute; left: 0; right: 0; top: 0; height: ${HEAD}px; border-bottom: 1.5px solid var(--line); display: flex; align-items: center; gap: 22px; padding: 0 28px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s11 .head b { font-weight: 500; color: var(--ink2); letter-spacing: 2px; }
#s11 .row { position: absolute; left: 28px; height: ${LH}px; display: flex; gap: 24px; font: 400 17px/${LH}px "JetBrains Mono", monospace; white-space: pre; }
#s11 .row .n { width: 40px; text-align: right; color: var(--muted); opacity: 0.8; }
#s11 .row .c { color: var(--ink2); }
#s11 .row.gap .n { color: var(--muted); }
#s11 .hl { position: relative; color: var(--ink); }
#s11 .hl i { position: absolute; left: -5px; right: -5px; top: 1px; bottom: 1px; border: 2px solid var(--link); border-radius: 6px; background: color-mix(in oklab, var(--link) 14%, transparent); transform-origin: 0 50%; }
#s11 .callout-label { position: absolute; font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const esc = ctx.esc;
    const rows = ROWS.map(([n, t], i) => {
      const y = HEAD + 12 + i * LH;
      if (!n) return `<div class="row gap" style="top:${y}px"><span class="n">⋮</span><span class="c"></span></div>`;
      let h = esc(t);
      for (const [id, line, sub] of MARKS) if (line === n) h = h.replace(esc(sub), `<span class="hl" id="s11-${id}"><i></i>${esc(sub)}</span>`);
      return `<div class="row" style="top:${y}px"><span class="n">${n}</span><span class="c">${h}</span></div>`;
    }).join("");
    const term = `<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M6.5 9.5l3 2.5-3 2.5M12 15h5"/></svg>`;
    // labels sit right of the longest marked lines, and right of the throw
    const lx = PX + 28 + 40 + 24 + 124 * 10.2 + 36;
    return `${ctx.fig(ctx.seg.fig, "SETUP · THE SCRIPT, AS WRITTEN")}
<div class="cmd" id="s11-cmd">${term}<span class="t" id="s11-cmdt">powershell -ExecutionPolicy Bypass -File .\\setup.ps1</span></div>
<div class="cmdcap" id="s11-cmdcap">README.md · WINDOWS</div>
<div class="panel" id="s11-panel"><div class="head"><b>setup.ps1</b><span>LINES 26 TO 38 · 53 TO 57</span></div>${rows}</div>
<div class="callout-label" id="s11-t1" style="left:${Math.round(lx)}px;top:${rowY(28) - 8}px">pinned releases</div>
<div class="callout-label" id="s11-t2" style="left:${Math.round(lx)}px;top:${rowY(33) - 8}px">a SHA-256 for each</div>
<div class="callout-label" id="s11-t3" style="left:${Math.round(PX + 28 + 40 + 24 + 81 * 10.2 + 36)}px;top:${rowY(56) - 8}px">a mismatch: deleted, refused</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const W = (w, n = 0) => k.word(seg, w, n);
    k.rise($("s11-cmd"), W("Setup") - 0.2, { y: 14, dur: 0.6 });
    k.typeOn($("s11-cmdt"), W("one") - 0.05, 1.1);
    k.fade($("s11-cmdcap"), W("PowerShell"), 0.5);
    k.rise($("s11-panel"), W("command") - 0.25, { y: 24, dur: 0.8 });
    const mark = (ids, t, stagger = 0.12) => ids.forEach((id, i) => tl.fromTo(`#s11-${id} i`, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.4, ease: "power2.out" }, t + i * stagger));
    const pins = W("pins");
    mark(["p1", "p2", "p3"], pins - 0.1);
    k.rise($("s11-t1"), pins + 0.3, { y: 8, dur: 0.5 });
    const sha = W("SHA-256");
    mark(["h1", "h2", "h3"], sha - 0.15, 0.14);
    mark(["h4"], W("each") - 0.1);
    k.rise($("s11-t2"), sha + 0.35, { y: 8, dur: 0.5 });
    const ref = W("refuses");
    mark(["r1", "r2"], ref - 0.15, 0.3);
    k.rise($("s11-t3"), ref + 0.5, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("one") - 0.05, vol: 0.16 },
      { name: "lock", at: ctx.word("refuses") + 0.2, vol: 0.16 },
    ];
  },
};
