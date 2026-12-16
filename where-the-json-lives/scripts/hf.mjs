// Runs the pinned HyperFrames CLI (node_modules/.bin/hyperframes, else npx hyperframes@0.8.111)
// with telemetry off. The voice (`tts`, Kokoro-82M) and the ear (`transcribe`, Parakeet or
// whisper.cpp) both run on this machine: no key, no account, nothing uploaded.

import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PIN = "hyperframes@0.8.111";
const local = path.join(root, "node_modules/.bin/hyperframes");
const env = { ...process.env, HYPERFRAMES_NO_TELEMETRY: "1", DO_NOT_TRACK: "1", NODE_NO_WARNINGS: "1" };

/** Run `hyperframes <args>` and return the JSON object it prints with --json. */
export function hf(args, { timeout = 10 * 60_000 } = {}) {
  const [cmd, argv] = fs.existsSync(local) ? [local, args] : ["npx", ["--yes", PIN, ...args]];
  return new Promise((resolve, reject) => {
    execFile(cmd, argv, { env, timeout, maxBuffer: 1 << 26 }, (err, stdout, stderr) => {
      const json = stdout
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => l.startsWith("{") || l.startsWith("["))
        .pop();
      if (err || !json) return reject(new Error(`hyperframes ${args[0]} failed: ${(stderr || stdout || err?.message || "").trim().slice(-600)}`));
      const out = JSON.parse(json);
      if (out && out.ok === false) return reject(new Error(`hyperframes ${args[0]}: ${out.error ?? json}`));
      resolve(out);
    });
  });
}

/** Run at most n tasks at once. */
export async function pool(items, n, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i], i);
      }
    }),
  );
  return out;
}
