import json, struct, sys
import numpy as np
def load(path):
    b = open(path, 'rb').read()
    magic, ver, length = struct.unpack_from('<4sII', b, 0)
    off = 12; js = None; binc = None
    while off < length:
        clen, ctype = struct.unpack_from('<I4s', b, off); off += 8
        chunk = b[off:off+clen]; off += clen
        if ctype == b'JSON': js = json.loads(chunk)
        elif ctype == b'BIN\x00': binc = chunk
    return js, binc
CT = {5126: ('f', 4), 5123: ('H', 2), 5125: ('I', 4), 5121: ('B', 1), 5122: ('h', 2)}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
def acc(js, binc, i):
    a = js['accessors'][i]; bv = js['bufferViews'][a['bufferView']]
    fmt, sz = CT[a['componentType']]; n = NC[a['type']]
    start = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    stride = bv.get('byteStride', sz * n)
    out = np.zeros((a['count'], n))
    for k in range(a['count']):
        out[k] = struct.unpack_from('<' + fmt * n, binc, start + k * stride)
    return out
def quat_mat(q):
    x, y, z, w = q
    return np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])
def local(n):
    M = np.eye(4)
    if 'matrix' in n: return np.array(n['matrix']).reshape(4, 4).T
    S = np.diag(n.get('scale', [1, 1, 1])); R = quat_mat(n.get('rotation', [0, 0, 0, 1])); T = n.get('translation', [0, 0, 0])
    M[:3, :3] = R @ S; M[:3, 3] = T
    return M
if __name__ == '__main__':
    js, binc = load(sys.argv[1])
    for i, n in enumerate(js['nodes']): print(i, n.get('name'), 'mesh', n.get('mesh'), 'children', n.get('children'), {k: n[k] for k in ('translation', 'rotation', 'scale') if k in n})
    for i, m in enumerate(js['meshes']):
        for p in m['primitives']:
            print('mesh', i, m.get('name'), 'verts', js['accessors'][p['attributes']['POSITION']]['count'], 'idx', js['accessors'][p['indices']]['count'] if 'indices' in p else None)
    print('scenes', js['scenes'])
