"""Write plainly made-up Claude Code sessions for the film's LOCAL RUN.

Every project, prompt, file name and number here is invented for the film. The files
follow the line shape of the repo's own test factories (tests/conftest.py,
assistant_line and user_tool_result) and land under <home>/.claude/projects/, where
Argus 0.7.0 looks for them (adapters/claude_code/discover.py).

  python3 make-sessions.py <scratch-home>

Turn 5 of the first session is the turn the film prices on its plate:
fresh input 1,500, output 900, cache read 40,000, cache write (5 min) 2,000,
model claude-opus-5-5, which pricing table 2026-10-04 prices at $0.042.
"""
from __future__ import annotations

import json
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

HOME = Path(sys.argv[1])
ROOT = HOME / ".claude" / "projects"


def iso(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")


def usage(fresh: int, out: int, cread: int, cw5: int, cw1: int = 0) -> dict:
    return {
        "input_tokens": fresh,
        "output_tokens": out,
        "cache_read_input_tokens": cread,
        "cache_creation_input_tokens": cw5 + cw1,
        "cache_creation": {"ephemeral_5m_input_tokens": cw5, "ephemeral_1h_input_tokens": cw1},
        "service_tier": "standard",
    }


class Session:
    def __init__(self, sid: str, cwd: str, start: datetime, model: str, sidechain: bool = False, tag: str = ""):
        self.sid, self.cwd, self.t, self.model, self.sidechain = sid, cwd, start, model, sidechain
        self.tag = tag or sid[-4:]
        self.lines: list[dict] = []
        self.n = 0

    def _base(self, kind: str) -> dict:
        self.n += 1
        d = {
            "type": kind,
            "sessionId": self.sid,
            "uuid": f"{self.tag}-line-{self.n:03d}",
            "timestamp": iso(self.t),
            "cwd": self.cwd,
            "version": "2.1.300",
            "userType": "external",
            "entrypoint": "cli",
            "isSidechain": self.sidechain,
        }
        return d

    def prompt(self, text: str, gap: int = 20) -> None:
        self.t += timedelta(seconds=gap)
        d = self._base("user")
        d["message"] = {"role": "user", "content": text}
        self.lines.append(d)

    def turn(self, mid: str, u: dict, text: str, tools: list[tuple[str, dict, bool]] = (), gap: int = 25) -> None:
        self.t += timedelta(seconds=gap)
        d = self._base("assistant")
        content = [{"type": "text", "text": text}]
        for i, (name, inp, _err) in enumerate(tools):
            content.append({"type": "tool_use", "id": f"toolu_{mid}_{i}", "name": name, "input": inp})
        d["message"] = {"id": mid, "model": self.model, "role": "assistant", "content": content,
                        "stop_reason": "tool_use" if tools else "end_turn", "usage": u}
        self.lines.append(d)
        if tools:
            self.t += timedelta(seconds=6)
            r = self._base("user")
            r["message"] = {"role": "user", "content": [
                {"type": "tool_result", "tool_use_id": f"toolu_{mid}_{i}", "is_error": err,
                 "content": "Exit code 1: 2 tests failed (made-up output)" if err else "ok (made-up output)"}
                for i, (_n, _inp, err) in enumerate(tools)]}
            self.lines.append(r)

    def write(self, path: Path) -> None:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text("".join(json.dumps(x, separators=(",", ":")) + "\n" for x in self.lines))


DEMO = "/Users/demo/projects"
day = datetime(2026, 12, 10, 14, 2, 0, tzinfo=timezone.utc)

# 1 · demo-shop, the featured session (12 turns, one sub-agent, one failing Bash call)
sid = "00000000-0000-4000-8000-00000000d301"
T1 = "List every TODO comment in src/ and group them by file. (A made-up demo task.)"
T2 = "Explain how the cart total is computed in src/cart.py. (A made-up demo task.)"
T3 = "Run the test suite and report which tests fail. (A made-up demo task.)"
T4 = "Draft a one-line changelog entry for the coupon field. (A made-up demo task.)"
s = Session(sid, f"{DEMO}/demo-shop", day, "claude-opus-5-5")
s.prompt("Made-up demo task: add a coupon field to the cart page of demo-shop.")
plan = [
    # (fresh, out, cache read, cache write 5m, tools)
    (2400, 620, 0, 18000, [("Read", {"file_path": "src/cart.py"}, False)]),
    (900, 410, 18000, 2100, [("Grep", {"pattern": "def total"}, False)]),
    (1100, 540, 20100, 1800, [("Agent", {"subagent_type": "Explore", "description": "Find TODOs", "prompt": T1}, False),
                               ("Agent", {"subagent_type": "Explore", "description": "Explain totals", "prompt": T2}, False)]),
    (1300, 760, 21900, 2400, [("Read", {"file_path": "src/coupons.py"}, False)]),
    (1500, 900, 40000, 2000, [("Edit", {"file_path": "src/cart.py"}, False)]),  # the priced turn
    (800, 380, 42000, 1600, [("Bash", {"command": "pytest -q"}, False)]),
    (1200, 1150, 43600, 2600, [("Edit", {"file_path": "src/coupons.py"}, False),
                                ("Agent", {"subagent_type": "general-purpose", "description": "Run tests", "prompt": T3}, False)]),
    (700, 300, 46200, 1200, [("Bash", {"command": "pytest -q"}, True)]),
    (1600, 980, 47400, 2900, [("Edit", {"file_path": "tests/test_cart.py"}, False)]),
    (600, 260, 50300, 1100, [("Bash", {"command": "pytest -q"}, False),
                              ("Agent", {"subagent_type": "general-purpose", "description": "Changelog", "prompt": T4}, False)]),
    (900, 720, 51400, 1500, []),
    (500, 410, 52900, 900, []),
]
for i, (fr, out, cr, cw, tools) in enumerate(plan, start=1):
    s.turn(f"msg_demo_d301_{i:02d}", usage(fr, out, cr, cw), f"Step {i} of the made-up demo.", tools, gap=35 + 7 * i)
s.write(ROOT / "-Users-demo-projects-demo-shop" / f"{sid}.jsonl")

# its sub-agents: sidechain transcripts under <sid>/subagents/ (agent 3 hits a failing test run)
subs = [
    ("agent-demo01", 3, "claude-haiku-4-5", T1, [
        ((3200, 210, 0, 0), "Searching src/ for TODO comments.", [("Grep", {"pattern": "TODO"}, False)]),
        ((1400, 180, 3200, 0), "Reading the three files with TODOs.", [("Read", {"file_path": "src/cart.py"}, False)]),
        ((900, 340, 4600, 0), "Found 7 TODOs in 3 files (made-up result).", []),
    ]),
    ("agent-demo02", 3, "claude-haiku-4-5", T2, [
        ((2600, 190, 0, 0), "Opening src/cart.py.", [("Read", {"file_path": "src/cart.py"}, False)]),
        ((1100, 520, 2600, 0), "The total is the sum of line prices less discounts (made-up result).", []),
    ]),
    ("agent-demo03", 9, "claude-sonnet-5", T3, [
        ((4100, 260, 0, 0), "Running the tests.", [("Bash", {"command": "pytest -q"}, True)]),
        ((1800, 230, 4100, 0), "Retrying one test file.", [("Bash", {"command": "pytest -q tests/test_cart.py"}, True)]),
        ((1500, 610, 5900, 0), "Two tests fail in tests/test_cart.py (made-up result).", []),
    ]),
    ("agent-demo04", 13, "claude-haiku-4-5", T4, [
        ((1900, 160, 0, 0), "Reading the last changelog entries.", [("Read", {"file_path": "CHANGELOG.md"}, False)]),
        ((700, 120, 1900, 0), "Added: coupon field on the cart page (made-up result).", []),
    ]),
]
for tag, minute, model, task, turns in subs:
    a = Session(sid, f"{DEMO}/demo-shop", day + timedelta(minutes=minute), model, sidechain=True, tag=tag)
    a.prompt(task, gap=0)
    for j, (u, text, tools) in enumerate(turns, start=1):
        a.turn(f"msg_demo_d301_{tag[-2:]}_{j}", usage(*u), text, tools, gap=22)
    a.write(ROOT / "-Users-demo-projects-demo-shop" / sid / "subagents" / f"{tag}.jsonl")

# 2 to 5 · a few more made-up sessions so the archive is not a single row
more = [
    ("00000000-0000-4000-8000-00000000d302", "demo-shop", datetime(2026, 12, 9, 10, 15, tzinfo=timezone.utc), "claude-opus-5-5", 8),
    ("00000000-0000-4000-8000-00000000d303", "sample-notes", datetime(2026, 12, 8, 16, 40, tzinfo=timezone.utc), "claude-sonnet-5", 15),
    ("00000000-0000-4000-8000-00000000d304", "example-cli", datetime(2026, 12, 7, 9, 5, tzinfo=timezone.utc), "claude-opus-5-5", 6),
    ("00000000-0000-4000-8000-00000000d305", "sample-notes", datetime(2026, 12, 5, 13, 30, tzinfo=timezone.utc), "claude-sonnet-5", 10),
]
for sid2, proj, start, model, n in more:
    x = Session(sid2, f"{DEMO}/{proj}", start, model)
    x.prompt(f"Made-up demo task for {proj}.")
    for i in range(1, n + 1):
        cr = 0 if i == 1 else 14000 + 2600 * i
        tools = [("Read", {"file_path": f"src/file{i}.py"}, False)] if i % 3 else [("Bash", {"command": "make test"}, False)]
        x.turn(f"msg_demo_{sid2[-4:]}_{i:02d}", usage(600 + 90 * i, 300 + 45 * i, cr, 14000 if i == 1 else 900 + 60 * i), f"Made-up step {i}.", tools, gap=40)
    x.write(ROOT / f"-Users-demo-projects-{proj}" / f"{sid2}.jsonl")

print(f"wrote made-up sessions under {ROOT}")
