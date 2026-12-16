"""Reads what clang printed after every pass and turns each version of sum into a real function.

versions.py tree  <ast dump>                  the tree of sum, node kinds only, and its size
versions.py steps <module>                    count the steps, blocks and memory visits in sum
versions.py build <module dumps> <folder>     one .ll file per version that differs, and table.h
versions.py names <changed dumps>             names before, and places after, the chip's are handed out
versions.py order <run titles> <table.h>      every pass run in order, and the steps left by each that changed sum
"""
import os, re, sys


def body(text):
    """The lines of sum, from its define line to its closing brace."""
    at = re.search(r"^define .*@sum(_\d+)?\(", text, re.M).start()
    return text[at : text.index("\n}", at)].split("\n")


def steps(lines):
    return [l.strip() for l in lines[1:] if l.startswith("  ") and not l.strip().startswith(";")]


def blocks(lines):
    return [l for l in lines[1:] if re.match(r"^[\w.]+:", l)]


cmd, src = sys.argv[1], open(sys.argv[2]).read()

if cmd == "tree":
    kinds, on = [], False
    for line in src.split("\n"):
        if "FunctionDecl" in line and " sum " in line:
            on = True
        if not on:
            continue
        m = re.match(r"^([ |`-]*)(\w+) 0x[0-9a-f]+ (.*)$", line)
        if not m:
            continue
        kinds.append(m[2])
        rest = re.sub(r"0x[0-9a-f]+ ?", "", re.sub(r"<[^>]*:\d+[^>]*>|col:\d+|line:\d+:\d+", "", m[3]))
        print(m[1] + m[2], " ".join(rest.split()))
    decl = sum(k.endswith("Decl") for k in kinds)
    print(f"## nodes: {len(kinds)} ({decl} declarations, {len(kinds) - decl} statements and expressions)")

if cmd == "steps":
    L = body(src)
    S = steps(L)
    print("\n".join(L) + "\n}")
    made = [l for l in S if re.match(r"^%[\w.]+ = ", l)]
    print(f"## steps: {len(S)} in {len(blocks(L))} blocks, with {len(made) + 2} named values ({len(made)} results and the two inputs)")
    if "alloca" in src:
        # the blocks that run once for every number: the test, the work, the count
        loop, on, seen = [], False, []
        for l in L:
            m = re.match(r"^([\w.]+):", l)
            if m:
                on = m[1] in ("for.cond", "for.body", "for.inc")
            elif on and l.strip():
                loop.append(l.strip())
        visits = [l for l in loop if " load " in l or l.startswith("store ")]
        print(f"## one trip round the loop: {len(loop)} steps, {len(visits)} of them go to memory:")
        for l in visits:
            print("  ", l.split(", !tbaa")[0], "   <- the number itself" if "%arrayidx" in l else "")

if cmd == "build":
    out = sys.argv[3]
    os.makedirs(out, exist_ok=True)
    parts = re.split(r"^\*\*\* (IR Dump .*?) \*\*\*\n", src, flags=re.M)
    rows, last = [], None
    for title, text in zip(parts[1::2], parts[2::2]):
        if "omitted" in title:
            continue
        if "Instruction Selection" in title:
            break
        text = re.split(r"^\*\*\* ", text, flags=re.M)[0]
        if "@sum(" not in text:
            continue
        L = body(text)
        group = re.search(r"#(\d+)", L[0])  # what is known about sum itself ("only reads", ...)
        known = re.search(rf"^attributes #{group[1]} = .*", text, re.M)[0].split("=", 1)[1] if group else ""
        key = known + "\n".join(re.sub(r"(,? !\w+(\.\w+)? !\d+| #\d+)", "", l) for l in L)
        if key == last:  # the pass changed something else in the file, not sum
            continue
        last = key
        sym = f"sum_{len(rows):02d}"
        open(f"{out}/{sym}.ll", "w").write(re.sub(r"@sum\b", "@" + sym, text))
        name = "(the first list)" if "At Start" in title else re.sub(r"IR Dump After | on .*|Pass", "", title)
        rows.append((sym, name, len(steps(L)), len(blocks(L))))
    with open(f"{out}/table.h", "w") as f:
        for sym, *_ in rows:
            f.write(f"int {sym}(int *, int);\n")
        f.write("static struct { int (*f)(int *, int); const char *pass; int steps, blocks; } V[] = {\n")
        for r in rows:
            f.write('  {%s, "%s", %d, %d},\n' % r)
        f.write("};\n")
    print(f"## versions of sum: {len(rows)}")

if cmd == "names":
    parts = re.split(r"^\*\*\* (IR Dump .*?) \*\*\*\n", src, flags=re.M)
    dumps = [(t, b) for t, b in zip(parts[1::2], parts[2::2]) if "# Machine code for function sum" in b]
    first = next(b for t, b in dumps if "Instruction Selection" in t)
    final = dumps[-1][1]
    names = sorted({int(n) for n in re.findall(r"%(\d+)\b(?!\.)", re.sub(r"%bb\.\d+|%ir\.[\w.]+", "", first))})
    code = "\n".join(l.split("::")[0] for l in final.split("\n") if not re.match(r"^\s*(;|successors|liveins|Function)", l))
    regs = {(("x" if k in "wx" else "v"), int(n)) for k, n in re.findall(r"\$([wxqds])(\d+)\b", code)}
    x = sorted(n for k, n in regs if k == "x")
    v = sorted(n for k, n in regs if k == "v")
    print(f"## names for values right after this chip's instructions are picked: {len(names)} (%{names[0]} to %{names[-1]})")
    print(f"## places used in the end: {len(x) + len(v)}: " + " ".join(f"x{n}" for n in x) + " | " + " ".join(f"v{n}" for n in v))

if cmd == "order":
    runs = [l for l in src.split("\n") if "IR Dump After" in l]
    left = iter([int(n) for n in re.findall(r'\{sum_\d+, "[^"]+", (\d+),', open(sys.argv[3]).read())][1:])
    print("# The pass runs of `clang -O2 -c sum.c`, in order (run.sh step 5, -mllvm -print-changed).")
    print('# run  pass  steps in sum afterwards ("." when the run found nothing to change)')
    for i, l in enumerate(runs, 1):
        name = re.sub(r"Pass$", "", re.match(r"\*\*\* IR Dump After ([A-Za-z0-9]+)", l)[1])
        print(f"{i:3d}  {name}  {'.' if 'omitted' in l else next(left)}")
