#!/usr/bin/env python3
# Enforce WCAG AA body-text contrast on a generated site.config.ts.
# Reads brand.ink / brand.paper; if their contrast is < 4.5:1, rewrites ink to
# the better of black/white against paper. Always exits 0 (never blocks a build).
import re
import sys


def _lum(hexc: str) -> float:
    hexc = hexc.lstrip("#")
    if len(hexc) == 3:
        hexc = "".join(c * 2 for c in hexc)
    r, g, b = (int(hexc[i : i + 2], 16) / 255 for i in (0, 2, 4))

    def f(c: float) -> float:
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def _contrast(a: str, b: str) -> float:
    la, lb = _lum(a), _lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def main() -> int:
    path = sys.argv[1]
    try:
        s = open(path).read()
    except OSError as e:
        print(f"contrast: cannot read {path} ({e}); skipped")
        return 0

    mi = re.search(r"ink:\s*['\"](#[0-9a-fA-F]{3,8})['\"]", s)
    mp = re.search(r"paper:\s*['\"](#[0-9a-fA-F]{3,8})['\"]", s)
    if not (mi and mp):
        print("contrast: ink/paper not found; skipped")
        return 0

    ink, paper = mi.group(1), mp.group(1)
    c = _contrast(ink, paper)
    if c >= 4.5:
        print(f"contrast OK ({c:.2f}:1)")
        return 0

    best = "#111111" if _contrast("#111111", paper) >= _contrast("#FFFFFF", paper) else "#FFFFFF"
    s = s[: mi.start(1)] + best + s[mi.end(1) :]
    with open(path, "w") as fh:
        fh.write(s)
    print(f"contrast FIX: ink {ink}->{best} vs paper {paper} (was {c:.2f}:1, now {_contrast(best, paper):.2f}:1)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
