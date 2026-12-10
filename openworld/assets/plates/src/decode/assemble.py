# Assemble the island's committed heightmap (64 Terrain3D regions) into one 2048 x 2048 array,
# plus the control map and the foliage instance counts. Read only; writes into this folder.
import sys, os, struct, subprocess, json, re
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rsrc import Res
SRC = sys.argv[1]
def rscc(path):
    b = open(path, 'rb').read()
    assert b[:4] == b'RSCC'
    mode, bs, total = struct.unpack_from('<III', b, 4)
    n = (total + bs - 1) // bs
    sizes = struct.unpack_from('<%dI' % n, b, 16)
    off = 16 + 4 * n
    data = b[off:off + sum(sizes)]
    out = subprocess.run(['zstd', '-d', '-c', '-q'], input=data, capture_output=True, check=True).stdout
    assert len(out) == total
    return out
H = np.full((2048, 2048), np.nan, dtype=np.float32)
C = np.zeros((2048, 2048), dtype=np.uint32)
counts = {}
locs = []
ranges = {}
for f in sorted(os.listdir(SRC)):
    if not f.endswith('.res'): continue
    res = Res(rscc(os.path.join(SRC, f)))
    main = [i for i, (n, o) in enumerate(res.internal) if n.startswith('res://')][0]
    _, t, props = res.resource(main)
    loc = props['location']
    rs = props['region_size']
    hm = res.resource(props['height_map'][1])[2]['data']
    cm = res.resource(props['control_map'][1])[2]['data']
    assert hm['format'] == 'RFloat' and hm['width'] == rs
    h = np.frombuffer(hm['data'][1], dtype='<f4').reshape(rs, rs)
    c = np.frombuffer(cm['data'][1], dtype='<u4').reshape(rs, rs)
    x0 = (loc[1] + 4) * rs; z0 = (loc[2] + 4) * rs
    H[z0:z0 + rs, x0:x0 + rs] = h
    C[z0:z0 + rs, x0:x0 + rs] = c
    locs.append((f, loc[1], loc[2]))
    ranges[f] = props['height_range'][1:]
    for mesh, cells in props.get('instances', {}).items():
        for cell, arr in cells.items():
            # arr = [transforms, colors, modified?]
            counts[mesh] = counts.get(mesh, 0) + len(arr[0])
np.save('heights.npy', H)
np.save('control.npy', C)
print('regions', len(locs), 'x', sorted(set(l[1] for l in locs)), 'z', sorted(set(l[2] for l in locs)))
print('nan', int(np.isnan(H).sum()))
print('min %.2f max %.2f' % (np.nanmin(H), np.nanmax(H)))
iz, ix = np.unravel_index(np.nanargmax(H), H.shape)
print('highest at world x=%d z=%d h=%.2f' % (ix - 1024, iz - 1024, H[iz, ix]))
print('land (h>0) fraction %.4f' % (np.mean(H > 0)))
print('instances per mesh id', counts)
json.dump({'counts': {str(k): v for k, v in counts.items()}, 'locs': locs}, open('assemble.json', 'w'))
