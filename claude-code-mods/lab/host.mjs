// A STAND-IN, NOT CLAUDE CODE. A small host of ours that runs mod files written in the
// documented shape, so the film can show one command going through one hook with real git
// underneath. Every rule below is from the public docs as they stood on 16 Dec 2026:
//   code.claude.com/docs/en/plugins/mods/events
//     "How a hook handles an event", "The order mods run in", "Handle a hook that fails"
//   code.claude.com/docs/en/plugins/mods/api
//     "Send and receive messages between sessions"
// What it does not have: a model, a permission check, settings hooks, the built-in guard,
// drawing, the real time limit. It must never be shown as Claude Code.
import { execFile } from "node:child_process";

const freeze = (o) => (o && typeof o === "object" && !Object.isFrozen(o) ? (Object.freeze(o), Object.values(o).forEach(freeze), o) : o);
const copy = (o) => freeze(structuredClone(o));

/** The documented matcher: every named field must fit (a value, a list of values, or a pattern). */
function fits(want, have) {
  if (want instanceof RegExp) return typeof have === "string" && want.test(have);
  if (Array.isArray(want)) return want.some((w) => fits(w, have));
  if (want && typeof want === "object") return !!have && Object.entries(want).every(([k, w]) => fits(w, have[k]));
  return want === have;
}

export function run(argv, { cwd, env } = {}) {
  return new Promise((done) =>
    execFile(argv[0], argv.slice(1), { cwd, env }, (err, stdout, stderr) =>
      done({ exitCode: err ? (err.code ?? 1) : 0, stdout, stderr })));
}

export class Host {
  constructor({ name, cwd, env, limitMs = 10_000 }) {
    Object.assign(this, { name, cwd, env, limitMs, hooks: [], log: [], inbox: [] });
    // the few calls of the mods API that the lab's mods use
    this.$ = {
      process: { run: (argv) => run(argv, { cwd: this.cwd, env: this.env }) },
      ui: { log: (text) => void this.log.push(text) },
    };
  }

  /** Load a mod: call the register() it exports, once. */
  load(register, name) {
    register((event, a, b) => {
      const hook = { event, name, match: b ? a : null, fn: b ?? a, rescue: null };
      this.hooks.push(hook);
      return { catch: (fn) => void (hook.rescue = fn) };
    });
    return this;
  }

  /** Raise an event: the hooks in order, the first outermost, then `core` at the bottom. */
  raise(event, e, core) {
    const chain = this.hooks.filter((h) => h.event === event);
    const step = async (i, ev) => {
      if (i === chain.length) return core(ev);
      const h = chain[i];
      if (h.match && !fits(h.match, ev)) return step(i + 1, ev);
      let called = false, answer;
      const next = (given) => { called = true; answer = step(i + 1, copy(given)); return answer; };
      Object.defineProperty(next, "called", { get: () => called });
      try {
        return this.check(event, await this.limit(h.fn(this.$, ev, next)));
      } catch (err) {
        const kind = err.kind ?? "throw";
        if (h.rescue) {
          // the handler's next replays the answer the hook already got, and runs nothing twice
          const replay = (given) => (called ? answer : step(i + 1, copy(given)));
          Object.defineProperty(replay, "called", { get: () => called });
          replay.error = { kind, message: err.message };
          return h.rescue(this.$, ev, replay);
        }
        this.log.push(`${h.name}: ${event} hook skipped: ${kind === "throw" ? "threw " : ""}${err}`);
        return called ? answer : step(i + 1, ev); // skipped: what is beneath runs in its place
      }
    };
    return step(0, copy(e));
  }

  limit(work) {
    let t;
    const late = new Promise((_, no) => { t = setTimeout(() => no(Object.assign(new Error("over its time"), { kind: "timeout" })), this.limitMs); });
    return Promise.race([work, late]).finally(() => clearTimeout(t));
  }

  check(event, r) {
    if (!r || typeof r !== "object") throw new Error("returned the wrong shape");
    return r;
  }

  /** The session asks for one shell command. `ran` lists what really reached the shell. */
  async bash(command) {
    const ran = [];
    const result = await this.raise("tool.call", { tool: "Bash", command }, async (e) => {
      ran.push(e.command);
      const r = await run(["sh", "-c", e.command], { cwd: this.cwd, env: this.env });
      return { text: (r.stdout + r.stderr).trim(), ...(r.exitCode ? { isError: true } : {}) };
    });
    return { ran, ...result };
  }

  /** The session writes to another one on the same machine. */
  send(to, text) {
    return this.raise("session.send", { to: to.name, text, origin: { kind: "model" } }, async (e) => {
      await to.raise("session.receive", { text: e.text, origin: { kind: "peer" } }, async (got) => {
        to.inbox.push(got.text);
        return { text: got.text };
      });
      return { isDelivered: true };
    });
  }
}
