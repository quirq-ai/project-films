// Renders the narration on this machine: Kokoro speaks each line (VOICE in src/script.mjs), the
// local transcriber hears it back, and the heard words give the word timings.
//
//   node scripts/voice.mjs            every line whose text, respelling or voice changed
//   node scripts/voice.mjs 05 07      only these frames
//
// Writes assets/audio/vo/<id>.mp3 and assets/audio/vo/meta.json:
//   { [id]: { text, said, voice, file, duration, words: [{ text, start, end }], heard } }
// `heard` is the transcript, which scripts/stt-check.mjs reads.

import fs from "node:fs";
import path from "node:path";
import { LINES, VOICE, spoken } from "../src/script.mjs";
import { pool, root } from "./hf.mjs";
import { say } from "./kokoro.mjs";
import { timings, transcribe } from "./hear.mjs";

const dir = path.join(root, "assets/audio/vo");
const metaFile = path.join(dir, "meta.json");
fs.mkdirSync(dir, { recursive: true });
const meta = fs.existsSync(metaFile) ? JSON.parse(fs.readFileSync(metaFile, "utf8")) : {};
const ids = Object.keys(LINES);
const only = process.argv.slice(2);
const voiceKey = `${VOICE.id}@${VOICE.speed}`;
const stale = (id) => meta[id]?.text !== LINES[id] || meta[id]?.said !== spoken(LINES[id]) || meta[id]?.voice !== voiceKey || !fs.existsSync(path.join(root, meta[id].file));
const todo = ids.filter((id) => (only.length ? only.includes(id) : stale(id)));

// Timings come back for the spoken words ("read me"); fold them onto the written ones
// ("README") so captions and scene cues use the words on screen.
function written(text, said) {
  const out = [];
  let k = 0;
  for (const w of text.split(/\s+/).filter(Boolean)) {
    const n = spoken(w).split(/\s+/).filter(Boolean).length;
    const part = said.slice(k, k + n);
    k += n;
    if (part.length) out.push({ text: w, start: part[0].start, end: part[part.length - 1].end });
  }
  if (k !== said.length) console.warn(`word count mismatch (${k} vs ${said.length}) in: ${text.slice(0, 40)}`);
  return out;
}

// Two lines at a time: each take loads the voice model, then the ear.
await pool(todo, 2, async (id) => {
  const file = path.join(dir, `${id}.mp3`);
  const said = spoken(LINES[id]);
  const duration = await say(said, file, { voice: VOICE.id, speed: VOICE.speed });
  const heard = await transcribe(file);
  meta[id] = {
    text: LINES[id],
    said,
    voice: voiceKey,
    file: `assets/audio/vo/${id}.mp3`,
    duration: +duration.toFixed(3),
    words: written(LINES[id], timings(said, heard.words, duration)),
    heard: heard.text,
  };
  console.log(`${id}  ${duration.toFixed(2)}s  ${LINES[id].slice(0, 60)}`);
});
for (const id of Object.keys(meta)) if (!(id in LINES)) delete meta[id];
fs.writeFileSync(metaFile, JSON.stringify(meta, null, 2) + "\n");
const total = ids.reduce((a, id) => a + (meta[id]?.duration ?? 0), 0);
const words = ids.reduce((a, id) => a + LINES[id].split(/\s+/).filter(Boolean).length, 0);
console.log(`narration: ${ids.length} lines, ${total.toFixed(1)}s of speech, ${(words / total).toFixed(2)} words/s (${VOICE.id} at ${VOICE.speed})`);
