# Makes awkward file names, each with a command called "boom" hidden in it, and writes them
# with a zero byte after each one. The same seed gives the same names on every computer.
#   python3 -I names.py <how many> > names
import random, sys

plain = ["my", "notes", "list", "trip", "2026", "draft", "old", "copy"]
hidden = [
    "; boom", ";boom;", "&& boom", "|| boom", "| boom", "& boom", "& boom &", "$(boom)", "`boom`",
    "\nboom\n", "(boom)", "{ boom; }", "<(boom)", "> x; boom", "\"; boom; \"", "'; boom; '",
    "\"$(boom)\"", "'$(boom)'", "$( boom", ") ; boom", r"\; boom", "#\nboom", "if boom; then",
    "fi; boom", "do boom; done", "! boom", "${x:-$(boom)}", "$((boom))", "\" && boom && \"", "boom",
]
r = random.Random(20261216)
names, want = {}, int(sys.argv[1])
while len(names) < want:
    parts = r.sample(plain, r.randint(1, 3)) + r.choices(hidden, k=r.randint(1, 4))
    r.shuffle(parts)
    names[r.choice(["", " "]).join(parts)] = True
sys.stdout.buffer.write(b"".join(n.encode() + b"\0" for n in names))
