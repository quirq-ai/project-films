"""Run Black once and write down every name its options look up in the settings it was given."""
import sys

import black
import click

asked = []
real = click.Context.lookup_default


def lookup(self, name, call=True):
    value = real(self, name, call)
    if self.default_map is not None:  # None: nothing was taken from a file, so there is nothing to ask
        asked.append((name, value))
    return value


click.Context.lookup_default = lookup
options = [p.name for p in black.main.params if isinstance(p, click.Option)]
default = next(p.default for p in black.main.params if p.name == "line_length")
try:
    black.main(["week.py"], standalone_mode=False)
except SystemExit:
    pass
except click.ClickException as e:
    print("stopped:", e.format_message())
got = [(n, v) for n, v in asked if v is not None]
print(f"names Black knows: {len(options)}; its own line length: {default}")
print(f"of those, it asked the file for: {len({n for n, _ in asked} & set(options))}; times it asked for line_length: {sum(n == 'line_length' for n, _ in asked)}")
if asked:
    print("the ones it settles before it reads the file:", " ".join(sorted(set(options) - {n for n, _ in asked})))
print("answered:", got or "none")
if "--list" in sys.argv:
    print("the names:", " ".join(options))
