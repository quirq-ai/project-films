// stop, by looking: for any command that mentions a push, ask git one question.
// Does the team's copy of this branch hold work that ours does not?
export function register(on) {
  on("tool.call", { tool: "Bash", command: /push/ }, async ($, e, next) => {
    const git = async (...a) => (await $.process.run(["git", ...a]));
    const branch = (await git("branch", "--show-current")).stdout.trim();
    const there = await git("ls-remote", "origin", "refs/heads/" + branch);
    if (there.exitCode !== 0) return { deny: "Could not ask the team's copy, so this was not run." };
    const theirs = there.stdout.split("\t")[0];
    if (!theirs) return next(e); // the team has no such branch yet: nothing to lose
    const held = await git("merge-base", "--is-ancestor", theirs, "HEAD");
    if (held.exitCode === 0) return next(e); // we already hold everything they have
    return { deny: "The team's copy has work you do not have. Fetch it and merge it first." };
  });
}
