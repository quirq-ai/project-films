# words.json: every word of the film's voice, and when it is said, from the recorded takes.
#   words.py <film folder>
import json, pathlib, subprocess, sys
root = pathlib.Path(sys.argv[1]).resolve()
js = 'import("%s").then((m) => console.log(JSON.stringify(m.timing().segs.filter((s) => s.vo).map((s) => [s.voStart, s.vo.words]))))' % (root / "src/film.mjs").as_uri()
rows = [{"word": w["text"], "start": round(at + w["start"], 2), "end": round(at + w["end"], 2)}
        for at, words in json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout) for w in words]
print("[\n" + ",\n".join(json.dumps(r) for r in rows) + "\n]")
