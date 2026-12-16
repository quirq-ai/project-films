// What does it cost to put every line on a page, and what does it cost to count them instead?
// A local page with made-up lines, in the headless Chrome already on this Mac. Nothing here is
// DiffsHub's code: it is the idea with everything else taken away.
//
//   node lab/draw.mjs [--rows 10000,100000,1000000] [--runs 3]
//
// For each size it opens a new browser and measures three pages:
//   all      every line is one element, 20 px tall, with its text: the plainest page there is
//   skipped  the same, but in blocks of 1,000 the browser may skip while they are out of sight
//            (CSS content-visibility: auto), the browser's own help for long pages
//   counted  the lines are kept as text and a height; only the ones on the screen are elements
// Time is from the start of the build to the frame in which the result is on the screen. Memory
// is what the page's process uses, from ps, after a collection.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { chrome, chromeFlags } from "../scripts/chrome.mjs";

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args.splice(i, 2)[1] : d; };
const sizes = opt("rows", "10000,100000,1000000").split(",").map(Number);
const runs = Number(opt("runs", "3"));
const kinds = opt("kinds", "all,skipped,counted").split(",");
const bin = chrome();

const html = `<!doctype html><meta charset=utf-8><style>
body{margin:0;font:13px/20px monospace}#box{height:1000px;overflow:auto;overflow-anchor:none}
.r{height:20px;white-space:pre}
.b{content-visibility:auto;contain-intrinsic-size:auto 20000px}.v{position:relative}.v .r{position:absolute;left:0;right:0}
</style><div id=box></div><script>
const words=["int","return","struct","if","else","static","void","unsigned","const","goto"];
const text=(i)=>"\\t"+words[i%10]+" item_"+i+" = compute("+(i*7%1000)+", base);";
const shown=()=>new Promise(r=>requestAnimationFrame(()=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0)}));
const row=(i,t)=>{const r=document.createElement("div");r.className="r";r.textContent=t;return r};
async function build(kind,N){
  const box=document.getElementById("box");const lines=new Array(N);for(let i=0;i<N;i++)lines[i]=text(i);
  await shown();const t0=performance.now();
  if(kind==="all"){const f=document.createDocumentFragment();for(let i=0;i<N;i++)f.append(row(i,lines[i]));box.append(f)}
  if(kind==="skipped"){const f=document.createDocumentFragment();for(let i=0;i<N;i+=1000){const b=document.createElement("div");b.className="b";for(let j=i;j<Math.min(N,i+1000);j++)b.append(row(j,lines[j]));f.append(b)}box.append(f)}
  if(kind==="counted"){const v=document.createElement("div");v.className="v";v.style.height=Math.min(N*20,12e6)+"px";box.append(v);const top=0,first=Math.floor(top/20),last=Math.min(N,first+Math.ceil(1000/20)+20);for(let i=first;i<last;i++){const r=row(i,lines[i]);r.style.top=i*20+"px";v.append(r)}}
  box.scrollHeight;await shown();const ms=performance.now()-t0;window.keep=lines;
  return{ms,elements:document.querySelectorAll("*").length,height:box.scrollHeight};
}
</script>`;
const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "draw-")), "page.html");
fs.writeFileSync(file, html);

const med = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
async function once(kind, N) {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), "draw-p-"));
  const b = await puppeteer.launch({ executablePath: bin, headless: true, userDataDir: prof, protocolTimeout: 600000, args: [...chromeFlags(bin), "--js-flags=--expose-gc"] });
  try {
    const p = await b.newPage();
    await p.setViewport({ width: 1600, height: 1000 });
    await p.goto(`file://${file}`);
    const r = await p.evaluate((k, n) => build(k, n), kind, N);
    await p.evaluate(() => { globalThis.gc?.(); });
    await new Promise((s) => setTimeout(s, 500));
    const sys = await (await b.target().createCDPSession()).send("SystemInfo.getProcessInfo");
    const rss = Math.max(...sys.processInfo.filter((x) => x.type === "renderer").map((x) => Number(execFileSync("ps", ["-o", "rss=", "-p", String(x.id)], { encoding: "utf8" }).trim() || 0)));
    return { ...r, mb: rss / 1024 };
  } finally {
    await b.close();
    fs.rmSync(prof, { recursive: true, force: true });
  }
}
console.log(`local page, 1600 x 1000, ${execFileSync(bin, ["--version"], { encoding: "utf8" }).trim()}, ${os.cpus()[0].model}, ${Math.round(os.totalmem() / 2 ** 30)} GB`);
console.log(`load average at the start: ${os.loadavg().map((x) => x.toFixed(0)).join(", ")}; median of ${runs} (least to most)`);
for (const N of sizes) for (const kind of kinds) {
  const got = [];
  for (let i = 0; i < runs; i++) { try { got.push(await once(kind, N)); } catch (e) { console.log(`${kind} ${N}: failed, ${String(e.message).slice(0, 100)}`); break; } }
  if (!got.length) continue;
  const ms = got.map((g) => g.ms), mb = got.map((g) => g.mb);
  console.log(`${String(N).padStart(9)} lines, ${kind.padEnd(8)} ${String(got[0].elements).padStart(9)} elements | ${med(ms).toFixed(0)} ms to the screen (${Math.min(...ms).toFixed(0)} to ${Math.max(...ms).toFixed(0)}) | page process ${med(mb).toFixed(0)} MB (${Math.min(...mb).toFixed(0)} to ${Math.max(...mb).toFixed(0)}) | scroll height ${got[0].height}`);
}
