#!/usr/bin/env node
// Writes what YouTube asks for when a film is uploaded, from the film's own files:
//
//   node scripts/youtube.mjs [id ...]        (no ids: every film of writings.json that has been rendered)
//
// out/<id>/youtube.txt holds the title, the description with its links and chapters, and the tags.
// Chapters are the frame names of src/film.mjs. YouTube wants the first at 0:00 and none under ten
// seconds, so a chapter card goes with the frame after it, and a short frame with the one before.
// An essay can be in the repository before its page is on quirq.xyz: its film then gets no "Read it"
// line, and the script says so. Run it again once the page is there.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { films } = JSON.parse(fs.readFileSync(path.join(ROOT, "writings.json"), "utf8"));
const MIN = 10; // seconds
const LIMIT = { title: 100, description: 5000, tags: 500 };

export function publish(id) {
  const text = fs.readFileSync(path.join(ROOT, id, "PUBLISH.md"), "utf8");
  const of = (key) => (new RegExp(`^${key}:\\s*(.+?)\\s*$`, "m").exec(text) || [])[1] || "";
  return { title: of("title"), description: of("description"), tags: of("tags") };
}

export async function chapters(id) {
  const { timing } = await import(pathToFileURL(path.join(ROOT, id, "src/film.mjs")).href);
  const { segs, total } = timing();
  const list = [];
  let card = null;
  for (const s of segs) {
    if (s.card) { card = s.start; continue; }
    const at = Math.round(card ?? s.start);
    card = null;
    if (list.length && at - list[list.length - 1].at < MIN) continue;
    list.push({ at, name: s.name });
  }
  // the last one must be ten seconds long too
  while (list.length > 1 && Math.floor(total) - list[list.length - 1].at < MIN) list.pop();
  return list;
}

const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

async function live(essay) {
  const res = await fetch(`https://www.quirq.xyz/${essay}/`, { method: "HEAD" }).catch(() => null);
  if (!res) console.warn(`  quirq.xyz did not answer: the link to ${essay} is not checked`);
  if (res?.status === 404) console.warn(`  quirq.xyz has no ${essay} yet: no "Read it" line`);
  return res?.status !== 404;
}

async function main() {
  const asked = process.argv.slice(2);
  const ready = (f) => fs.existsSync(path.join(ROOT, "out", f.id, `${f.id}-explainer.mp4`)) && fs.existsSync(path.join(ROOT, f.id, "PUBLISH.md"));
  let bad = 0;
  for (const f of films.filter((x) => (asked.length ? asked.includes(x.id) : ready(x)))) {
    const p = publish(f.id), list = await chapters(f.id);
    const essays = [];
    for (const e of f.essays) if (await live(e)) essays.push(e);
    const description = [
      p.description,
      "",
      ...essays.map((e) => `Read it: https://quirq.xyz/${e}/`),
      "More on quirq.xyz: https://quirq.xyz/",
      "The writings on GitHub: https://github.com/sharmasuraj0123/writings",
      `How this film was made: https://github.com/quirq-ai/project-films/tree/main/${f.id}`,
      "",
      "Chapters",
      ...list.map((c) => `${clock(c.at)} ${c.name}`),
    ].join("\n");
    const wrong = [];
    if (!p.title || p.title.length > LIMIT.title) wrong.push(`title ${p.title.length} characters`);
    if (!p.description || description.length > LIMIT.description) wrong.push(`description ${description.length} characters`);
    if (!p.tags || p.tags.length > LIMIT.tags) wrong.push(`tags ${p.tags.length} characters`);
    if (/[<>]/.test(p.title + description)) wrong.push("a < or >, which YouTube refuses");
    if (/[–—]/.test(p.title + description + p.tags)) wrong.push("a dash");
    if (list[0].at !== 0 || list.length < 3) wrong.push("chapters");
    fs.writeFileSync(path.join(ROOT, "out", f.id, "youtube.txt"), `TITLE\n${p.title}\n\nDESCRIPTION\n${description}\n\nTAGS\n${p.tags}\n`);
    console.log(`${f.id.padEnd(26)} title ${String(p.title.length).padStart(3)}  description ${String(description.length).padStart(4)}  chapters ${String(list.length).padStart(2)}${wrong.length ? `  WRONG: ${wrong.join(", ")}` : ""}`);
    if (wrong.length) bad++;
  }
  if (bad) process.exitCode = 1;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) await main();
