# Decompress a Godot RSCC (FileAccessCompressed, zstd) file to raw bytes.
import struct, subprocess, sys
def rscc(path):
    b = open(path, 'rb').read()
    assert b[:4] == b'RSCC', b[:4]
    mode, bs, total = struct.unpack_from('<III', b, 4)
    n = (total + bs - 1) // bs
    sizes = struct.unpack_from('<%dI' % n, b, 16)
    off = 16 + 4 * n
    out = bytearray()
    for s in sizes:
        blk = b[off:off + s]
        off += s
        r = subprocess.run(['zstd', '-d', '-c', '-q'], input=blk, capture_output=True)
        if r.returncode != 0:
            raise SystemExit('zstd failed: ' + r.stderr.decode())
        out += r.stdout
    assert len(out) == total, (len(out), total)
    return bytes(out), mode, bs, total
if __name__ == '__main__':
    raw, mode, bs, total = rscc(sys.argv[1])
    print('mode', mode, 'block', bs, 'total', total, 'head', raw[:64])
    open(sys.argv[2], 'wb').write(raw)
