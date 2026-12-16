# The map's own lookup, run on this machine.
#
# OpenStreetMap's standard map decides what to draw with two public files:
#   project.mml         which labels it accepts (one SQL expression per layer, first match wins)
#   amenity-points.mss  how each accepted label is drawn
# This takes both files as they were before September 2026 (v6.0.0) and as they are now (v6.1.0),
# runs their own SQL expression in SQLite on real records, and looks up the drawing for the answer.
# Only the way a detail is read is changed: tags->'x' becomes tag(tags,'x').
#
#   python3 -I lookup.py
import json, os, re, sqlite3, sys
HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "data")
COLS = ["aeroway", "amenity", "barrier", "boundary", "building", "golf", "highway", "historic", "landuse", "leisure",
        "man_made", "military", "natural", "place", "power", "railway", "shop", "tourism", "waterway", "access"]

def text(*p):
    with open(os.path.join(DATA, *p), encoding="utf8") as f:
        return f.read()

def layer(mml, name):
    """The 'COALESCE(...) AS feature' expression of one layer, as written in the release."""
    part = mml[mml.index(f"- id: {name}\n"):]
    part = part[: part.index("\n  - id: ", 10)]
    end = re.search(r"\)\s+AS feature", part).start()
    start = part.rindex("COALESCE(\n", 0, end)
    sql = part[start : end + 1]
    sql = re.sub(r"tags->'([^']+)'", r"tag(tags,'\1')", sql)
    sql = re.sub(r"tags \? '([^']+)'", r"tag(tags,'\1') IS NOT NULL", sql)
    return sql

def drawings(mss):
    """label -> drawing file, from the style's rules."""
    mss = re.sub(r"/\*.*?\*/", "", mss, flags=re.S)
    mss = re.sub(r"(?m)(?<!:)//.*$", "", mss)
    out, stack, buf = {}, [], ""
    for ch in re.split(r"([{};])", mss):
        if ch == "{":
            stack.append(buf); buf = ""
        elif ch == "}":
            stack.pop(); buf = ""
        elif ch == ";":
            m = re.search(r"marker-file:\s*url\('([^']+)'\)", buf)
            if m:
                for sel in reversed(stack):
                    names = re.findall(r"feature = '([^']+)'", sel)
                    if names:
                        for n in names:
                            out.setdefault(n, m.group(1))
                        break
            buf = ""
        else:
            buf += ch
    return out

class Table:
    def __init__(self, version):
        self.version = version
        mml = text(version, "project.mml")
        self.draw = drawings(text(version, "amenity-points.mss"))
        self.draw["natural_tree"] = "tree.svg"  # trees have a rule of their own, #trees: a green circle, no file
        self.db = sqlite3.connect(":memory:")
        self.db.create_function("tag", 2, lambda t, k: json.loads(t).get(k))
        self.db.executescript(re.sub(r"(?m)^\s*(--.*|DROP .*)$", "", text(version, "common-values.sql")))
        cols = ",".join(f'"{c}" TEXT' for c in COLS)
        self.db.execute(f"CREATE TABLE r (id TEXT, tags TEXT, way_area REAL, {cols})")
        self.sql = {n: layer(mml, n) for n in ("amenity-points", "amenity-low-priority", "amenity-line")}
    def find(self, rec):
        """What the table says about one record: the label it recognised and the drawing for it."""
        t = rec["tags"]
        area = 100.0 if rec.get("closed") else None
        self.db.execute("DELETE FROM r")
        self.db.execute(f"INSERT INTO r VALUES ({','.join('?' * (len(COLS) + 3))})",
                        [str(rec.get("id")), json.dumps(t, ensure_ascii=False), area] + [t.get(c) for c in COLS])
        layers = ["amenity-line"] if rec.get("closed") is False else ["amenity-points", "amenity-low-priority"]
        for l in layers:
            f = self.db.execute(f"SELECT {self.sql[l]} FROM r").fetchone()[0]
            if f == "tourism_information":  # the one label here whose drawing also depends on a second detail
                return f"{f}_{t['information']}", f"symbols/tourism/{t['information'].replace('tactile_', '')}.svg"
            if f:
                return f, self.draw.get(f)
        return None, None

BEFORE, AFTER = Table("v6.0.0"), Table("v6.1.0")
SHORE = json.loads(text("shore.json"))
HIST = json.loads(text("two-gates-history.json"))
REC = {r["id"]: r for r in SHORE["records"]}
ROAD, GREAT = REC[7816444271], REC[555763409]

def says(table, rec):
    label, drawing = table.find(rec)
    if drawing:
        return f"{label} -> {os.path.basename(drawing)}"
    b = rec["tags"].get("building")
    if b and b != "no" and rec.get("closed"):
        return f"building={b} -> a plain building shape"
    return "no row, nothing drawn"

def kind(t):
    k = next((c for c in ("man_made", "historic", "amenity", "highway", "barrier", "tourism", "natural", "emergency", "shop", "office", "building") if c in t), None)
    return f"{k}_{t[k]}" if k else "no kind"

if __name__ == "__main__" and sys.argv[1:] == ["--json"]:
    out = []
    for r in SHORE["records"]:
        if r["type"] != "node":
            continue
        before, after = BEFORE.find(r), AFTER.find(r)
        out.append(dict(id=r["id"], lat=r["lat"], lon=r["lon"], label=after[0] or kind(r["tags"]), before=before[1], after=after[1]))
    famous = {}
    for when, rec in (("recorded", GREAT), ("put_back", dict(GREAT, tags=dict(GREAT["tags"], man_made="ceremonial_gate")))):
        label, drawing = AFTER.find(rec)
        famous[when] = dict(id="famous", lat=GREAT["lat"], lon=GREAT["lon"], label=label if drawing else "building")  # "attraction" is a row too, but it only prints a name, and not on a building
    print(json.dumps(dict(box=SHORE["box"], records=out, famous=famous)))
    sys.exit()

if __name__ == "__main__":
    print("1. THE TABLE: labels that have a drawing of their own")
    for t in (BEFORE, AFTER):
        print(f"   {t.version}: {len(t.draw)} labels")
    print("   added  :", sorted(set(AFTER.draw) - set(BEFORE.draw)))
    print("   removed:", sorted(set(BEFORE.draw) - set(AFTER.draw)))
    print("   rows with the word gate in them:", {k: os.path.basename(v) for k, v in sorted(BEFORE.draw.items()) if "gate" in k})

    print("\n2. TWO GATES ON ONE SHORE, as recorded on", SHORE["fetched"][:10])
    for name, rec in (("the gate on the road", ROAD), ("the famous gate", GREAT)):
        t = rec["tags"]
        n = sum(v.lower().count("torii") for v in t.values())
        print(f"   {name}: {len(t)} details on its record, the word torii {n} times")
        print(f"      kind (man_made): {t.get('man_made')}   building: {t.get('building')}   second label: {t.get('ceremonial_gate')}")
        print(f"      table before September: {says(BEFORE, rec)}")
        print(f"      table now             : {says(AFTER, rec)}")

    print("\n3. THE FAMOUS GATE, one version of its record at a time, through the table as it is now")
    for v in HIST["great_gate_way_555763409"]:
        rec = dict(id="great", closed=True, tags=v["tags"])
        print(f"   v{v['version']:<2} {v['time']}  man_made={v['tags'].get('man_made')}, building={v['tags'].get('building')}:  {says(AFTER, rec)}")
    fixed = dict(GREAT, tags=dict(GREAT["tags"], man_made="ceremonial_gate"))
    print(f"   today's record with the one label put back: {says(AFTER, fixed)}")

    print("\n4. THE LANTERNS ON THE SAME SHORE (each one is named or noted as a lantern, in Japanese)")
    lamps = [r for r in SHORE["records"] if "\u706f\u7c60" in (r["tags"].get("name", "") + r["tags"].get("note", ""))]
    kinds = {}
    for r in lamps:
        k = "historic=toro" if r["tags"].get("historic") == "toro" else "man_made=" + str(r["tags"].get("man_made"))
        kinds.setdefault(k, []).append(AFTER.find(r)[1])
    print(f"   {len(lamps)} lanterns, " + ", ".join(f"{len(v)} labelled {k} ({sum(x is not None for x in v)} drawn)" for k, v in sorted(kinds.items())))

    print("\n5. EVERY GATE IN THE WORLD WITH THE LABEL (planet file of 7 December 2026)")
    WORLD = json.loads(text("gates-2026-12-07.json"))
    for t in (BEFORE, AFTER):
        as_gate = other = nothing = 0
        for gid, lat, lon, sort in WORLD["gates"]:
            tags = dict(WORLD["other_kinds"].get(gid, {}), man_made="ceremonial_gate")
            f, d = t.find(dict(id=gid, closed=None if gid.startswith("node") else True, tags=tags))
            as_gate += f == "man_made_ceremonial_gate"
            other += bool(d) and f != "man_made_ceremonial_gate"
            nothing += not d
        print(f"   {'table before September' if t is BEFORE else 'table now'}: {as_gate} of {len(WORLD['gates'])} drawn as a ceremonial gate, {other} as something else, {nothing} without a drawing")
    sorts = {}
    for g in WORLD["gates"]:
        sorts[g[3]] = sorts.get(g[3], 0) + 1
    print("   the sorts of gate:", ", ".join(f"{k or 'not said'} {v}" for k, v in sorted(sorts.items(), key=lambda x: -x[1])[:4]))
