"""The JEPA film's lab: one small world, a cup on a table with leaves in the window behind it.

Pictures are 32 x 32 grey pixels. The cup stands at one of 25 places, or is missing. The leaves are
new in every picture, as if in the wind, so nothing can predict them.

  1. WATCH  A small network sees two pictures of a sliding cup and guesses something about the third.
            draw   the third picture itself, pixel by pixel
            none   the third picture's description (8 numbers), written by the network itself: no guard
            copy   the same, but a slow copy of the network writes it, and is never corrected
            quick  the same as copy, but the copy always keeps up: it is not slow
            shape  no copy: the descriptions of each batch must look like a round cloud (SIGReg's idea)
  2. PUSH   The network is frozen. A second, smaller one learns from 4,000 pushes what a push does to
            the description.
  3. PLAN   Given a goal picture, try 300 plans of 6 pushes in imagination (a steady push with a
            wobble), refine 5 times, carry out the one whose end is nearest, look again: three looks
            in all. Reached = the cup ends within 1 pixel of the goal.

Every version of a seed starts from the same weights and sees the same clips. Descriptions in none,
copy and quick are scaled to one size, and the round cloud has that size too, so the errors compare.
Everything is made up and seeded. It shows a mechanism on a toy: it is not evidence about photos.
    python3 toy.py <data.json> [seeds] [steps]     (Python 3 with torch)
"""
import copy, json, math, platform, sys
import torch, torch.nn as nn, torch.nn.functional as F

DEV = "mps" if torch.backends.mps.is_available() else "cpu"
S, PLACES, OUT = 32, 25, 8
torch.set_num_threads(4)

# ---- the world -------------------------------------------------------------------------------
CUP = torch.zeros(7, 8); CUP[:, :6] = 1; CUP[1:5, 6:8] = 1; CUP[2:4, 6:7] = 0
ROOM = torch.full((S, S), 0.30); ROOM[26:] = 0.55
STAMP = torch.stack([F.pad(CUP, (i, S - 8 - i, 19, S - 26)) for i in range(PLACES)])
WINDOW = torch.zeros(S, S, dtype=torch.bool); WINDOW[2:14, 4:28] = True

def photos(x, g):
    """x: the cup's place, 0 to 24, or -1 for an empty table."""
    im = ROOM.repeat(len(x), 1, 1)
    im[:, 2:14, 4:28] = torch.rand(len(x), 6, 12, generator=g).repeat_interleave(2, 1).repeat_interleave(2, 2)
    cup = STAMP[x.clamp(min=0)] * (x >= 0).float()[:, None, None]
    return im * (1 - cup) + cup

def clips(n, g):
    """Three pictures of a cup sliding at a steady speed; some tables are empty."""
    v = torch.randint(-4, 5, (n,), generator=g); x2 = torch.randint(0, PLACES, (n,), generator=g)
    inside = (x2 - v).clamp(0, 24).eq(x2 - v) & (x2 + v).clamp(0, 24).eq(x2 + v)
    v = torch.where(inside, v, 0); gone = torch.rand(n, generator=g) < 0.08
    return [torch.where(gone, -1, x) for x in (x2 - v, x2, x2 + v)]

# ---- the networks ----------------------------------------------------------------------------
class Reader(nn.Module):
    """A picture in, its description out: 8 numbers."""
    def __init__(s, c=16):
        super().__init__()
        s.net = nn.Sequential(nn.Conv2d(1, c, 4, 2, 1), nn.GELU(), nn.Conv2d(c, 2 * c, 4, 2, 1), nn.GELU(),
                              nn.Conv2d(2 * c, 4 * c, 4, 2, 1), nn.GELU(), nn.Flatten(),
                              nn.Linear(64 * c, 128), nn.GELU(), nn.Linear(128, OUT))
    def forward(s, im): return s.net((im[:, None] - 0.45) * 2)

@torch.no_grad()
def fresh(seed):
    """An untrained reader whose descriptions already differ: each number has mean 0 and spread 1."""
    torch.manual_seed(seed); read = Reader().to(DEV); g = torch.Generator().manual_seed(4000 + seed); last = read.net[-1]
    z = read(photos(torch.randint(-1, PLACES, (2000,), generator=g), g).to(DEV))
    last.bias -= z.mean(0); last.weight /= z.std(0)[:, None]; last.bias /= z.std(0)
    return read

def mlp(i, o, h=128): return nn.Sequential(nn.Linear(i, h), nn.GELU(), nn.Linear(h, h), nn.GELU(), nn.Linear(h, o))
def one_size(z): return F.layer_norm(z, (OUT,))
def same(z): return z

def off_round(z, g, dirs=64, knots=17):
    """How far a batch of descriptions is from a round Gaussian cloud: look along random directions
    and compare each shadow with a bell curve (Epps-Pulley, the test SIGReg uses). About 1 is round."""
    a = torch.randn(z.size(1), dirs, generator=g); a = (a / a.norm(dim=0)).to(z.device)
    t = torch.linspace(0, 3, knots, device=z.device); w = torch.full((knots,), 2 * 3 / (knots - 1), device=z.device); w[[0, -1]] /= 2
    bell = torch.exp(-t ** 2 / 2); xt = (z @ a)[..., None] * t
    return (((xt.cos().mean(0) - bell) ** 2 + xt.sin().mean(0) ** 2) @ (w * bell)).mean() * len(z)

def slope(k, steps, warm=1): return min(1, (k + 1) / warm) * (0.05 + 0.95 * 0.5 * (1 + math.cos(math.pi * k / steps)))

# ---- 1. watch --------------------------------------------------------------------------------
SEEN = (0, 10, 20, 30, 40, 60, 80, 100, 150, 200, 300, 400, 600, 800, 1000)

def watch(arm, seed, steps, film, batch=256, lr=1e-3, weight=0.01):
    read = fresh(seed); g = torch.Generator().manual_seed(1000 + seed); slow = copy.deepcopy(read).requires_grad_(False)
    guess = mlp(2 * OUT, S * S if arm == "draw" else OUT).to(DEV); fit = one_size if arm in ("none", "copy", "quick") else same
    opt = torch.optim.AdamW([*read.parameters(), *guess.parameters()], lr, weight_decay=0.01); curve = []
    writer = slow if arm in ("copy", "quick") else read; desc = lambda im: fit(writer(im))
    for k in range(steps):
        if k in SEEN: film[k] = look(desc)
        for q in opt.param_groups: q["lr"] = lr * slope(k, steps, 100)
        a, b, c = (photos(x, g).to(DEV) for x in clips(batch, g))
        za, zb = fit(read(torch.cat([a, b]))).chunk(2); said = guess(torch.cat([za, zb], 1)); extra = 0
        if arm == "draw": key = c.flatten(1)
        elif writer is slow:
            with torch.no_grad(): key = desc(c)
        else: key = desc(c)
        if arm == "shape": extra = weight * (off_round(za, g) + off_round(zb, g) + off_round(key, g)) / 3
        err = (said - key).pow(2).mean(); opt.zero_grad(); (err + extra).backward(); opt.step()
        if writer is slow:
            old = 0.99 + 0.01 * k / steps if arm == "copy" else 0.0              # the share of its past self it keeps
            with torch.no_grad():
                for p, q in zip(slow.parameters(), read.parameters()): p.lerp_(q, 1 - old)
        if k % 10 == 0 or k == steps - 1: curve.append((k, err.item()))
    film[steps] = look(desc)
    return desc, lambda a, b: guess(torch.cat([fit(read(a)), fit(read(b))], 1)), curve

@torch.no_grad()
def look(desc):
    """The descriptions of 312 pictures: each place and the empty table, 12 times, with new leaves each time."""
    return desc(photos(torch.tensor([*range(PLACES), -1]).repeat(12), torch.Generator().manual_seed(3)).to(DEV)).cpu()

def apart(z): return (z - z.mean(0)).pow(2).sum(1).mean().sqrt().item()

@torch.no_grad()
def check(arm, desc, guess):
    g = torch.Generator().manual_seed(7); D = lambda x: desc(photos(x, g).to(DEV)).cpu(); r = {}
    z = D(torch.arange(PLACES).repeat(40)).reshape(40, PLACES, OUT); mid = z.mean(0)
    r["cup"], r["leaves"] = apart(mid), (z - mid).pow(2).sum(2).mean().sqrt().item()     # how far each moves a description
    x = torch.randint(0, PLACES, (1000,), generator=g)                                   # fresh pictures: which place's is nearest?
    r["where"] = (torch.cdist(D(x).double(), mid.double()).argmin(1) == x).float().mean().item() * 100
    r["round"] = off_round(D(x[:256]), torch.Generator().manual_seed(8)).item()
    if guess:
        n = 1000; v = torch.randint(-4, 5, (n,), generator=g); x2 = torch.randint(8, 17, (n,), generator=g); x3 = x2 + v
        a, b, c = photos(x2 - v, g), photos(x2, g), photos(x3, g)
        still = torch.where(WINDOW, b, c); jump = photos(torch.where(x3 < 12, x3 + 12, x3 - 12), g)
        said = guess(a.to(DEV), b.to(DEV)).cpu(); miss = lambda im: (said - (im.flatten(1) if arm == "draw" else desc(im.to(DEV)).cpu())).pow(2)
        r["still"], r["shaken"], r["jump"] = (miss(im).mean().item() for im in (still, c, jump))
        if arm == "draw": e = miss(c).reshape(n, S, S); r["in_window"] = (e[:, WINDOW].sum() / e.sum()).item() * 100
    return r

# ---- 2. push ---------------------------------------------------------------------------------
def push(desc, seed, n=4000, steps=1500, batch=256):
    torch.manual_seed(500 + seed); g = torch.Generator().manual_seed(2000 + seed)
    x = torch.randint(0, PLACES, (n,), generator=g); a = torch.randint(-4, 5, (n,), generator=g)
    with torch.no_grad(): z, after = desc(photos(x, g).to(DEV)), desc(photos((x + a).clamp(0, 24), g).to(DEV))
    f = mlp(OUT + 1, OUT).to(DEV); opt = torch.optim.AdamW(f.parameters(), 1e-3, weight_decay=0); seen = torch.cat([z, (a.float() / 4)[:, None].to(DEV)], 1)
    for k in range(steps):
        for q in opt.param_groups: q["lr"] = 1e-3 * slope(k, steps)
        i = torch.randint(0, n, (batch,), generator=g).to(DEV)
        err = (f(seen[i]) - after[i]).pow(2).mean(); opt.zero_grad(); err.backward(); opt.step()
    return lambda z, a: f(torch.cat([z, (a.float() / 4)[:, None].to(DEV)], 1))

# ---- 3. plan ---------------------------------------------------------------------------------
@torch.no_grad()
def plan(desc, step, seed, start=None, goal=None, tries=100, N=300, H=6, rounds=5, keep=30, looks=3):
    g = torch.Generator().manual_seed(3000 + seed)
    if start is None:
        start = torch.randint(0, PLACES, (tries,), generator=g); goal = torch.randint(0, PLACES, (tries,), generator=g)
        goal = torch.where((goal - start).abs() < 6, (start + 12) % PLACES, goal)
    T = len(start); x, path, first = start.clone(), [start.tolist()], None
    if desc: aim = desc(photos(goal, g).to(DEV))
    for _ in range(looks):
        if not desc: a = torch.randint(-4, 5, (T, H), generator=g)                      # random pushes, for comparison
        else:
            mean, std = torch.zeros(T, H), torch.full((T, H), 2.6); z0 = desc(photos(x, g).to(DEV))
            for _ in range(rounds):
                cand = (mean[:, None] + std[:, None] * (0.9 * torch.randn(T, N, 1, generator=g) + 0.44 * torch.randn(T, N, H, generator=g))).round().clamp(-4, 4)
                z = z0[:, None].expand(-1, N, -1).reshape(T * N, OUT)
                for h in range(H): z = step(z, cand[:, :, h].reshape(-1))
                end = (z.reshape(T, N, OUT) - aim[:, None]).norm(dim=2).cpu()
                if first is None: first = [[p.tolist(), round(e.item(), 6)] for p, e in zip(cand[0].int(), end[0])]
                best = cand.gather(1, end.topk(keep, 1, largest=False).indices[..., None].expand(-1, -1, H)); mean, std = best.mean(1), best.std(1) + 0.2
            a = mean.round().int()
        for h in range(H): x = (x + a[:, h]).clamp(0, 24).long(); path.append(x.tolist())
    miss = (x - goal).abs().float()
    return (miss <= 1).float().mean().item() * 100, path, first

# ---- run it ----------------------------------------------------------------------------------
if __name__ == "__main__":
    out, seeds, steps = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 5, int(sys.argv[3]) if len(sys.argv) > 3 else 1200
    print(f"Python {platform.python_version()}, torch {torch.__version__}, {platform.system()} {platform.machine()}, device {DEV}")
    print(f"{seeds} seeds, {steps} steps of {256} clips each; a description is {OUT} numbers\n")
    grid = lambda im, d=2: [[round(v, d) for v in row] for row in im.tolist()]
    data, table = dict(photo={k: grid(photos(torch.tensor([p]), torch.Generator().manual_seed(3))[0]) for k, p in (("left", 3), ("right", 21), ("none", -1))}, arms={}), []
    for arm in ("draw", "none", "copy", "quick", "shape", "untrained"):
        for seed in range(seeds):
            film = {}
            if arm == "untrained": desc, guess, curve = fresh(seed), None, []; film[0] = look(desc)
            else: desc, guess, curve = watch(arm, seed, steps, film)
            r = check(arm, desc, guess); step = push(desc, seed); r["reached"], _, _ = plan(desc, step, seed)
            for k, e in curve: r.update({n: e for n, at in (("e0", 0), ("e100", 100), ("end", steps - 1)) if k == at})
            r["first"], r["last"] = apart(film[min(film)]), apart(film[max(film)]); table.append((arm, r))
            print(f"{arm:9s} seed {seed}  " + (f"error {r['e0']:.2f}, {r['e100']:.6f} at step 100, {r['end']:.6f} at the end;  " if curve else "") +
                  f"descriptions {r['first']:.2f} apart, then {r['last']:.4f};  cup moves one {r['cup']:.4f}, leaves {r['leaves']:.4f};  finds the cup {r['where']:.1f}%;  reaches the goal {r['reached']:.0f}%", flush=True)
            if seed == 0:
                _, path, first = plan(desc, step, 0, torch.tensor([3]), torch.tensor([20]))
                both = torch.cat([film[min(film)], film[max(film)]]).double(); axes = torch.linalg.svd(both - both.mean(0), full_matrices=False).Vh[:2].T
                data["arms"][arm] = dict(curve=curve, map={k: grid(z.double() @ axes, 4) for k, z in film.items()}, three={k: grid(z[[3, 21, 25]], 4) for k, z in film.items()},
                                         apart={k: round(apart(z), 4) for k, z in film.items()}, path=[p[0] for p in path], plans=first, check=r)
                if arm == "draw":
                    g = torch.Generator().manual_seed(5); a, b, c = (photos(torch.tensor([p]), g) for p in (6, 10, 14))
                    with torch.no_grad(): data["drawn"] = dict(seen=[grid(a[0]), grid(b[0])], truth=grid(c[0]), guess=grid(guess(a.to(DEV), b.to(DEV)).cpu().reshape(S, S)))
    for seed in range(seeds): table.append(("random", dict(reached=plan(None, None, seed)[0])))
    get = lambda arm, k: [r[k] for a, r in table if a == arm]
    span = lambda v, f: f"{format(min(v), f)} to {format(max(v), f)}"
    ratio = lambda arm, a, b: [p / q for p, q in zip(get(arm, a), get(arm, b))]
    print(f"\n=== all {seeds} seeds, lowest to highest")
    for arm in ("draw", "none", "copy", "quick", "shape"):
        print(f"{arm:9s} error at step 0 {span(get(arm, 'e0'), '.2f')};  at step 100 {span(get(arm, 'e100'), '.6f')};  at the end {span(get(arm, 'end'), '.6f')}")
    for arm in ("none", "copy", "quick", "shape", "draw", "untrained"):
        print(f"{arm:9s} finds the cup in a fresh picture {span(get(arm, 'where'), '.1f')}% (pure guessing: 4%);  the cup's place moves a description {span(ratio(arm, 'cup', 'leaves'), '.1f')} times as far as new leaves")
    print(f"draw      share of the error at the end that is in the window {span(get('draw', 'in_window'), '.1f')}%")
    for arm in ("copy", "shape"): print(f"{arm:9s} error at the end {span([p / q for p, q in zip(get(arm, 'end'), get('none', 'end'))], '.0f')} times that of none, seed by seed")
    print("\n=== surprise: the error on the third picture, as a multiple of the usual error")
    for arm in ("none", "copy", "shape", "draw"): print(f"{arm:9s} every leaf shaken x{span(ratio(arm, 'shaken', 'still'), '.2f')};  the cup jumps 12 places x{span(ratio(arm, 'jump', 'shaken'), '.1f')}")
    print("\n=== plan: the cup ends within 1 pixel of the goal, tries out of 100 in each seed")
    for arm in ("none", "copy", "quick", "shape", "draw", "untrained", "random"): print(f"{arm:9s} {span(get(arm, 'reached'), '.0f')}")
    print("\n=== seed 0: the descriptions of three pictures, before and after")
    for arm in ("none", "copy", "shape"):
        for k in (0, steps):
            for name, z in zip(("cup left", "cup right", "no cup"), data["arms"][arm]["three"][k]): print(f"{arm:6s} step {k:4d}  {name:9s} " + " ".join(f"{v:+7.3f}" for v in z))
    print("\n=== seed 0: how far apart the descriptions of 312 pictures are, by step")
    for arm in ("none", "copy", "quick", "shape"): print(f"{arm:6s} " + "  ".join(f"{k}:{v}" for k, v in data["arms"][arm]["apart"].items()))
    print("\n=== seed 0: from place 3 to the goal picture's place 20")
    for arm in ("none", "copy", "shape"):
        ends = [e for _, e in data["arms"][arm]["plans"]]
        print(f"{arm:6s} places after each push {data['arms'][arm]['path']};  the first 300 plans end {min(ends):.4f} to {max(ends):.4f} from the goal")
    json.dump(data, open(out, "w"), separators=(",", ":"))
