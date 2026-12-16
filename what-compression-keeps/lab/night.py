"""The film's example: one made-up winter night at a lighthouse, as a plain text log.

One line a minute from each of three things: the lamp, the wind (in knots) and the door.
16:00 to 07:59 is 960 minutes, so 2,880 lines. The lamp goes dark at 02:13 and is lit again
from 04:27. The wind is a storm that peaks after two, with a small random step every minute,
whole numbers only, so the file comes out the same on any machine.

    python3 -I night.py [seed] > night.log        (the film uses seed 3)
"""
import random
import sys

# the wind each hour heads for, in knots, from 16:00 to 07:00
HEADING = [14, 15, 16, 18, 20, 22, 25, 28, 32, 36, 39, 38, 33, 26, 19, 14]
START, END = 16 * 60, 32 * 60                      # minutes since midnight; 32:00 is 08:00
DARK, LIT = 26 * 60 + 13, 28 * 60 + 27             # 02:13 and 04:27


def night(seed=3, outage=True):
    rng = random.Random(seed)
    wind, lines = 14, []
    for t in range(START, END):
        clock = "%02d:%02d" % (t // 60 % 24, t % 60)
        goal = HEADING[t // 60 - 16]
        wind += rng.randrange(-2, 3) + (1 if goal > wind + 1 else -1 if goal < wind - 1 else 0)
        wind = max(10, wind)
        dark = outage and DARK <= t < LIT
        lines += ["%s lamp %s" % (clock, "dark" if dark else "lit"),
                  "%s wind %d" % (clock, wind),
                  "%s door shut" % clock]
    return ("\n".join(lines) + "\n").encode()


if __name__ == "__main__":
    sys.stdout.write(night(int(sys.argv[1]) if len(sys.argv) > 1 else 3).decode())
