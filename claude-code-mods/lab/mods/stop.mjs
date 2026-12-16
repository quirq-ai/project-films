// stop, by the words: the test is the one in the docs' own example,
// code.claude.com/docs/en/plugins/mods/events, "Guard or change a tool call" (16 Dec 2026)
export function register(on) {
  on("tool.call", { tool: "Bash" }, async ($, e, next) => {
    if (/git push .*--force/.test(e.command)) {
      return { deny:
        "Bring the team's work in first, then push." };
    }
    return next(e);
  });
}
