// The ten harnesses, in the one order the film ever shows them: alphabetical. Every number is in
// FACTS.md (frames 06, 07, 11 and 14). Names all take the same size and colour; what differs
// between them is drawn filled or outlined, never in red and green.

/** first: the first letter, in bytes. tools: how many it describes. notes: the files it sent.
 *  total: the one-line edit in all, in bytes (null: no clean total). did: changed the line when
 *  run as one command with default settings and nobody there. */
export const TEN = [
  { name: "Aider", ver: "0.86.0", first: 3623, tools: 0, notes: [], total: 3600, did: true },
  { name: "Claude Code", ver: "2.1.337", first: 50134, tools: 12, notes: ["CLAUDE.md"], total: 151900, did: false },
  { name: "Codex", ver: "0.177.4", first: 41721, tools: 8, notes: ["AGENTS.md"], total: 73600, did: false },
  { name: "Crush", ver: "1.0.0", first: 54213, tools: 27, notes: ["AGENTS.md", "CLAUDE.md", "GEMINI.md"], total: 163900, did: true },
  { name: "Gemini CLI", ver: "0.73.0", first: 40957, tools: 8, notes: ["GEMINI.md"], total: 141800, did: false },
  { name: "Goose", ver: "1.63.0", first: 17917, tools: 17, notes: ["AGENTS.md"], total: 54800, did: true },
  { name: "mini-swe-agent", ver: "2.4.6", first: 3362, tools: 1, notes: [], total: 7200, did: false },
  { name: "opencode", ver: "2.5.1", first: 20739, tools: 12, notes: ["AGENTS.md"], total: null, did: true },
  { name: "Pi", ver: "1.10.0", first: 5914, tools: 4, notes: ["AGENTS.md"], total: 18800, did: true },
  { name: "pie", ver: "6 Aug 2026", first: 21711, tools: 25, notes: [], total: null, did: true },
];
export const PAGE = 3000; // the film's page, in bytes
export const pages = (b) => b / PAGE;
export const num = (n) => n.toLocaleString("en-US");

/** The job, and the line it changes. */
export const JOB = "In hello.py, change greet so it returns an f-string.";
export const OLD = 'return "Hello, " + name';
export const NEW = 'return f"Hello, {name}"';
