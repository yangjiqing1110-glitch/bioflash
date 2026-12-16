#!/usr/bin/env python3
"""Extract the glossary from the supplied HTML into the site's data file.

Usage:
    python scripts/extract.py <path-to-Glossary.html>

Only the Python standard library is required. The extractor reads the visible
text of each article's .term and .definition nodes, preserves the source order
and letter groups, and never rewrites the glossary wording.
"""

from __future__ import annotations

import hashlib
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path


class GlossaryParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.entries: list[dict[str, str]] = []
        self.letter = ""
        self.in_article = False
        self.current: dict[str, str] | None = None
        self.capture: str | None = None
        self.buffer: list[str] = []

    @staticmethod
    def _attrs(attrs: list[tuple[str, str | None]]) -> dict[str, str]:
        return {key: value or "" for key, value in attrs}

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = self._attrs(attrs)
        classes = values.get("class", "").split()
        if tag == "section" and "letter-group" in classes:
            self.letter = values.get("data-letter", "")
        elif tag == "article" and "entry" in classes:
            self.in_article = True
            self.current = {
                "kind": values.get("data-kind", ""),
                "letter": self.letter,
            }
        elif self.in_article and tag == "h3" and "term" in classes:
            self.capture = "term"
            self.buffer = []
        elif self.in_article and tag == "p" and "definition" in classes:
            self.capture = "definition"
            self.buffer = []

    def handle_data(self, data: str) -> None:
        if self.capture:
            self.buffer.append(data)

    def handle_endtag(self, tag: str) -> None:
        if self.capture and tag in {"h3", "p"}:
            if self.current is not None:
                self.current[self.capture] = re.sub(
                    r"[ \t\r\n]+", " ", "".join(self.buffer)
                ).strip()
            self.capture = None
            self.buffer = []
        elif tag == "article" and self.in_article:
            if self.current is not None:
                self.entries.append(self.current)
            self.current = None
            self.in_article = False
        elif tag == "section" and self.letter:
            self.letter = ""


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: python scripts/extract.py <path-to-Glossary.html>", file=sys.stderr)
        return 2

    source = Path(sys.argv[1]).resolve()
    parser = GlossaryParser()
    parser.feed(source.read_text(encoding="utf-8"))
    parser.close()

    entries: list[dict[str, object]] = []
    for index, raw in enumerate(parser.entries, start=1):
        term = raw.get("term", "")
        definition = raw.get("definition", "")
        kind = raw.get("kind", "")
        letter = raw.get("letter", "")
        if not term or not definition or kind not in {"core", "extra"} or not letter:
            raise ValueError(f"Malformed entry at source index {index}: {raw!r}")
        entries.append(
            {
                "id": f"t{index:03d}",
                "term": term,
                "definition": definition,
                "kind": kind,
                "letter": letter,
            }
        )

    core = sum(entry["kind"] == "core" for entry in entries)
    extra = sum(entry["kind"] == "extra" for entry in entries)
    if len({entry["term"].casefold() for entry in entries}) != len(entries):
        raise ValueError("Duplicate terms found; study progress IDs would be ambiguous")
    if len({entry["definition"] for entry in entries}) != len(entries):
        raise ValueError("Duplicate definitions found; quiz distractors would be ambiguous")
    if len(entries) != 886 or core != 641 or extra != 245:
        raise ValueError(
            f"Unexpected glossary counts: total={len(entries)}, core={core}, extra={extra}"
        )

    digest = hashlib.sha256(
        json.dumps(
            [[e["term"], e["definition"], e["kind"], e["letter"]] for e in entries],
            ensure_ascii=False,
            separators=(",", ":"),
        ).encode("utf-8")
    ).hexdigest()

    out_dir = Path(__file__).resolve().parent.parent
    data_js = (
        "/* Generated from Glossary.html by scripts/extract.py. Do not edit by hand. */\n"
        f"/* {len(entries)} entries — {core} Core, {extra} Extra. SHA-256: {digest} */\n"
        "window.BIOFLASH_DATA = "
        + json.dumps(entries, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )
    (out_dir / "data.js").write_text(data_js, encoding="utf-8", newline="\n")

    # A plain JSON copy is handy for auditing or reusing the structured content.
    (out_dir / "scripts" / "glossary.json").write_text(
        json.dumps(entries, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    print(f"Extracted {len(entries)} entries: core={core}, extra={extra}")
    print(f"Letters: {len({e['letter'] for e in entries})}; SHA-256: {digest}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
