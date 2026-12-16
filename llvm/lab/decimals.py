"""One decimal sum, exactly: what the numbers really add up to, and what 32 bits can keep.
The same thousand sums as the C program in step 12, in 32-bit arithmetic worked out here.

python3 decimals.py > decimals.txt      (saved in lab/; the two ends must equal step 12)
"""
import struct
from decimal import Decimal as D, getcontext
from fractions import Fraction as F

getcontext().prec = 40
f32 = lambda x: struct.unpack("f", struct.pack("f", x))[0]


def add(s, a):
    exact = F(s) + F(a)
    return f32(float(exact)), D(exact.numerator) / D(exact.denominator)


s = 0.0
for k in range(1, 1001):
    a = f32(1 / k)
    kept, exact = add(s, a)
    if k == 100:
        print(f"sum 100: {D(s):.10f} + {D(a):.10f} = {exact:.10f}, kept {D(kept):.10f}")
    s = kept
print(f"first to last: {s:.7f}")
t = 0.0
for k in range(1000, 0, -1):
    t = add(t, f32(1 / k))[0]
print(f"last to first: {t:.7f}")
