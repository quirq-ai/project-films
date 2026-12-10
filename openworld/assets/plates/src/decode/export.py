# Exports the real island data the plates draw, from the repo's committed files.
#
#   python3 -I assemble.py <repo>/world/terrain        -> heights.npy, control.npy (cwd)
#   python3 -I export.py <repo> <dir with heights.npy> -> ../data/*.json
#
# island.json  contours of the decoded heightmap (8 m grid), the 12 beacons, the camp, the peak
# section.json a section through the camp and the highest point: heights every 2 m, the ground
#              class from the control map, and the real trees within 12 m of the line
# camp.json    the 220 m navmesh square around the camp: 2 m contours, trees and rocks
# truck.json   the Kenney truck mesh (art/kenney/vehicle-truck-yellow.glb) at the scene's 1.45
#              scale: crease edges in side and plan view, and the wheel centres
# Numbers only; nothing here is invented. Positions are metres in Godot's frame (x east, z south).

import json, os, struct, subprocess, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from rsrc import Res
import glb

REPO, NPY = sys.argv[1], sys.argv[2]
OUT = os.path.join(HERE, '..', 'data')
os.makedirs(OUT, exist_ok=True)
H = np.load(os.path.join(NPY, 'heights.npy')).astype(np.float64)   # [z + 1024, x + 1024]
C = np.load(os.path.join(NPY, 'control.npy'))
info = json.load(open(os.path.join(REPO, 'world', 'world_info.json')))
spawn = info['spawn']


def h_at(x, z):
    """Bilinear height at world (x, z)."""
    fx, fz = x + 1024, z + 1024
    x0, z0 = int(np.floor(fx)), int(np.floor(fz))
    tx, tz = fx - x0, fz - z0
    a, b = H[z0, x0], H[z0, x0 + 1]
    c, d = H[z0 + 1, x0], H[z0 + 1, x0 + 1]
    return (a * (1 - tx) + b * tx) * (1 - tz) + (c * (1 - tx) + d * tx) * tz


def blur(g, r=1):
    """Box blur of radius r (edges clamped)."""
    p = np.pad(g, r, mode='edge')
    out = np.zeros_like(g)
    n = 2 * r + 1
    for dz in range(n):
        for dx in range(n):
            out += p[dz:dz + g.shape[0], dx:dx + g.shape[1]]
    return out / (n * n)


def contours(g, level, x0, z0, step):
    """Marching squares: polylines (lists of [x, z] metres) where g crosses level."""
    ny, nx = g.shape
    above = g > level
    segs = []
    def pt(kind, i, j):
        if kind == 'h':   # edge between (i, j) and (i, j + 1)
            a, b = g[i, j], g[i, j + 1]
            t = (level - a) / (b - a)
            return (x0 + (j + t) * step, z0 + i * step)
        a, b = g[i, j], g[i + 1, j]   # 'v': between (i, j) and (i + 1, j)
        t = (level - a) / (b - a)
        return (x0 + j * step, z0 + (i + t) * step)
    lo = np.minimum(np.minimum(g[:-1, :-1], g[:-1, 1:]), np.minimum(g[1:, :-1], g[1:, 1:]))
    hi = np.maximum(np.maximum(g[:-1, :-1], g[:-1, 1:]), np.maximum(g[1:, :-1], g[1:, 1:]))
    for i, j in zip(*np.nonzero((lo <= level) & (hi > level))):
        T, R, B, L = ('h', i, j), ('v', i, j + 1), ('h', i + 1, j), ('v', i, j)
        code = above[i, j] * 8 + above[i, j + 1] * 4 + above[i + 1, j + 1] * 2 + above[i + 1, j] * 1
        centre = (g[i, j] + g[i, j + 1] + g[i + 1, j] + g[i + 1, j + 1]) / 4 > level
        table = {1: [(L, B)], 2: [(B, R)], 3: [(L, R)], 4: [(T, R)], 6: [(T, B)], 7: [(L, T)],
                 8: [(L, T)], 9: [(T, B)], 11: [(T, R)], 12: [(L, R)], 13: [(B, R)], 14: [(L, B)],
                 5: [(L, T), (B, R)] if not centre else [(L, B), (T, R)],
                 10: [(L, B), (T, R)] if not centre else [(L, T), (B, R)]}
        segs += table.get(code, [])
    adj = {}
    for a, b in segs:
        adj.setdefault(a, []).append(b)
        adj.setdefault(b, []).append(a)
    seen, lines = set(), []
    for start in list(adj):
        if start in seen:
            continue
        # walk to one end first so open lines come out whole
        end, prev = start, None
        while True:
            nxt = [n for n in adj[end] if n != prev]
            if not nxt or nxt[0] == start:
                break
            prev, end = end, nxt[0]
            if end == start:
                break
        line, prev, cur = [end], None, end
        seen.add(end)
        while True:
            nxt = [n for n in adj[cur] if n != prev and n not in seen]
            if not nxt:
                if len(line) > 2 and start in adj[cur] and line[0] in adj[cur]:
                    line.append(line[0])
                break
            prev, cur = cur, nxt[0]
            seen.add(cur)
            line.append(cur)
        lines.append([pt(*k) for k in line])
    return lines


def simplify(pts, tol):
    """Douglas-Peucker."""
    if len(pts) < 3:
        return pts
    a, b = np.array(pts[0]), np.array(pts[-1])
    ab = b - a
    L = np.hypot(*ab)
    P = np.array(pts)
    if L < 1e-9:
        d = np.hypot(*(P - a).T)
    else:
        d = np.abs(ab[0] * (P[:, 1] - a[1]) - ab[1] * (P[:, 0] - a[0])) / L
    i = int(np.argmax(d))
    if d[i] > tol:
        return simplify(pts[:i + 1], tol)[:-1] + simplify(pts[i:], tol)
    return [pts[0], pts[-1]]


def r1(v):
    return round(float(v), 1)


# ------------------------------------------------------------------ trees and rocks
def rscc(path):
    b = open(path, 'rb').read()
    mode, bs, total = struct.unpack_from('<III', b, 4)
    n = (total + bs - 1) // bs
    sizes = struct.unpack_from('<%dI' % n, b, 16)
    off = 16 + 4 * n
    return subprocess.run(['zstd', '-d', '-c', '-q'], input=b[off:off + sum(sizes)], capture_output=True, check=True).stdout


trees = {1: [], 2: []}   # mesh id: [(x, y, z, scale)]
rocks = []
tdir = os.path.join(REPO, 'world', 'terrain')
for f in sorted(os.listdir(tdir)):
    if not f.endswith('.res'):
        continue
    res = Res(rscc(os.path.join(tdir, f)))
    main = [i for i, (n, o) in enumerate(res.internal) if n.startswith('res://')][0]
    props = res.resource(main)[2]
    ox, oz = props['location'][1] * 256, props['location'][2] * 256   # instances are region-local
    for mesh, cells in props.get('instances', {}).items():
        mesh = int(mesh)
        if mesh == 0:
            continue
        for cell, arr in cells.items():
            for t in arr[0]:
                sc = float(np.linalg.norm([t[1], t[4], t[7]]))
                p = (t[10] + ox, t[11], t[12] + oz, sc)
                (trees[mesh] if mesh in trees else rocks).append(p)
print('pines', len(trees[1]), 'oaks', len(trees[2]), 'rocks', len(rocks))
col = np.fromfile(os.path.join(REPO, 'world', 'colliders.bin'), dtype='<f4').reshape(-1, 5)
ct = col[col[:, 4] < 0.5]
mine = np.array([(x, z) for x, y, z, s in trees[1] + trees[2]])
# every tree instance has a collider at the same place (cross-check)
d = np.hypot(*(np.sort(mine, axis=0) - np.sort(ct[:, [0, 2]], axis=0)).T).max()
print('colliders.bin trees', len(ct), 'max sorted offset %.3f m' % d)

# ------------------------------------------------------------------ island.json
STEP = 8
g = blur(H[::STEP, ::STEP], 1)
iz, ix = np.unravel_index(np.argmax(H), H.shape)
levels = [-18, -10, -4, 0] + list(range(20, 241, 20))
iso = {}
for L in levels:
    lines = [simplify(l, 1.2 if L <= 0 else 2.0) for l in contours(g, L + (0.01 if L == 0 else 0), -1024, -1024, STEP)]
    lines = [[[r1(x), r1(z)] for x, z in l] for l in lines if len(l) >= 3 and (L > 0 or len(l) > 8)]
    iso[L] = lines
    print('level', L, len(lines), 'lines', sum(len(l) for l in lines), 'points')
json.dump({
    'source': 'world/terrain/*.res decoded (8 m grid, 3x3 box blur); world/world_info.json',
    'size': info['size'], 'levels': levels, 'contours': iso,
    'beacons': [[r1(b[0]), r1(b[1]), r1(b[2])] for b in info['beacons']],
    'spawn': [r1(v) for v in spawn],
    'peak': [int(ix) - 1024, r1(H[iz, ix]), int(iz) - 1024],
}, open(os.path.join(OUT, 'island.json'), 'w'))

# ------------------------------------------------------------------ section.json
# From the south coast, through the camp and the highest point, to the north coast.
A = np.array([spawn[0], spawn[2]], float)
Bp = np.array([ix - 1024, iz - 1024], float)
u = (Bp - A) / np.linalg.norm(Bp - A)
# walk both ways from the camp until well out to sea
def reach(sign):
    s = 0.0
    while True:
        p = A + u * s * sign
        if abs(p[0]) > 1000 or abs(p[1]) > 1000 or (h_at(*p) < -8 and s > 200):
            return s
        s += 2.0
s0, s1 = -reach(-1), reach(1)
samples = []
for s in np.arange(s0, s1 + 0.1, 2.0):
    x, z = A + u * s
    xi, zi = int(round(x)) + 1024, int(round(z)) + 1024
    c = int(C[zi, xi])
    auto = c & 1
    blend = (c >> 14) & 255
    h = h_at(x, z)
    kind = 'sea' if h < 0 else ('land' if auto else ('sand' if blend < 128 else 'shore-grass'))
    samples.append([r1(s - s0), r1(h), kind])
nrm = np.array([-u[1], u[0]])
near = []
for mesh, lst in trees.items():
    for x, y, z, sc in lst:
        v = np.array([x, z]) - A
        along, off = float(v @ u), float(v @ nrm)
        if s0 <= along <= s1 and abs(off) <= 12:
            near.append([r1(along - s0), r1(y), 'pine' if mesh == 1 else 'oak', round(sc, 2)])
near.sort()
print('section', r1(s1 - s0), 'm,', len(samples), 'samples,', len(near), 'trees within 12 m')
json.dump({
    'source': 'heights and control map from world/terrain/*.res; trees from their instances',
    'from': [r1(v) for v in A + u * s0], 'to': [r1(v) for v in A + u * s1], 'dir': [round(float(v), 4) for v in u],
    'camp_at': r1(-s0), 'peak_at': r1(float((Bp - A) @ u) - s0), 'length': r1(s1 - s0),
    'samples': samples, 'trees': near,
}, open(os.path.join(OUT, 'section.json'), 'w'))

# ------------------------------------------------------------------ camp.json
R = 110
cx, cz = int(round(spawn[0])), int(round(spawn[2]))
sub = H[cz - R + 1024:cz + R + 1025, cx - R + 1024:cx + R + 1025]
gb = blur(sub, 2)
camp_iso = {}
for L in range(26, 49, 2):
    lines = [simplify(l, 0.6) for l in contours(gb, L, -R, -R, 1)]
    camp_iso[L] = [[[r1(x), r1(z)] for x, z in l] for l in lines if len(l) >= 3]
ct_near = []
for mesh, lst in trees.items():
    for x, y, z, sc in lst:
        if abs(x - spawn[0]) <= R and abs(z - spawn[2]) <= R:
            ct_near.append([r1(x - spawn[0]), r1(z - spawn[2]), 'pine' if mesh == 1 else 'oak', round(sc, 2)])
rk_near = [[r1(x - spawn[0]), r1(z - spawn[2]), round(sc, 2)] for x, y, z, sc in rocks if abs(x - spawn[0]) <= R and abs(z - spawn[2]) <= R]
gz, gx = np.gradient(sub)
print('camp square: h %.1f..%.1f, max slope %.1f deg, %d trees, %d rocks, nearest tree %.1f m' % (
    sub.min(), sub.max(), np.degrees(np.arctan(np.hypot(gx, gz))).max(), len(ct_near), len(rk_near),
    min(np.hypot(t[0], t[1]) for t in ct_near)))
json.dump({
    'source': 'world/terrain/*.res decoded (1 m grid, 5x5 box blur); tree and rock instances',
    'half': R, 'contours': camp_iso, 'trees': ct_near, 'rocks': rk_near,
    'h_range': [r1(sub.min()), r1(sub.max())],
}, open(os.path.join(OUT, 'camp.json'), 'w'))

# ------------------------------------------------------------------ truck.json
js, binc = glb.load(os.path.join(REPO, 'art', 'kenney', 'vehicle-truck-yellow.glb'))
S = 1.45   # scenes/vehicle.tscn:29
edges_side, edges_plan, wheels = [], [], []
for ni in js['scenes'][0]['nodes']:
    node = js['nodes'][ni]
    M = glb.local(node)
    for prim in js['meshes'][node['mesh']]['primitives']:
        P = glb.acc(js, binc, prim['attributes']['POSITION'])
        P = (np.c_[P, np.ones(len(P))] @ M.T)[:, :3] * S
        I = glb.acc(js, binc, prim['indices']).astype(int).reshape(-1, 3)
        # weld by position so crease detection sees shared edges
        key = {tuple(np.round(p, 4)): k for k, p in enumerate(P)}
        idx = np.array([[key[tuple(np.round(P[v], 4))] for v in tri] for tri in I])
        nrm_ = np.cross(P[idx[:, 1]] - P[idx[:, 0]], P[idx[:, 2]] - P[idx[:, 0]])
        nl = np.linalg.norm(nrm_, axis=1)
        ok = nl > 1e-12
        idx, nrm_ = idx[ok], nrm_[ok] / nl[ok, None]
        emap = {}
        for t, tri in enumerate(idx):
            for a, b in ((tri[0], tri[1]), (tri[1], tri[2]), (tri[2], tri[0])):
                emap.setdefault((min(a, b), max(a, b)), []).append(t)
        for (a, b), ts in emap.items():
            crease = len(ts) == 1 or any(np.dot(nrm_[ts[0]], nrm_[t]) < np.cos(np.radians(28)) for t in ts[1:])
            if not crease:
                continue
            pa, pb = P[a], P[b]
            edges_side.append([r1(pa[2] * 100), r1(pa[1] * 100), r1(pb[2] * 100), r1(pb[1] * 100)])
            edges_plan.append([r1(pa[2] * 100), r1(pa[0] * 100), r1(pb[2] * 100), r1(pb[0] * 100)])
        if node['name'].startswith('wheel'):
            c = P.mean(axis=0)
            wheels.append({'name': node['name'], 'centre_cm': [r1(v * 100) for v in c],
                           'radius_cm': r1((P[:, 1].max() - P[:, 1].min()) * 50)})
def dedupe(es):
    seen, out = set(), []
    for e in es:
        k = tuple(e) if (e[0], e[1]) <= (e[2], e[3]) else (e[2], e[3], e[0], e[1])
        k = tuple(round(v) for v in k)
        if k not in seen and (abs(e[0] - e[2]) > 0.5 or abs(e[1] - e[3]) > 0.5):
            seen.add(k)
            out.append(e)
    return out
edges_side, edges_plan = dedupe(edges_side), dedupe(edges_plan)
print('truck edges: side', len(edges_side), 'plan', len(edges_plan), 'wheels', wheels)
json.dump({'source': 'art/kenney/vehicle-truck-yellow.glb at scale 1.45 (scenes/vehicle.tscn:29); centimetres, z forward',
           'side': edges_side, 'plan': edges_plan, 'wheels': wheels}, open(os.path.join(OUT, 'truck.json'), 'w'))
