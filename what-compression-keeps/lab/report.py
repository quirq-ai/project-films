"""Prints what the bits in a zip of the log were spent on (bits.py reads them).

    python3 report.py one night.zip costs.txt     the film's night; costs.txt gets every line's cost
    python3 report.py two other.zip               only what the film's two lines cost
    python3 report.py again night.zip second.zip  what the second zip copies out of the first
    python3 report.py many <scratch folder>       the same, for forty made-up nights
"""
import calendar
import os
import statistics
import subprocess
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bits                                         # noqa: E402
import night                                        # noqa: E402

DARK = "02:13 lamp dark"
PINNED = calendar.timegm((2026, 12, 16, 8, 0, 0))


def after_first_minute(z):
    return [l for l in z.lines if not l[0].startswith("16:00")]


def ordinary_lamp(z):
    """The middle cost of a lamp line. The lamp is lit in 826 of the 960."""
    return statistics.median(b for t, _, b in z.lines if " lamp " in t)


def one(path, costs):
    z = bits.Zip(path)
    copies = [s for s in z.steps if s[0] == "copy"]
    new = [s for s in z.steps if s[0] == "new"]
    copied = sum(s[2] for s in copies)
    print("read every bit of the zip's %d bytes of DEFLATE and rebuilt the file from them" % z.raw_bytes)
    print("%d letters: %d copied by %d notes (%.1f%%), %d spelled out" % (
        len(z.data), copied, len(copies), 100 * copied / len(z.data), len(new)))
    print("the codes for new letters run from %d to %d bits" % (min(s[4] for s in new), max(s[4] for s in new)))
    print()
    for text in ("02:12 lamp lit", DARK):
        z.show(text)
    cost = {t: b for t, _, b in z.lines}
    print()
    print("the middle lamp line costs %.1f bits; %s costs %.1f, %.1f times as much" % (
        ordinary_lamp(z), DARK, cost[DARK], cost[DARK] / ordinary_lamp(z)))
    print("the dearest lines of the night, its first minute aside:")
    for t, _, b in sorted(after_first_minute(z), key=lambda l: -l[2])[:4]:
        print("     %-16s %5.1f" % (t, b))
    print("the first minute, when nothing had been said before:")
    for t, _, b in z.lines[:3]:
        print("     %-16s %5.1f" % (t, b))
    with open(costs, "w") as f:
        f.writelines("%s\t%.1f\n" % (t, b) for t, _, b in z.lines)


def two(path):
    cost = {t: b for t, _, b in bits.Zip(path).lines}
    print("02:12 lamp lit %.1f bits, %s %.1f" % (cost["02:12 lamp lit"], DARK, cost[DARK]))


def again(path, path2):
    """The second zip's notes copy bytes of the first zip. Which of the first zip's own steps
    do those bytes hold, and are they the same steps at the place copied from?"""
    one, two_ = bits.Zip(path), bits.Zip(path2)
    copies = [s for s in two_.steps if s[0] == "copy"]
    print("the second zip copies %d of the first zip's %d bytes (%.1f%%), with %d notes" % (
        sum(s[2] for s in copies), len(two_.data), 100 * sum(s[2] for s in copies) / len(two_.data), len(copies)))

    def steps(byte, n):
        a, b = (byte - one.start) * 8, (byte + n - one.start) * 8
        return [(s[2], "back", s[3]) if s[0] == "copy" else one.data[s[1]:s[1] + 1].decode()
                for s in one.steps if s[6] >= a and s[6] + s[4] <= b]

    inside = [s for s in copies if s[1] - s[3] >= one.start and s[1] + s[2] <= one.start + one.raw_bytes]
    same = [s for s in inside if steps(s[1], s[2]) and steps(s[1], s[2]) == steps(s[1] - s[3], s[2])]
    print("in %d of those notes, %d bytes, the bytes hold the same steps of the first zip, in the same order" % (
        len(same), sum(s[2] for s in same)))
    s = max(same, key=lambda s: s[2])
    print("the longest, %d bytes copied from %d back, holds these steps both times:" % (s[2], s[3]))
    print("     " + ", ".join("copy %d from %d back" % (x[0], x[2]) if len(x) == 3 else "new %r" % x
                             for x in steps(s[1], s[2])))


def many(folder):
    os.chdir(folder)

    def zipped(name, source):
        os.utime(source, (PINNED, PINNED))              # a zip keeps each file's time
        if os.path.exists(name):
            os.remove(name)
        subprocess.run(["zip", "-9", "-X", "-q", name, source], check=True)
        return os.path.getsize(name)

    sizes, second, third, usual, dark, place = [], [], [], [], [], []
    for seed in range(1, 41):
        with open("n.log", "wb") as f:
            f.write(night.night(seed))
        sizes.append(zipped("a.zip", "n.log"))
        second.append(zipped("b.zip", "a.zip"))
        third.append(zipped("c.zip", "b.zip"))
        z = bits.Zip("a.zip")
        rest = sorted(after_first_minute(z), key=lambda l: -l[2])
        names = [l[0] for l in rest]
        place.append(names.index(DARK) + 1)
        dark.append(rest[names.index(DARK)][2])
        usual.append(ordinary_lamp(z))
    raw = os.path.getsize("n.log")
    print("forty nights of %d bytes, each with its own made-up wind" % raw)
    print("zipped:                   %d to %d bytes, %.1f to %.1f times smaller" % (
        min(sizes), max(sizes), raw / max(sizes), raw / min(sizes)))
    print("the zip, zipped:          smaller in %d of 40 (%d to %d bytes)" % (
        sum(b < a for a, b in zip(sizes, second)), min(second), max(second)))
    print("zipped a third time:      larger in %d of 40" % sum(c > b for b, c in zip(second, third)))
    print("the middle lamp line:     %.1f to %.1f bits" % (min(usual), max(usual)))
    print("%s:          %.1f to %.1f bits" % (DARK, min(dark), max(dark)))
    print("the dearest line of the night, its first minute aside, in %d of 40" % place.count(1))


if __name__ == "__main__":
    {"one": one, "two": two, "again": again, "many": many}[sys.argv[1]](*sys.argv[2:])
