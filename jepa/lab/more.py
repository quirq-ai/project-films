"""The JEPA film's lab, part two: the numbers a few frames draw, from the same seed-0 networks.

toy.py trains everything. This trains the seed-0 networks again (same seed, same steps, so the same
weights: the first line checks that against data.json) and asks them for:

  places  the eight numbers of the cup at each of its 25 places, and of the empty table
  clip    one clip, the cup at places 8, 10 and 12: what was written about picture 3, and what was
          guessed from pictures 1 and 2
  trace   one long clip, picture by picture, with the error of each guess: the cup slides with the
          leaves standing still, jumps 12 places, stands still, then every leaf is new each time
  expects for each picture of that clip, the place its guess points to: the nearest of the 26
          descriptions in "places" (25 places, and 25 for an empty table)
    python3 more.py <data.json> <more.json>     (Python 3 with torch)
"""
import importlib.util, json, pathlib, sys
import torch

spec = importlib.util.spec_from_file_location("toy", pathlib.Path(__file__).with_name("toy.py"))
toy = importlib.util.module_from_spec(spec); spec.loader.exec_module(toy)
data, out = json.load(open(sys.argv[1])), dict(arms={})
P = lambda *x: torch.tensor(x)
leaves = lambda seed: torch.Generator().manual_seed(seed)

SLIDE, JUMP, REST, SHAKE = list(range(2, 15)), [2], [2] * 5, [2] * 12
cup = SLIDE + JUMP + REST + SHAKE
kind = ["slide"] * len(SLIDE) + ["jump"] + ["rest"] * len(REST) + ["shake"] * len(SHAKE)
out["trace"] = dict(cup=cup, kind=kind)

for arm in ("none", "copy", "shape"):
    film = {}; desc, guess, _ = toy.watch(arm, 0, 1200, film)
    kept, now = torch.tensor(data["arms"][arm]["three"]["1200"]), film[1200][[3, 21, 25]]
    print(f"{arm:5s} same networks as data.json: largest difference in the three descriptions {(kept - now).abs().max():.5f}")
    with torch.no_grad():
        D = lambda im: desc(im.to(toy.DEV)).cpu(); G = lambda a, b: guess(a.to(toy.DEV), b.to(toy.DEV)).cpu()
        places = D(toy.photos(torch.tensor([*range(25), -1]), leaves(3)))
        g = leaves(11); a, b, c = (toy.photos(P(p), g) for p in (8, 10, 12))
        key, said = D(c)[0], G(a, b)[0]; err = (said - key).pow(2).mean().item()
        # the long clip: one set of leaves until the shaking starts, then new leaves in every picture
        g = leaves(12); still = toy.photos(P(-1), g)[0]; im = []
        for x, k in zip(cup, kind):
            p = toy.photos(P(x), g)[0]
            if k != "shake": s = toy.STAMP[x]; p = still * (1 - s) + s
            im.append(p)
        im = torch.stack(im); z, s = D(im), G(im[:-2], im[1:-1])
        trace = (s - z[2:]).pow(2).mean(1).tolist()
        near = torch.cdist(s, places).argmin(1).tolist(); seen = torch.cdist(z, places).argmin(1).tolist()
    out["arms"][arm] = dict(places=[[round(v, 4) for v in r] for r in places.tolist()], key=[round(v, 4) for v in key.tolist()],
                            said=[round(v, 4) for v in said.tolist()], err=err, trace=[None, None, *trace], expects=[None, None, *near])
    show = lambda v: " ".join(f"{x:+.2f}" for x in v)
    print(f"{arm:5s} clip 8, 10, 12   written about picture 3  {show(key)}\n{'':23s}guessed from 1 and 2     {show(said)}   error {err:.6f}")
    print(f"{arm:5s} cup at place 12         {show(places[12])}\n{'':6s}no cup                  {show(places[25])}")
    print(f"{arm:5s} trace, cup at        {' '.join(f'{v:2d}' for v in cup[2:])}\n{'':6s}its guess points to  {' '.join(f'{v:2d}' for v in near)}\n{'':6s}it reads             {' '.join(f'{v:2d}' for v in seen[2:])}")
    for k in ("slide", "jump", "rest", "shake"):
        e = [v for v, q in zip(trace, kind[2:]) if q == k]; print(f"{arm:5s} trace {k:5s} {len(e):2d} pictures, error {min(e):.6f} to {max(e):.6f}" + (f"   {[round(v, 4) for v in e]}" if k in ("jump", "rest") else ""))
json.dump(out, open(sys.argv[2], "w"), separators=(",", ":"))
