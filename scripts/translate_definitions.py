#!/usr/bin/env python3
"""Generate Chinese reference translations for every English definition.

Uses Google Translate's public dictionary translation endpoint in batches.
Only definition text is translated; terms and the source definitions in
glossary.json/data.js remain untouched.

Usage:
    python scripts/translate_definitions.py
"""

from __future__ import annotations

import json
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path


API = "https://clients5.google.com/translate_a/t"
USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
BATCH_SIZE = 18
MAX_ATTEMPTS = 6

# A small set of human-reviewed corrections for short definitions where the
# machine translation is ambiguous or uses the wrong domain sense.
OVERRIDES = {
    "t143": "基于微管的细胞突起；运动形式通常具有 9+2 轴丝。",
    "t145": "高尔基体的顺面接收来自内质网的货物；反面负责分选并派送产物。",
    "t147": "随着蛋白质货物逐渐成熟，高尔基体扁囊从顺面推进到反面。",
    "t155": "RNA 以模板链为模板转录；编码链的序列除 T/U 差异外与 RNA 相同。",
    "t307": "染色的染色体带型，用于识别染色体并组装核型。",
    "t560": "降解携带提前终止密码子的许多 mRNA 的监控途径。",
    "t655": "原发性主动运输直接消耗能量；继发性主动运输利用储存在另一种离子梯度中的能量。",
    "t875": "蛋白质写入、识别并擦除表观遗传标记。",
    "t878": "来自 DNA 纤维的衍射图样，帮助揭示了双螺旋结构。",
}

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS = ROOT / "scripts"
GLOSSARY = SCRIPTS / "glossary.json"
PROGRESS = SCRIPTS / ".translation-progress.json"
JSON_OUT = SCRIPTS / "translations.json"
JS_OUT = ROOT / "translations.js"


def fetch_batch(texts: list[str]) -> list[str]:
    query = [("client", "dict-chrome-ex"), ("sl", "en"), ("tl", "zh-CN")]
    query.extend(("q", text) for text in texts)
    url = API + "?" + urllib.parse.urlencode(query)
    request = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "application/json,text/plain,*/*",
            "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
        },
    )
    last_error: Exception | None = None
    for attempt in range(1, MAX_ATTEMPTS + 1):
        try:
            with urllib.request.urlopen(request, timeout=35) as response:
                raw = response.read().decode("utf-8")
                data = json.loads(raw)
            if not isinstance(data, list) or len(data) != len(texts):
                raise ValueError(
                    f"Unexpected response shape: {type(data).__name__}, "
                    f"expected {len(texts)} items, got {len(data) if isinstance(data, list) else 'n/a'}"
                )
            cleaned: list[str] = []
            for item in data:
                if not isinstance(item, str) or not item.strip():
                    raise ValueError(f"Empty/non-string translation: {item!r}")
                cleaned.append(item.strip())
            return cleaned
        except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, ValueError, json.JSONDecodeError) as error:
            last_error = error
            if attempt == MAX_ATTEMPTS:
                break
            wait = min(30, 1.6 ** attempt) + (attempt * 0.17)
            print(f"  retry {attempt}/{MAX_ATTEMPTS - 1} after {wait:.1f}s: {error}", file=sys.stderr)
            time.sleep(wait)
    raise RuntimeError(f"Translation request failed for {len(texts)} texts: {last_error}")


def polish(text: str) -> str:
    """Light, conservative cleanup of common machine-translation artefacts."""
    text = " ".join(text.replace("\r", " ").replace("\n", " ").split())
    replacements = {
        "共动员": "共同动员",
        "前后图案": "前后模式",
        "图案形成": "模式形成",
        "图式形成": "模式形成",
    }
    for old, new in replacements.items():
        text = text.replace(old, new)
    return text.strip()


def main() -> int:
    glossary = json.loads(GLOSSARY.read_text(encoding="utf-8"))
    if len(glossary) != 886:
        print(f"Expected 886 glossary entries, found {len(glossary)}", file=sys.stderr)
        return 2

    cache: dict[str, str] = {}
    if PROGRESS.exists():
        try:
            cache = json.loads(PROGRESS.read_text(encoding="utf-8"))
        except (json.JSONDecodeError, OSError):
            cache = {}

    pending = [entry for entry in glossary if not str(cache.get(entry["id"], "")).strip()]
    print(f"Definitions to translate: {len(pending)} / {len(glossary)} (cached: {len(cache)})")

    for start in range(0, len(pending), BATCH_SIZE):
        batch = pending[start : start + BATCH_SIZE]
        texts = [entry["definition"] for entry in batch]
        translated = fetch_batch(texts)
        for entry, value in zip(batch, translated):
            cache[entry["id"]] = polish(value)
        PROGRESS.write_text(json.dumps(cache, ensure_ascii=False, indent=2), encoding="utf-8")
        done = min(len(pending), start + len(batch))
        print(f"  {done:3d}/{len(pending)} translated")
        time.sleep(0.28)

    definitions = {entry["id"]: OVERRIDES.get(entry["id"], cache.get(entry["id"], "")) for entry in glossary}
    missing = [key for key, value in definitions.items() if not value.strip()]
    if missing:
        print(f"Missing translations for: {', '.join(missing[:20])}", file=sys.stderr)
        return 1

    payload = {
        "provider": "Google Translate",
        "sourceLanguage": "en",
        "targetLanguage": "zh-CN",
        "note": "Machine-generated Chinese reference translations of the English definitions; the original English wording remains authoritative.",
        "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "count": len(definitions),
        "definitions": definitions,
    }
    JSON_OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    JS_OUT.write_text(
        "/* Generated by scripts/translate_definitions.py. Machine reference translations of the English definitions. */\n"
        "/* Original English terms and definitions live in data.js and remain unchanged. */\n"
        "window.BIOFLASH_TRANSLATIONS = "
        + json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
        + ";\n",
        encoding="utf-8",
        newline="\n",
    )
    print(f"Wrote {len(definitions)} Chinese definition translations to translations.js and scripts/translations.json")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
