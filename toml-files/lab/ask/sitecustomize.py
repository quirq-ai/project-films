# Writes down which .toml files a Python program opens, and every name it asks the parsed file for.
import os, sys
_log = os.environ.get("ASKLOG")
if _log:
    _fd = os.open(_log, os.O_WRONLY | os.O_CREAT | os.O_APPEND, 0o644)
    def _say(*a):
        os.write(_fd, ("\t".join(map(str, a)) + "\n").encode())
    def _hook(event, args):
        if event == "open" and isinstance(args[0], (str, bytes, os.PathLike)):
            p = os.fsdecode(args[0])
            if p.endswith(".toml") or p.endswith("/.config/black"):
                _say("open", os.path.abspath(p))
    sys.addaudithook(_hook)

    class Asked(dict):
        """A branch of the tree that writes down what it is asked for."""
        def __init__(self, d, path=()):
            super().__init__({k: Asked(v, path + (k,)) if isinstance(v, dict) else v for k, v in d.items()})
            self._p = path
        def _q(self, k):
            _say("ask", ".".join(self._p) or "(the file)", k, "yes" if dict.__contains__(self, k) else "no")
        def get(self, k, default=None):
            self._q(k); return dict.get(self, k, default)
        def __getitem__(self, k):
            self._q(k); return dict.__getitem__(self, k)
        def __contains__(self, k):
            self._q(k); return dict.__contains__(self, k)
        def items(self):
            _say("all", ".".join(self._p) or "(the file)"); return dict.items(self)
        def keys(self):
            _say("all", ".".join(self._p) or "(the file)"); return dict.keys(self)
        def __iter__(self):
            _say("all", ".".join(self._p) or "(the file)"); return dict.__iter__(self)
    def _wrap(mod):
        real = mod.loads
        def loads(s, **kw):
            return Asked(real(s, **kw))
        def load(f, **kw):
            b = f.read()
            return loads(b.decode() if isinstance(b, bytes) else b, **kw)
        mod.loads, mod.load = loads, load
    try:
        import tomllib; _wrap(tomllib)
    except ImportError: pass
    try:
        import tomli; _wrap(tomli)
    except ImportError: pass
