"""A toy browser, to test the film's idea on this Mac. Everything in it is made up.

Five small projects, one list that pins an exact version of each, two machines and one shelf.
Each result is filed under a name made from everything that goes in: the command, the compiler
and every file the compiler reads. The name is known before the work is done.

    python3 -I shelf.py <scratch folder>

Uses only git and clang, which are already here. It writes only inside the scratch folder.
"""
import hashlib, os, pathlib, shutil, subprocess, sys

ROOT = pathlib.Path(sys.argv[1]).resolve()
if ROOT.exists():
    shutil.rmtree(ROOT)
ROOT.mkdir(parents=True)
ENV = {"PATH": "/usr/bin:/bin", "HOME": str(ROOT), "LC_ALL": "C", "GIT_CONFIG_GLOBAL": "/dev/null",
       "GIT_CONFIG_NOSYSTEM": "1", "GIT_AUTHOR_NAME": "Lab", "GIT_AUTHOR_EMAIL": "lab@example.invalid",
       "GIT_COMMITTER_NAME": "Lab", "GIT_COMMITTER_EMAIL": "lab@example.invalid"}


def run(*cmd, cwd=None, date=None):
    env = dict(ENV, **({"GIT_AUTHOR_DATE": date, "GIT_COMMITTER_DATE": date} if date else {}))
    r = subprocess.run(cmd, cwd=cwd, env=env, capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"{' '.join(cmd)}\n{r.stderr}")
    return r.stdout


sha = lambda b: hashlib.sha256(b).hexdigest()

# ---- the five projects, each its own git repository ------------------------------------------
PARTS = {"window": 8, "text": 7, "network": 6, "pictures": 5, "pages": 5}


def write_project(name, n):
    d = ROOT / "projects" / name
    d.mkdir(parents=True)
    (d / f"{name}.h").write_text(f"#pragma once\nint {name}_version();\n")
    for i in range(n):
        uses = "#include <string>\n#include <vector>\n" + f'#include "{name}/{name}.h"\n'
        if name == "pages" and i < 3:
            uses += '#include "pages/scan.h"\n'
        if name == "window":  # the window asks every other project for something
            uses += "".join(f'#include "{o}/{o}.h"\n' for o in PARTS if o != name)
        body = f"int {name}_{i}(const std::vector<int>& in) {{ int t = {i}; for (int v : in) t += v; return t; }}\n"
        if name == "pages" and i < 3:
            body += f"int scan_{i}(int dots) {{ return dots / DOTS_AT_ONCE; }}\n"
        if i == 0:
            body += f"int {name}_version() {{ return 1; }}\n"
        (d / f"{name}_{i}.cc").write_text(uses + body)
    if name == "pages":
        (d / "scan.h").write_text("#pragma once\n// How many dots of a scan are handled at once.\n#define DOTS_AT_ONCE 1\n")
    run("git", "init", "-q", "-b", "main", cwd=d)
    return commit(name, "First version", "2026-12-01T09:00:00Z")


def commit(name, message, date):
    d = ROOT / "projects" / name
    run("git", "add", "-A", cwd=d)
    run("git", "commit", "-q", "-m", message, cwd=d, date=date)
    return run("git", "rev-parse", "HEAD", cwd=d).strip()


versions = {name: write_project(name, n) for name, n in PARTS.items()}
LIST = ROOT / "LIST"


def write_list():
    LIST.write_text("".join(f"{name:9} {v}\n" for name, v in versions.items()))


# ---- a machine: it copies what the list says, then builds ------------------------------------
def sync(machine):
    for line in LIST.read_text().splitlines():
        name, v = line.split()
        d = ROOT / machine / name
        shutil.rmtree(d, ignore_errors=True)
        d.mkdir(parents=True)
        tar = subprocess.run(["git", "archive", v], cwd=ROOT / "projects" / name, env=ENV, capture_output=True, check=True).stdout
        subprocess.run(["tar", "-x", "-C", str(d)], input=tar, check=True)


COMPILER = run("clang++", "--version").splitlines()[0]
SHELF = ROOT / "shelf"
SHELF.mkdir()


def label(machine, src, revision):
    """The name of a result, worked out before there is a result."""
    here = ROOT / machine
    # Chromium does this too: the compiler's version is a word in every command.
    cmd = ["clang++", "-std=c++20", "-O2", "-I.", f'-DCOMPILER_REVISION="{revision}"', "-c", src]
    out = run(*[c for c in cmd if c != "-c"], "-M", cwd=here)
    read = sorted(set(out.replace("\\\n", " ").split(":", 1)[1].split()))
    goes_in = [" ".join(cmd), COMPILER] + [f"{f} {sha((here / f).read_bytes())}" for f in read]
    return sha("\n".join(goes_in).encode()), cmd, read


def build(machine, revision="one", only=None):
    compiled, taken, results = [], 0, {}
    here = ROOT / machine
    for f in sorted(here.rglob("*.cc")):
        src = str(f.relative_to(here))
        name, cmd, _ = label(machine, src, revision)
        kept = SHELF / name
        if kept.exists():
            taken += 1
        else:
            run(*cmd, "-o", str(kept), cwd=here)
            compiled.append(src)
        results[src] = sha(kept.read_bytes())
    return compiled, taken, results


def say(machine, what, r):
    print(f"{machine:9} {what:34} {len(r[0]):3} compiled {r[1]:4} from the shelf")


# ---- the runs --------------------------------------------------------------------------------
print("A toy browser on this Mac:", len(PARTS), "made-up projects,", sum(PARTS.values()), "files to compile")
print("Compiler:", COMPILER)
write_list()
print("\nThe list, one exact version a line:")
print(LIST.read_text())

print("Two machines, one list, one shelf:")
sync("desk"); a = build("desk"); say("desk", "first build", a)
sync("laptop"); b = build("laptop"); say("laptop", "first build, same list", b)

# Do two machines really make the same bytes? Compile again on the laptop, past the shelf.
same = 0
for src, h in a[2].items():
    _, cmd, _ = label("laptop", src, "one")
    out = ROOT / "again.o"
    run(*cmd, "-o", str(out), cwd=ROOT / "laptop")
    same += sha(out.read_bytes()) == h
out.unlink()
print(f"{'laptop':9} compiled them all anyway: {same} of {len(a[2])} results are the same, byte for byte")

name, cmd, read = label("desk", "pages/pages_1.cc", "one")
mine = [f for f in read if not f.startswith("/")]
print("\nOne small file, pages/pages_1.cc:", len((ROOT / "desk/pages/pages_1.cc").read_text().splitlines()), "lines")
print("  it reads", len(read), "files:", len(mine), "of ours and", len(read) - len(mine), "that came with the compiler")
print("  its name on desk  ", name)
print("  its name on laptop", label("laptop", "pages/pages_1.cc", "one")[0])

# The project moves on, the list does not.
old = versions["pages"]
(ROOT / "projects/pages/scan.h").write_text("#pragma once\n// How many dots of a scan are handled at once.\n#define DOTS_AT_ONCE 8\n")
versions["pages"] = commit("pages", "Handle eight dots of a scan at once", "2026-12-02T21:31:00Z")
sync("laptop"); say("laptop", "pages moved on, the list did not", build("laptop"))

print("\nOne line of the list changes:")
write_list()
print(f"- pages     {old}\n+ pages     {versions['pages']}")
sync("laptop"); r = build("laptop"); say("laptop", "one line changed", r)
print("          compiled:", ", ".join(r[0]))
print("          the name of pages/pages_1.cc is now", label("laptop", "pages/pages_1.cc", "one")[0])
sync("desk"); say("desk", "one line changed", build("desk"))

print("\nThe compiler's version is a word in every command. Only that word changes:")
say("laptop", "a new compiler", build("laptop", "two"))
say("laptop", "back to the old compiler", build("laptop", "one"))
