// How tall will a browser let one element be? Asks for 391,316,711 px, the height DiffsHub
// counted for the Linux v6.0 to v7.0 change, and reads back what it got.
//   node lab/cap.mjs
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
import puppeteer from "puppeteer-core"; import { chrome, chromeFlags } from "../scripts/chrome.mjs";
const ask = 391_316_711;
const read = (n) => { document.body.innerHTML = `<div id=box style="height:900px;overflow:auto"><div id=x style="height:${n}px"></div></div>`; const box = document.getElementById("box"), x = document.getElementById("x"); box.scrollTop = 1e12; return { tall: x.getBoundingClientRect().height, scrollHeight: box.scrollHeight, lowest: box.scrollTop }; };
async function go(name, opts) {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), "cap-"));
  let b;
  try {
    b = await puppeteer.launch({ headless: true, userDataDir: prof, ...opts });
    const p = await b.newPage();
    const r = await p.evaluate(read, ask);
    console.log(`${name} (${await b.version()}): asked for ${ask.toLocaleString("en-US")} px, got ${r.tall.toLocaleString("en-US")} px; the furthest it scrolls is ${r.lowest.toLocaleString("en-US")} px`);
  } catch (e) { console.log(`${name}: not run, ${String(e.message).split("\n")[0].slice(0, 120)}`); }
  finally { await b?.close().catch(() => {}); fs.rmSync(prof, { recursive: true, force: true }); }
}
const bin = chrome();
await go("Chrome", { executablePath: bin, args: chromeFlags(bin) });
