// The narrator: Kokoro-82M, run on this machine through `hyperframes tts`. No key, no account,
// nothing leaves the machine. The first run downloads the model and voice pack (about 350 MB) into
// ~/.cache/hyperframes/tts and sets up its Python runtime; later takes start in a few seconds.
//
//   node scripts/kokoro.mjs voices                          the English voices
//   node scripts/kokoro.mjs say <voice> "<text>" <out.mp3>  one take, finished like a film line
//   node scripts/kokoro.mjs audition "<line>" [voice ...]   one line in several voices, to pick by ear
//
// Every take is finished the same way: silence trimmed to a short pre roll and tail, resampled
// to 44.1 kHz, set to -23 LUFS (the reference film's narration level, true peak under -1.5 dB),
// and encoded as 192k MP3.

import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hf, pool, root } from "./hf.mjs";

export const TARGET_LUFS = -23;
const CEILING_DB = -1.5;
const PRE_ROLL = 0.03; // silence kept before the first word
const TAIL = 0.15; // and after the last

// Kokoro v1.0's English voices (the pack holds 54 in nine languages). `hyperframes tts --list`
// shows a curated twelve; it accepts any voice in the pack. Pick by ear, never by label.
export const VOICES = {
  bf_emma: "British, female",
  bf_isabella: "British, female",
  bf_lily: "British, female",
  bf_alice: "British, female",
  bm_george: "British, male",
  bm_fable: "British, male",
  bm_lewis: "British, male",
  bm_daniel: "British, male",
  af_heart: "American, female, Kokoro's default",
  af_bella: "American, female",
  af_nicole: "American, female",
  af_sarah: "American, female",
  af_aoede: "American, female",
  af_kore: "American, female",
  af_sky: "American, female",
  af_nova: "American, female",
  am_michael: "American, male",
  am_fenrir: "American, male",
  am_puck: "American, male",
  am_adam: "American, male",
};
const AUDITION = ["af_bella", "af_heart", "bf_emma", "bf_lily", "bm_george", "am_michael"];

const ff = (args) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { maxBuffer: 1 << 28 });
export const probe = (f) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" }).trim());

export function loudness(file) {
  const s = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "ebur128=peak=true", "-f", "null", "-"], { encoding: "utf8" }).stderr;
  return { I: Number(s.match(/Integrated loudness:\s+I:\s+(-?[\d.]+) LUFS/)?.[1]), peak: Number(s.match(/True peak:\s+Peak:\s+(-?[\d.]+) dBFS/)?.[1]) };
}

/** Speak `text` with a Kokoro voice into a finished MP3 at `out`. Returns its duration. */
export async function say(text, out, { voice = "af_bella", speed = 0.85 } = {}) {
  if (!text.trim()) throw new Error("nothing to say");
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "kokoro-"));
  try {
    const raw = path.join(tmp, "raw.wav");
    await hf(["tts", text, "--voice", voice, "--speed", String(speed), "--output", raw, "--json"]);
    const trimmed = path.join(tmp, "trimmed.wav");
    const trim = (keep) => `silenceremove=start_periods=1:start_threshold=-50dB:start_silence=${keep}`;
    ff(["-i", raw, "-af", [trim(PRE_ROLL), "areverse", trim(TAIL), "areverse", "aresample=44100"].join(","), "-ac", "1", trimmed]);
    const { I, peak } = loudness(trimmed);
    const gain = Math.min(TARGET_LUFS - I, CEILING_DB - peak);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    ff(["-i", trimmed, "-af", `volume=${gain.toFixed(2)}dB`, "-c:a", "libmp3lame", "-b:a", "192k", "-ar", "44100", "-ac", "1", out]);
    return probe(out);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const [cmd, ...rest] = process.argv.slice(2);
  try {
    if (cmd === "voices") {
      for (const [id, d] of Object.entries(VOICES)) console.log(`${id.padEnd(12)} ${d}`);
    } else if (cmd === "say") {
      const [voice, text, out] = rest;
      if (!voice || !text || !out) throw new Error('usage: node scripts/kokoro.mjs say <voice> "<text>" <out.mp3>');
      const { VOICE } = await import("../src/script.mjs");
      console.log(`${out}  ${(await say(text, out, { voice, speed: VOICE?.speed ?? 1 })).toFixed(2)}s`);
    } else if (cmd === "audition") {
      const [line, ...voices] = rest;
      if (!line) throw new Error('usage: node scripts/kokoro.mjs audition "<line>" [voice ...]');
      const { VOICE } = await import("../src/script.mjs");
      const dir = path.join(root, ".hyperframes/audition");
      const words = line.split(/\s+/).filter(Boolean).length;
      const picks = voices.length ? voices : AUDITION;
      // Two at a time: each take loads the model.
      await pool(picks, 2, async (v) => {
        const out = path.join(dir, `${v}.mp3`);
        const d = await say(line, out, { voice: v, speed: VOICE?.speed ?? 1 });
        console.log(`${v.padEnd(12)} ${d.toFixed(2)}s  ${(words / d).toFixed(2)} words/s  ${path.relative(root, out)}  ${VOICES[v] ?? ""}`);
      });
    } else {
      console.error("usage: node scripts/kokoro.mjs voices | say <voice> \"<text>\" <out.mp3> | audition \"<line>\" [voice ...]");
      process.exit(1);
    }
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
