"""One small computer, from asked-for to asleep to awake again. Everything it prints is measured.

story.py day    starts it, uses it and puts it to sleep. When this ends, nothing is running.
story.py wake   any time later: a new computer, filled with the old memory.
"""
import base64, json, os, re, shutil, sys, time
from vm import Computer, new_disk, ms, size

TIMES = int(os.environ.get("TIMES", "20"))
CODE = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "add.sh"), "rb").read()


def start(disk, name):
    c = Computer(name, disk)
    c.con.until(rb"READY\r?\n")
    c.ready = time.perf_counter() - c.born
    c.eye.until(rb"READY\r?\n")
    return c


def run_code(c):
    c.con.say(f"echo {base64.b64encode(CODE).decode()} | base64 -d > add.sh; sh add.sh")


def send(c, n):
    c.con.say(str(n))
    return c.con.until(rb"total \d+\r?\n").strip()


def clock(c):
    """How long it says it has been on (in seconds, to the microsecond), and what time it thinks it is."""
    on, now = c.look("sed -n 's/^now at \\([0-9]*\\) nsecs/\\1/p' /proc/timer_list; date +%s").split()
    return int(on) / 1e9, int(now)


def at(t):
    return time.strftime("%H:%M:%S", time.gmtime(t))


def alive(pid):
    return os.system(f"ps -p {pid} >/dev/null") == 0


def day():
    print(f"\n== 1. From asking to ready, {TIMES} times, in ms")
    took = []
    for i in range(TIMES):
        new_disk("t.qcow2")
        c = start("t.qcow2", "t")
        took.append(c.ready)
        c.end()
    print(ms(took))

    print("\n== 2. One computer, made for one piece of code")
    print(CODE.decode().rstrip())
    new_disk("a.qcow2")
    a = start("a.qcow2", "a")
    print(f"\nready {a.ready * 1000:.0f} ms after it was asked for; on this Mac it is program {a.p.pid}")
    print("inside: " + a.look("uname -sr") + ", on for " + a.look("cut -d' ' -f1 /proc/uptime") + " s, "
          + a.look("nproc") + " processor, " + a.look("awk '/MemTotal/{printf \"%d MB\", $2/1000}' /proc/meminfo") + " of memory")
    print("inside, the files of this Mac:  ls /Users  ->  " + a.look("ls /Users"))
    print("inside, the files of its own user:  ls -A /root | wc -l  ->  " + a.look("ls -A /root | wc -l"))
    print("inside, a way out:  wget http://1.1.1.1  ->  " + a.look("wget -T 3 -q -O- http://1.1.1.1"))
    run_code(a)
    for n in (12, 20, 8):
        print(f"send {n:>2}  ->  {send(a, n)}")
    print("the total is on its disk in:  grep -rl 40 /root | wc -l  ->  " + a.look("grep -rl 40 /root | wc -l") + " files")

    print("\n== 3. Asleep")
    up0, now0 = clock(a)
    wrote = a.sleep_into("a.memory")
    t0 = time.time()
    print(f"its own clock said {at(now0)} UTC, and it had been on for {up0:.3f} s")
    print(f"its memory was written to a file in {wrote * 1000:.0f} ms; program {a.p.pid} is " + ("still there" if alive(a.p.pid) else "gone"))
    print("left behind: a.memory, " + size("a.memory"))
    print("left behind: a.qcow2 (what changed on its disk), " + size("a.qcow2"))
    shutil.copy("a.memory", "w.memory"); shutil.copy("a.qcow2", "w.qcow2")
    json.dump({"on": up0, "clock": now0, "gone_at": t0}, open("asleep.json", "w"))


def wake():
    print("\n== 4. Awake in a new one")
    old = json.load(open("asleep.json"))
    b = Computer("b", "a.qcow2", asleep="a.memory")
    b.carry_on()
    answer = send(b, 2)
    took = time.perf_counter() - b.born
    gap = time.time() - old["gone_at"]
    print(f"asleep for {gap / 60:.1f} minutes; on this Mac it is now program {b.p.pid}")
    print(f"send  2  ->  {answer}   ({took * 1000:.0f} ms after the new one was asked for)")
    up1, now1 = clock(b)
    print(f"its own clock says {at(now1)} UTC; this Mac says {at(time.time())} UTC")
    print(f"by its own count it has been on for {up1:.3f} s, before the sleep it was {old['on']:.3f} s: the whole sleep took {up1 - old['on']:.3f} s")
    b.end()

    print("\n== 5. The same code in a fresh computer, not a woken one")
    new_disk("f.qcow2")
    f = start("f.qcow2", "f")
    run_code(f)
    print(f"send  2  ->  {send(f, 2)}")
    f.end()

    print(f"\n== 6. From asking for the sleeping one to its answer, {TIMES} times, in ms")
    took = []
    for i in range(TIMES):
        w = Computer("w", "w.qcow2,snapshot=on", asleep="w.memory")
        w.carry_on()
        assert send(w, 2) == "total 42"
        took.append(time.perf_counter() - w.born)
        w.end()
    print(ms(took) + f"; it said total 42 all {TIMES} times")


if __name__ == "__main__":
    {"day": day, "wake": wake}[sys.argv[1]]()
