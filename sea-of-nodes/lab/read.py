#!/usr/bin/env python3
"""Reads the trace V8 writes with --trace-turbo and prints it in the film's words.

  read.py list              V8's first list of steps, from --print-bytecode on standard input
  read.py graph <folder>    the last graph before V8's housekeeping is expanded: what floats, what is pinned
  read.py order <folder>    the order V8 wrote from it, box by box
  read.py code  <folder>    the machine code, with the multiply, the test and the add marked
  read.py loop  <folder>    which box the multiply landed in, and whether that box is in a loop
  read.py box   <folder>    the same for a build that prints no machine code (Chrome)
  read.py count <folder>    over many functions: how many steps have an order forced on them
"""
import collections, glob, json, re, sys

def phases(folder):
    """The finished compile in a folder (V8 also writes files that hold only the source)."""
    for f in sorted(glob.glob(folder + "/*.json")):
        try: d = json.load(open(f))
        except ValueError: continue
        if any(p["type"] in ("graph", "turboshaft_graph") for p in d["phases"]): return d["phases"]
    sys.exit(f"no finished compile in {folder}")

name = lambda n: re.split(r"[\[(]", n["label"])[0].strip()
short = lambda p: p["name"].split(".")[-1]

# What is not a step of the program: constants and inputs, V8's notes for going back to the
# unoptimised code, and the joints where paths split and meet.
NOTES = ("Constant", "Parameter", "FrameState", "StateValues", "TypedStateValues", "ArgumentsElementsState", "ArgumentsLengthState", "ObjectId", "ObjectState", "TypedObjectState")
JOINTS = {"Start", "End", "Merge", "Loop", "LoopExit", "LoopExitValue", "LoopExitEffect", "IfTrue", "IfFalse", "IfSuccess", "IfException", "IfValue", "IfDefault", "Phi", "EffectPhi", "Projection", "Dead", "DeadValue", "Terminate", "Unreachable", "Checkpoint", "BeginRegion", "FinishRegion", "Retain", "TypeGuard"}

def split(g):
    """(pinned, floating) steps: pinned means a control or effect line leads into it."""
    kinds = collections.defaultdict(set)
    for e in g["edges"]: kinds[e["target"]].add(e["type"])
    steps = [n for n in g["nodes"] if not name(n).endswith(NOTES) and name(n) not in JOINTS]
    pinned = [n for n in steps if kinds[n["id"]] & {"effect", "control"}]
    return pinned, [n for n in steps if n not in pinned]

def steps():
    for line in sys.stdin:
        m = re.search(r"@ +(\d+) : (?:[0-9a-f]{2} )+ *(.*)$", line)
        if m: print(f"  {m.group(1):>3}  {re.sub(r' *[(]0x[0-9a-f]+ @ (\d+)[)]', r' to \1', m.group(2)).strip()}")

def graph(folder):
    g = next(p["data"] for p in phases(folder) if short(p) == "TFSimplifiedLowering")
    lab = {n["id"]: n for n in g["nodes"]}
    into = collections.defaultdict(lambda: collections.defaultdict(list))
    for e in sorted(g["edges"], key=lambda e: e["index"]): into[e["target"]][e["type"]].append(e["source"])
    say = lambda i: f"{name(lab[i])} #{i}"
    pinned, floating = split(g)
    lines = collections.Counter(e["type"] for e in g["edges"])
    print(f"{len(g['nodes'])} nodes, {len(g['edges'])} lines: {lines['value']} for an answer, {lines['control'] + lines['effect']} for order alone, {sum(lines.values()) - lines['value'] - lines['control'] - lines['effect']} for V8's notes")
    for title, ns in (("floating", floating), ("pinned", pinned)):
        print(f"{title}: {len(ns)}")
        for n in sorted(ns, key=lambda n: n["id"]):
            i = into[n["id"]]
            after = sorted(set(i["effect"] + i["control"]))
            print(f"  {say(n['id']):32} needs {', '.join(map(say, i['value'])) or 'nothing':60}" + (f" must come after {', '.join(map(say, after))}" if after else ""))

def order(folder):
    text = next(p["data"] for p in phases(folder) if p["type"] == "schedule")
    skip = re.compile(r"Constant|StateValues|FrameState|Parameter|Checkpoint|EffectPhi|Merge|: End|: Start|Load|Goto|Call|StackPointer")
    for block in re.split(r"--- BLOCK ", text)[1:]:
        head, *body = block.strip().split("\n")
        keep = [re.sub(r"\[[^\]]*\]|\([^)]*\)| ->.*| : .*", "", b.strip().split(": ", 1)[-1]).strip() for b in body if not skip.search(b)]
        if not keep or keep in (["Branch"], ["IfTrue"], ["IfFalse"]): continue
        came = re.search(r"<- (.*?) ---", head)
        print(f"  box {head.split()[0]}" + (f" (from {came.group(1)})" if came else "") + ": " + ", ".join(keep))

MULT, ADD = r"\b(fmul|smull|mul)\b", r"\b(fadd|adds)\b"
def code(folder):
    text = next(p["data"] for p in phases(folder) if p["type"] == "disassembly")
    rows = [m.groups() for m in re.finditer(r"^0x[0-9a-f]+ +([0-9a-f]+) +[0-9a-f]{8} +(.*)$", text, re.M)]
    asm = [(at, re.sub(r"\s*\(addr 0x[0-9a-f]+\)", "", op).strip()) for at, op in rows]
    mul = next(i for i, (_, op) in enumerate(asm) if re.search(MULT, op))
    test = next(i for i, (_, op) in enumerate(asm) if re.search(r"\bfcmp \w+, #0\.0|\bcmp [xw]\d+, #0x0\b", op) and asm[i + 1][1].startswith("b.gt"))
    add = next(i for i, (_, op) in enumerate(asm) if i > mul and re.search(ADD, op))
    leaving = False
    for i, (at, op) in enumerate(asm[: max(mul, test, add) + 1]):
        if i < min(mul, test): continue
        mark = {mul: "the multiply", test: "the test", test + 1: "above zero? jump to the add's side", add: "the add"}.get(i)
        if op.startswith("ldur x3, [fp"): leaving = True; print("   ...  (V8 tidies up and leaves the function)")
        if not leaving or op == "ret": print(f"  {at:>4}  {op:28}" + (f" <- {mark}" if mark else ""))
        if op == "ret": leaving = False
    print(f"  the multiply comes {'BEFORE' if mul < test else 'AFTER'} the test")

def box(folder):
    """The multiply and the test, in V8's first graph of boxes and in its last one before code."""
    ps = phases(folder)
    at = [i for i, p in enumerate(ps) if p["type"] == "turboshaft_graph"]
    seen = []
    for i in (at[0], at[-1]):
        nodes = ps[i]["data"]["nodes"]
        about = next({x["key"]: x["value"] for x in q["data"]} for q in ps[i + 1:] if q["name"] == "Properties")
        find = lambda pattern: next(n for n in nodes if re.search(pattern, about.get(n["id"]) or ""))
        mul, test = find(r"\[Mul, Float64\]|\[signed mul"), find(r"\[SignedLessThan, (Float64|Word32|Word64)\]")
        seen.append((mul["block_id"], test["block_id"], mul["id"] < test["id"]))
    assert seen[0][2] == seen[1][2], f"the two graphs disagree: {seen}"
    (mul, test, first) = seen[0]
    sea = "a sea of nodes, then boxes" if any(p["type"] == "graph" for p in ps) else "boxes from the start"
    print(f"{sea}; the test is in box {test}, the multiply in box {mul}: {'BEFORE' if first else 'AFTER'} the test")

def loop(folder):
    text = next(p["data"] for p in phases(folder) if p["type"] == "schedule")
    boxes = [b.strip().split("\n") for b in re.split(r"--- BLOCK ", text)[1:]]
    names = [b[0].split()[0] for b in boxes]
    start = next(i for i, b in enumerate(boxes) if any(": Loop(" in x for x in b))
    end = max(names.index(b) for b in re.findall(r"B\d+", boxes[start][0].split("<-")[1]))
    where = lambda op: next(i for i, b in enumerate(boxes) if any(op in x for x in b))
    for op in ("Float64Mul", "Float64Add"):
        i = where(op)
        print(f"  {op} in box {names[i]}: {'inside' if start <= i <= end else 'outside'} the loop, which is boxes {names[start]} to {names[end]}")

# Why a step is pinned, by its name. The first match wins.
WHY = (("test or return", r"Branch|Switch|Return|Throw|RuntimeAbort"), ("can fail", r"Check|Deoptimize"), ("call", r"Call$"),
       ("V8's own stack check", r"StackPointerGreaterThan"), ("read or write memory", r""))

def count(folder):
    pinned = total = functions = 0
    kinds, free = collections.Counter(), collections.Counter()
    for f in sorted(glob.glob(folder + "/*.json")):
        try: d = json.load(open(f))
        except ValueError: continue
        gs = [p for p in d["phases"] if p["type"] == "graph"]
        if not gs or short(gs[-1]) != "TFEarlyOptimization": continue
        a, b = split(gs[-1]["data"])
        functions += 1; pinned += len(a); total += len(a) + len(b)
        kinds.update(map(name, a)); free.update(map(name, b))
    print(f"functions V8 finished: {functions}")
    print(f"steps in the last sea before an order is chosen: {total:,}; pinned: {pinned:,} ({100 * pinned / total:.1f}%); floating: {total - pinned:,}")
    why = collections.Counter()
    for k, v in kinds.items(): why[next(label for label, pattern in WHY if re.search(pattern, k))] += v
    print("why pinned: " + ", ".join(f"{k} {v:,} ({100 * v / total:.1f}%)" for k, v in why.most_common()))
    print("pinned, most common:   " + ", ".join(f"{k} {v:,}" for k, v in kinds.most_common(8)))
    print("floating, most common: " + ", ".join(f"{k} {v:,}" for k, v in free.most_common(8)))

if __name__ == "__main__":
    if sys.argv[1] == "list": steps(); sys.exit()
    {"graph": graph, "order": order, "code": code, "loop": loop, "box": box, "count": count}[sys.argv[1]](sys.argv[2])
