# Which changes were lost? More races (race.py, "a file, each saves its own copy"), for two things:
# how much the number moves over many runs, and one run that ends with the median of the film's
# twenty, 1,008 of 2,000. Frame 11 draws that run: a mark for each change, in the order each
# program made them, faint when it is not in the record at the end.
#
#   cd <a folder with items/1042.json in it>; marks.py <out.json> [runs]
import json
import multiprocessing as mp
import os
import statistics
import sys

import race

WANT = 1008

if __name__ == "__main__":
    mp.set_start_method("spawn")
    out, most = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 200
    seen, best = [], None
    print("load average before", " ".join(f"{x:.1f}" for x in os.getloadavg()), flush=True)
    for n in range(1, most + 1):
        kept = race.run(race.file_copy)
        seen.append(kept)
        if best is None or abs(kept - WANT) < abs(best["kept"] - WANT):
            notes = set(race.read()["notes"])
            best = dict(run=n, kept=kept, **{who: "".join("1" if f"{who} {i}" in notes else "0" for i in range(race.N)) for who in ("desk", "shelves")})
            with open(out, "w") as f:
                json.dump(best, f, indent=1)
    s = sorted(seen)
    print("load average after", " ".join(f"{x:.1f}" for x in os.getloadavg()))
    print(f"{len(s)} runs kept {s[0]:,} to {s[-1]:,} of 2,000, median {statistics.median(s):,.0f}; the middle half {s[len(s) // 4]:,} to {s[3 * len(s) // 4]:,}; nine in ten {s[len(s) // 20]:,} to {s[-len(s) // 20]:,}")
    print("kept fewer than 1,200:", sum(k < 1200 for k in s), "of", len(s))
    print(f"nearest to {WANT:,}: run {best['run']}, kept {best['kept']:,}; desk {best['desk'].count('1')}, shelves {best['shelves'].count('1')}")
    print("all:", " ".join(map(str, s)))
