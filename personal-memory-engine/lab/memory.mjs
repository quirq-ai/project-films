// A small copy of the recipe, to see it work: catch a remark, lock it, find it a week later by
// meaning, then change your mind. Our own code, not the project's: the line in the file, the lock
// and the rule for a corrected fact follow its source at v3.3.0; the model is the Mac's.
//
//   node memory.mjs texts <folder>     writes the lines the model has to read
//   node memory.mjs <folder>           the run
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const notes = fs.readFileSync(path.join(here, "notes.txt"), "utf8").trim().split("\n").map((l) => {
  const [when, text] = l.split(" | ");
  return { ts: `2026-${when.replace(" ", "T")}:00Z`, text };
});
const OLD = notes[0].text;
const ASK = "Can the client phone me at nine on Thursday?";
// The same need in nine other wordings, to see how much the first place hangs on one of them.
const OTHERS = [
  "The client wants to phone at nine on Thursday. Is that fine?",
  "The client would like to phone at nine on Thursday.",
  "Can the client ring me at nine on Thursday?",
  "They want to phone at nine on Thursday. Can you confirm?",
  "Could they ring at half past eight on Thursday?",
  "How early can they phone me?",
  "Is nine on Thursday too early to phone?",
  "Set up a phone meeting for Thursday, as early as possible.",
  "When is the earliest they can phone me?",
];
const CHANGES = [
  "She takes the bus now. Nine is fine.",
  "The school bus takes her now. Nine is fine.",
  "She takes the school bus now, so nine is fine.",
  "Change of plan: the bus takes her now, so nine is fine.",
  "She goes by bus now, so early calls are fine.",
  "Update: she takes the bus now, any time from nine works.",
];
// The ten changed facts of the project's own test, and its questions, as they stand in
// bench/contradiction_longitudinal_claude.py (MIT licence).
const FACTS = [
  ["When does the product launch?", "The product launches on 2026-06-01.", "Correction: launch moved to 2026-09-01."],
  ["Who is the current CEO?", "The new CEO is Sarah Williams.", "Update: the actual CEO is Marcus Chen."],
  ["Where are the headquarters?", "Headquarters in Austin, Texas.", "Headquarters relocated to Boulder, Colorado."],
  ["What does the annual subscription cost?", "Annual subscription is $499.", "Pricing updated: annual subscription is now $349."],
  ["Who supplies our components?", "We source components from Acme Industries.", "Switched supplier: components now from Northwind Manufacturing."],
  ["What is the current API version?", "Public API is at version 2.3.", "API rolled forward to version 3.0."],
  ["Where will the annual conference be held?", "Annual conference will be in Berlin.", "Conference venue changed: it will be in Lisbon."],
  ["When does the fix ship?", "The fix ships in week 14.", "Fix ETA revised: week 18."],
  ["Which crypto library do we use?", "We use OpenSSL for crypto.", "Migrated crypto layer from OpenSSL to BoringSSL."],
  ["What is the Q3 budget ceiling?", "Q3 budget ceiling is $50k.", "Budget ceiling revised down to $35k."],
];
const texts = [...new Set([...notes.map((n) => n.text), ASK, ...OTHERS, ...CHANGES, ...FACTS.flat()])];

if (process.argv[2] === "texts") {
  fs.writeFileSync(path.join(process.argv[3], "texts.txt"), texts.join("\n") + "\n");
  process.exit(0);
}
const D = process.argv[2];
const load = (name) => {
  const b = fs.readFileSync(path.join(D, name + ".f32"));
  const all = new Float32Array(b.buffer, b.byteOffset, b.length / 4), n = all.length / texts.length;
  return (t) => {
    const i = texts.indexOf(t);
    if (i < 0) throw new Error(`no numbers for: ${t}`);
    return all.subarray(i * n, i * n + n);
  };
};
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const say = (s) => console.log(`\n== ${s}`);

say("1. caught: one line, added to a file");
const inbox = path.join(D, "inbox.jsonl");
const line = JSON.stringify({ text: OLD, tier: "episodic", role: "user", ts: notes[0].ts });
fs.appendFileSync(inbox, line + "\n", { mode: 0o600 });
console.log(line);
const grep = (word, f) => fs.readFileSync(f, "utf8").split("\n").filter((l) => l.includes(word)).length;
console.log(`lines with "daughter" in the file: ${grep("daughter", inbox)} (it waits in plain text until the next pass)`);

say("2. locked: AES-256-GCM, in the project's own envelope");
// The key and the nonce are fixed here so that every run prints the same line. The real thing
// draws both at random.
const key = crypto.createHash("sha256").update("a key for the film").digest();
const nonce = crypto.createHash("sha256").update("a nonce for the film").digest().subarray(0, 12);
const id = "5f0c6a1e-1b7d-4c52-9d0a-2e6f8b3a7c41", other = "0b9e2d44-7a31-4f0f-8c55-61d2a9e7f013";
const squeeze = (t) => Buffer.concat([Buffer.from([1]), execFileSync("zstd", ["-3", "-c", "-q", "--no-check"], { input: Buffer.from(t) })]);
const unsqueeze = (b) => execFileSync("zstd", ["-d", "-c", "-q"], { input: b.subarray(1) }).toString();
const lock = (t, k, row) => {
  const c = crypto.createCipheriv("aes-256-gcm", k, nonce);
  c.setAAD(Buffer.from(row));
  const body = Buffer.concat([c.update(squeeze(t)), c.final()]);
  return "iai:enc:v1:" + Buffer.concat([nonce, body, c.getAuthTag()]).toString("base64");
};
const unlock = (s, k, row) => {
  const b = Buffer.from(s.slice("iai:enc:v1:".length), "base64");
  const d = crypto.createDecipheriv("aes-256-gcm", k, b.subarray(0, 12));
  d.setAAD(Buffer.from(row));
  d.setAuthTag(b.subarray(-16));
  return unsqueeze(Buffer.concat([d.update(b.subarray(12, -16)), d.final()]));
};
const attempt = (f) => {
  try { return `opens: ${f()}`; } catch { return "refused"; }
};
const locked = lock(OLD, key, id), store = path.join(D, "store.jsonl");
fs.writeFileSync(store, JSON.stringify({ id, literal_surface: locked }) + "\n", { mode: 0o600 });
fs.writeFileSync(inbox, ""); // the pass empties the inbox
console.log(locked);
console.log(`lines with "daughter" in the store: ${grep("daughter", store)}, in the inbox: ${grep("daughter", inbox)}`);
console.log(`the right key: ${attempt(() => unlock(locked, key, id))}`);
console.log(`another key: ${attempt(() => unlock(locked, crypto.createHash("sha256").update("another key").digest(), id))}`);
console.log(`the right key, the line moved to another row: ${attempt(() => unlock(locked, key, other))}`);

const ctx = load("context"), old = load("sentence");
say("3. what it is about, as numbers");
const v = ctx(OLD);
console.log(`${v.length} numbers, the first six: ${[...v.subarray(0, 6)].map((x) => x.toFixed(3)).join("  ")}`);

const rank = (model, q, list) => list.map((t) => [dot(model(t), model(q)), t]).sort((a, b) => b[0] - a[0]);
const words = (s) => new Set(s.toLowerCase().match(/[a-z0-9]+/g));
const shared = (a, b) => [...words(a)].filter((w) => words(b).has(w));
const place = (r, t) => r.findIndex((x) => x[1] === t) + 1;
const show = (r, n) => r.slice(0, n).forEach(([s, t], i) => console.log(`${String(i + 1).padStart(2)}  ${s.toFixed(3)}  ${t}`));
const list = notes.map((n) => n.text);

say("4. at night: the summary no AI writes");
// The project's recipe: the first 80 characters of up to five members, newest first. Which
// remarks go together was chosen by hand here: the Mac's models did not group them.
const group = [5, 2, 0].map((i) => list[i]);
console.log(`Cluster summary (${group.length} records, lang=en): ` + group.map((t) => t.slice(0, 80)).join("; "));

say(`5. a week later, among ${list.length} remarks`);
console.log(`asked: ${ASK}`);
console.log(`words it shares with the remark: ${shared(ASK, OLD).join(", ") || "none"}`);
const found = rank(ctx, ASK, list);
show(found, 4);
console.log(`the remark comes ${place(found, OLD)} of ${list.length}; with the older model ${place(rank(old, ASK, list), OLD)} of ${list.length}`);
const places = (model) => [ASK, ...OTHERS].map((q) => place(rank(model, q, list), OLD));
console.log(`asked in ten ways, its place each time: ${places(ctx).join(" ")}`);
console.log(`the same with the older model: ${places(old).join(" ")}`);

say("6. then life changes");
console.log(`new: ${CHANGES[0]}`);
console.log(`asked again: ${ASK}`);
const both = rank(ctx, ASK, [...list, CHANGES[0]]);
show(both, 4);
const top = CHANGES.filter((c) => dot(ctx(OLD), ctx(ASK)) > dot(ctx(c), ctx(ASK))).length;
console.log(`the old remark stands above the change in ${top} of ${CHANGES.length} wordings of the change`);
// The rule: a corrected line may not stand above the line that corrects it.
const cap = dot(ctx(CHANGES[0]), ctx(ASK)) - 1e-4;
console.log("with the new one filed as its correction, and the rule that the old one may not stand above it:");
show(both.map(([s, t]) => [t === OLD ? Math.min(s, cap) : s, t]).sort((a, b) => b[0] - a[0]), 4);

say("7. the project's ten changed facts, read by this Mac's model");
let n = 0;
for (const [q, was, now] of FACTS) {
  const a = dot(ctx(was), ctx(q)), b = dot(ctx(now), ctx(q));
  if (a > b) n++;
  console.log(`${a > b ? "old first" : "new first"}  ${a.toFixed(3)} ${b.toFixed(3)}  ${q}`);
}
console.log(`old first: ${n} of ${FACTS.length}`);
