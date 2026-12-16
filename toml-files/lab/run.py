"""The whole lab, in one run. It prints what lab/out.txt holds.

    /opt/anaconda3/bin/python3 -I lab/run.py > lab/out.txt

Ten programs that were already on this Mac read one small settings file, each in a fresh
folder of its own. Nothing is installed. Every program runs inside lab/lock.sb: no network, a
made-up home folder, and no way to read anything else under /Users.
"""
import os
import re
import shutil
import subprocess
import tomllib
from pathlib import Path

LAB = Path(__file__).resolve().parent
TOP = LAB.parent / ".hyperframes" / "scratch" / "lab"
WORK, HOME, LOG = TOP / "week", TOP / "home", TOP / "ask.log"
CONDA, BREW = "/opt/anaconda3/bin/", "/opt/homebrew/bin/"
WEEK = (LAB / "week.py").read_text()
FILE = (LAB / "pyproject.toml").read_text()
PROJECT = FILE.split("\n[tool.")[0]  # the same file without its last two lines
TEST = "from week import week\n\n\ndef test_week():\n    assert len(week) == 7\n"

# the program, what it is run with, its heading, the heading with two letters changed round, and
# one setting of its own that wants a number, a yes or no, a version or a name from a short list
PROGRAMS = {
    "black": ([CONDA + "black", "week.py"], "black", "balck", "line-length"),
    "isort": ([CONDA + "isort", "week.py"], "isort", "iosrt", "line_length"),
    "mypy": ([CONDA + "mypy", "week.py"], "mypy", "mpyy", "strict"),
    "pylint": ([CONDA + "pylint", "week.py"], "pylint", "pyilnt", "max-line-length"),
    "pytest": ([CONDA + "pytest", "-q"], "pytest.ini_options", "pyetst.ini_options", "minversion"),
    "yapf": ([CONDA + "yapf", "-d", "week.py"], "yapf", "yafp", "column_limit"),
    "autopep8": ([CONDA + "autopep8", "-d", "week.py"], "autopep8", "autoepp8", "max_line_length"),
    "pydocstyle": ([CONDA + "pydocstyle", "week.py"], "pydocstyle", "pydocstlye", "convention"),
    "coverage": ([BREW + "coverage", "run", "week.py"], "coverage.report", "covreage.report", "fail_under"),
    "uv": ([BREW + "uv", "--offline", "lock"], "uv", "vu", "offline"),
}


def fresh(settings=FILE, home=None, git=WORK):
    """A new project folder and a new home folder, with nothing in them but this."""
    shutil.rmtree(TOP, ignore_errors=True)
    WORK.mkdir(parents=True)
    HOME.mkdir()
    (WORK / "week.py").write_text(WEEK)
    (WORK / "test_week.py").write_text(TEST)
    if settings is not None:
        (WORK / "pyproject.toml").write_text(settings)
    if home is not None:
        (HOME / ".config").mkdir()
        (HOME / ".config" / "black").write_text(home)
    subprocess.run(["/usr/bin/git", "init", "-q", "."], cwd=git, env={"HOME": str(HOME), "PATH": "/usr/bin:/bin"}, check=True)


def run(cmd, listen=False):
    """Run it inside the lock. Returns what it said, its exit code, and what it asked the file for."""
    env = {
        "HOME": str(HOME), "PATH": "/usr/bin:/bin:/opt/anaconda3/bin", "LANG": "en_US.UTF-8", "COLUMNS": "110",
        "NO_COLOR": "1", "PYTHONDONTWRITEBYTECODE": "1", "DO_NOT_TRACK": "1", "PYTHONPATH": str(WORK),
    }
    LOG.write_text("")
    if listen:
        env |= {"ASKLOG": str(LOG), "PYTHONPATH": f"{LAB / 'ask'}:{WORK}"}
    lock = ["/usr/bin/sandbox-exec", "-D", f"SCRATCH={TOP}", "-D", f"LAB={LAB}", "-f", str(LAB / "lock.sb")]
    p = subprocess.run(lock + cmd, cwd=WORK, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    return clean(p.stdout), p.returncode, clean(LOG.read_text())


def clean(text):
    """Paths on this Mac are cut to ..., and times, which differ from run to run, to N."""
    text = text.replace(str(WORK), "...").replace(str(HOME), "~").replace(str(LAB), "lab")
    text = re.sub(r"\bin \d+(\.\d+)?(ms|s)\b", "in N", text)
    return re.sub(r"0x[0-9a-f]{6,}", "0x...", text).strip()


def lines():
    return len((WORK / "week.py").read_text().splitlines())


def longest():
    return max(map(len, (WORK / "week.py").read_text().splitlines()))


def heading(text):
    print(f"\n\n== {text}\n")


def show(text, limit=6):
    for line in [x for x in text.splitlines() if x.strip()][:limit]:
        print("   | " + (line if len(line) < 170 else line[:170] + " ..."))


def asked(log):
    out = []
    for row in log.splitlines():
        kind, *rest = row.split("\t")
        if kind == "open":
            out.append("opens " + rest[0])
        elif kind == "ask":
            where, what, answer = rest
            out.append(f"{what if where == '(the file)' else where + '.' + what}? {answer}")
        else:
            out.append("takes everything on " + rest[0])
    return list(dict.fromkeys(out))


def settings(head, line):
    return f"{PROJECT}\n[tool.{head}]\n{line}\n"


print("LOCAL RUN. Programs already on this Mac, each in an empty folder, with no network and a made-up home.")
fresh()
for name, (cmd, *_rest) in PROGRAMS.items():
    said, _, _ = run([cmd[0], "--version-number" if name == "isort" else "--version"])
    print("  ", name.ljust(11), re.search(r"\d+\.\d+(\.\d+)?", said).group(0))

heading("1. The file, and the tree it makes (Python's own tomllib)")
print(FILE)
tree = tomllib.loads(FILE)


def draw(branch, depth=0):
    for k, v in branch.items():
        if isinstance(v, dict):
            print("   " + "   " * depth + k)
            draw(v, depth + 1)
        else:
            print("   " + "   " * depth + f"{k} = {v!r}   ({'a number' if isinstance(v, int) else 'a word'})")


draw(tree)
fresh()
print(f"\n   week.py: {lines()} line, {longest()} characters long")

heading("2. Black, with the file as it is written")
fresh()
said, code, _ = run(PROGRAMS["black"][0])
show(said)
print(f"   exit {code}. week.py: {lines()} line, {longest()} characters")
fresh()
_, _, log = run(PROGRAMS["black"][0], listen=True)
print("   what Black asked the file:", "; ".join(asked(log)))
fresh()
show(run([CONDA + "python3", str(LAB / "names.py"), "--list"])[0], 8)

heading("3. Three slips, one program: how loud is it?")
for what, head, line in (
    ("a wrong value", "black", 'line-length = "forty"'),
    ("a wrong name", "black", "line-lenght = 40"),
    ("a wrong heading", "balck", "line-length = 40"),
):
    fresh(settings(head, line))
    said, code, _ = run(PROGRAMS["black"][0])
    print(f"   {what}: [tool.{head}] {line}   exit {code}, week.py: {lines()} line")
    show("\n".join(x for x in said.splitlines() if not x.startswith(("Usage", "Try"))))

heading("4. All ten, with the file as it is written, and once more without its last two lines")
same = mention = seen = 0
for name, (cmd, *_rest) in PROGRAMS.items():
    fresh()
    said, code, _ = run(cmd)
    proof = ""
    if name == "uv":
        proof = ". it did read the file: uv.lock now holds " + next(x for x in (WORK / "uv.lock").read_text().splitlines() if "week" in x)
    fresh(PROJECT)
    plain, plain_code, _ = run(cmd)
    fresh()
    heard, _, log = run(cmd, listen=True)
    assert heard == said, (name, heard, said)
    same += (said, code) == (plain, plain_code)
    mention += "balck" in said or "line-length" in said
    opened = "opens .../pyproject.toml" in asked(log)
    seen += opened
    questions = [q for q in asked(log) if not q.startswith("opens")]
    if not questions:
        questions = ["it opens the file, but its questions can't be written down this way" if opened else "not a Python program, so we can't listen in"]
    print(f"   {name.ljust(11)} says the same without them: {'yes' if (said, code) == (plain, plain_code) else 'NO'}.  asked: {'; '.join(questions)}{proof}")
print(f"\n   programs seen opening the file: {seen}, and uv. the same words with and without those two lines: {same} of {len(PROGRAMS)}. programs that mentioned them: {mention}")

heading("5. uv, the same slip in a file that is shared, and in a file of its own")
fresh(settings("vu", "offline = true"))
said, code, _ = run(PROGRAMS["uv"][0])
print(f"   pyproject.toml, [tool.vu]: exit {code}")
show(said)
fresh(PROJECT)
(WORK / "uv.toml").write_text("[ppi]\nno-index = true\n")
said, code, _ = run(PROGRAMS["uv"][0])
print(f"   uv.toml, [ppi]: exit {code}")
show(said, 9)

heading('6. "banana", with two letters of the heading changed round, and with the heading right')
silent = loud = 0
for name, (cmd, right, wrong, key) in PROGRAMS.items():
    fresh(PROJECT)
    plain = run(cmd)[:2]
    fresh(settings(wrong, f'{key} = "banana"'))
    a = run(cmd)[:2]
    fresh(settings(right, f'{key} = "banana"'))
    b = run(cmd)[:2]
    silent += a == plain
    loud += b != plain
    new = [x.strip() for x in b[0].splitlines() if x.strip() and x not in plain[0].splitlines() and not x.startswith(("Usage", "Try", "usage"))]
    words = next((x for x in new if "banana" in x), new[0] if new else "")
    print(f"   {name.ljust(11)} [tool.{wrong}]: {'not a word' if a == plain else 'SAYS SOMETHING'}.  [tool.{right}]: exit {b[1]}, {words[:150]}")
print(f"\n   wrong heading: {silent} of {len(PROGRAMS)} say not a word. right heading: {loud} of {len(PROGRAMS)} complain")
fresh(settings("black", "line-length = banana"))
said, code, _ = run(PROGRAMS["black"][0])
print(f"\n   without quote marks TOML itself refuses, so Black never gets to ask: exit {code}")
show("\n".join(x for x in said.splitlines() if not x.startswith(("Usage", "Try"))))

heading("7. A setting that is only asked for when it is needed (pytest)")
fresh(settings("pytest.ini_options", 'xfail_strict = "banana"'))
said, code, _ = run(PROGRAMS["pytest"][0])
print(f"   no test needs it: exit {code}")
show(said)
fresh(settings("pytest.ini_options", 'xfail_strict = "banana"'))
(WORK / "test_week.py").write_text("import pytest\n" + TEST.replace("def test", "@pytest.mark.xfail\ndef test"))
said, code, _ = run(PROGRAMS["pytest"][0])
print(f"   one test needs it: exit {code}")
show("\n".join(x for x in said.splitlines() if x.startswith("ERROR")))

heading("8. The heading right, and forty again")
fresh(settings("black", "line-length = 40"))
said, code, _ = run(PROGRAMS["black"][0])
show(said)
print(f"   exit {code}. week.py: {lines()} lines, the longest {longest()} characters\n")
show((WORK / "week.py").read_text(), 12)
fresh(settings("black", "line-length = 40"))
_, _, log = run(PROGRAMS["black"][0], listen=True)
print("\n   what Black asked the file:", "; ".join(asked(log)))
fresh(settings("black", "line-length = 40"))
show(run([CONDA + "python3", str(LAB / "names.py")])[0], 8)

heading("9. Two files: the one at home asks for forty, and the project has one of its own or not")
mine = "[tool.black]\nline-length = 40\n"
for what, project, git in (
    ("a Git project with a pyproject.toml that says nothing to Black", PROJECT, WORK),
    ("a Git project without a pyproject.toml", None, WORK),
    ("a folder inside a bigger Git project, its own pyproject.toml says nothing to Black", PROJECT, TOP),
):
    fresh(project, home=mine, git=git)
    run(PROGRAMS["black"][0])
    n = lines()
    fresh(project, home=mine, git=git)
    _, _, log = run(PROGRAMS["black"][0], listen=True)
    opened = [q for q in asked(log) if q.startswith("opens")]
    print(f"   {what}: {'; '.join(opened)}. week.py: {n} line{'s' * (n > 1)}")

heading("10. What Black takes for a line length")
for value in ("40", '"40"', "4_0", "0x28", "40.5", "true", '"forty"', "0", "-5"):
    fresh(settings("black", f"line-length = {value}"))
    said, code, _ = run(PROGRAMS["black"][0])
    words = next((x for x in said.splitlines() if x.startswith("Error")), "")
    print(f"   {value.ljust(8)} exit {code}  {words or str(lines()) + ' lines'}")

heading("11. What Black will tell you itself: black --verbose")
for what, head in (("the heading wrong", "balck"), ("the heading right", "black")):
    fresh(settings(head, "line-length = 40"))
    said, code, _ = run([CONDA + "black", "--verbose", "week.py"])
    print(f"   {what}:")
    show("\n".join(x for x in said.splitlines() if not x.startswith(("All done", "1 file"))))
