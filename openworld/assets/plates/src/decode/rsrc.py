# Minimal reader for Godot 4 binary resources (decompressed RSCC stream, i.e. without the magic).
import struct
class R:
    def __init__(self, b, pos=0):
        self.b = b; self.p = pos
    def u32(self):
        v = struct.unpack_from('<I', self.b, self.p)[0]; self.p += 4; return v
    def i32(self):
        v = struct.unpack_from('<i', self.b, self.p)[0]; self.p += 4; return v
    def u64(self):
        v = struct.unpack_from('<Q', self.b, self.p)[0]; self.p += 8; return v
    def f32(self, n=1):
        v = struct.unpack_from('<%df' % n, self.b, self.p); self.p += 4 * n; return v if n > 1 else v[0]
    def f64(self, n=1):
        v = struct.unpack_from('<%dd' % n, self.b, self.p); self.p += 8 * n; return v if n > 1 else v[0]
    def s(self):
        n = self.u32(); v = self.b[self.p:self.p + n]; self.p += n
        return v.rstrip(b'\x00').decode('utf8')
    def raw(self, n):
        v = self.b[self.p:self.p + n]; self.p += n; return v

class Res:
    def __init__(self, b):
        r = self.r = R(b, 0)
        self.be, self.real64 = r.u32(), r.u32()
        self.vmaj, self.vmin, self.vfmt = r.u32(), r.u32(), r.u32()
        self.type = r.s()
        self.importmd = r.u64()
        self.flags = r.u32()
        if self.flags & 2: self.uid = r.u64()
        if self.flags & 4: self.script_class = r.s()
        r.p += 4 * 11  # reserved fields
        n = r.u32(); self.strings = [r.s() for _ in range(n)]
        n = r.u32(); self.ext = []
        for _ in range(n):
            t = r.s(); pth = r.s(); uid = r.u64() if self.flags & 2 else None
            self.ext.append((t, pth, uid))
        n = r.u32(); self.internal = [(r.s(), r.u64()) for _ in range(n)]
    def real(self, n):
        return self.r.f64(n) if self.real64 else self.r.f32(n)
    def var(self):
        r = self.r; t = r.u32()
        if t == 1: return None
        if t == 2: return bool(r.u32())
        if t == 3: return r.i32()
        if t == 40: return struct.unpack('<q', r.raw(8))[0]
        if t == 4: return r.f32()
        if t == 41: return r.f64()
        if t in (5, 44): return r.s()
        if t == 10: return ('V2',) + self.real(2)
        if t == 45: return ('V2i', r.i32(), r.i32())
        if t == 11: return ('R2',) + self.real(4)
        if t == 12: return ('V3',) + self.real(3)
        if t == 47: return ('V3i', r.i32(), r.i32(), r.i32())
        if t == 15: return ('AABB',) + self.real(6)
        if t == 16: return ('Basis',) + self.real(9)
        if t == 17: return ('T3D',) + self.real(12)
        if t == 20: return ('Color',) + r.f32(4)
        if t == 24:
            ot = r.u32()
            if ot == 0: return None
            if ot == 1: return ('ext', r.s(), r.s())
            if ot == 2: return ('int', r.u32())
            if ot == 3: return ('extidx', r.u32())
            raise ValueError('obj type %d' % ot)
        if t == 26:
            n = r.u32() & 0x7FFFFFFF
            d = {}
            for _ in range(n):
                k = self.var(); v = self.var()
                d[k if not isinstance(k, list) else str(k)] = v
            return d
        if t == 30:
            n = r.u32() & 0x7FFFFFFF
            return [self.var() for _ in range(n)]
        if t == 31:
            n = r.u32(); v = r.raw(n); r.p += (4 - n % 4) % 4; return ('bytes', v)
        if t == 32:
            n = r.u32(); return ('i32s', r.raw(4 * n))
        if t == 33:
            n = r.u32(); return ('f32s', r.raw(4 * n))
        if t == 36:
            n = r.u32(); return ('colors', r.raw(16 * n))
        if t == 35:
            n = r.u32(); return ('v3s', r.raw((8 if self.real64 else 4) * 3 * n))
        if t == 37:
            n = r.u32(); return ('v2s', r.raw((8 if self.real64 else 4) * 2 * n))
        raise ValueError('variant type %d at %d' % (t, r.p - 4))
    def resource(self, i):
        name, off = self.internal[i]
        self.r.p = off
        t = self.r.s()
        n = self.r.u32()
        props = {}
        for _ in range(n):
            k = self.strings[self.r.u32()]
            props[k] = self.var()
        return name, t, props
