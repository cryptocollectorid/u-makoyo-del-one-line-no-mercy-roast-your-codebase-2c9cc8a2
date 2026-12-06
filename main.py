#!/usr/bin/env python3
"""One Line, No Mercy: Roast Your Codebase.

Writes a single one-line roast of a messy codebase to
$MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).

Python 3 standard library only. Deterministic: the same bytes on every run.
"""

import os

ROAST = (
    "Your TODOs are from 2019, doStuff() is 600 lines with zero tests, "
    "and the README just says 'it works on my machine' \u2014 this isn't "
    "a codebase, it's a cold case with a git history."
)


def main() -> None:
    output_dir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
    os.makedirs(output_dir, exist_ok=True)
    path = os.path.join(output_dir, "entry.txt")
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write(ROAST)


if __name__ == "__main__":
    main()
