"""Refresh a bounded batch of public PlusD records from verified URLs."""
import argparse
from datetime import datetime
from html import unescape
import json
from pathlib import Path
import re
from time import sleep
from urllib.request import Request, urlopen
from urllib.robotparser import RobotFileParser

ROOT = Path(__file__).resolve().parent
ORIGIN = "https://wikileaks.org"
AGENT = "WikiAI"
SEEDS = ROOT / "plusd-lote.json"
OUTPUT = ROOT / "plusd-importado.json"


def download(url):
    with urlopen(Request(url, headers={"User-Agent": AGENT}), timeout=15) as response:
        if not response.geturl().startswith(ORIGIN + "/"):
            raise ValueError("Unexpected redirect: " + response.geturl())
        content = response.read(2_000_001)
        if len(content) > 2_000_000:
            raise ValueError("Page exceeds size limit: " + url)
        return content.decode(response.headers.get_content_charset() or "utf-8", errors="replace")


def field(page, name):
    match = re.search(
        rf'title="{name}">[^<]+</a></div>\s*<div class="s_val"[^>]*>([^<]+)',
        page,
    )
    if not match:
        raise ValueError(f"Missing PlusD field: {name}")
    return unescape(match[1]).strip()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--limit", type=int, choices=range(1, 51), default=50, metavar="1–50")
    args = parser.parse_args()
    seeds = json.loads(SEEDS.read_text(encoding="utf-8-sig"))
    robots = RobotFileParser()
    robots.parse(download(ORIGIN + "/robots.txt").splitlines())
    records = {entry["url"]: entry for entry in json.loads(OUTPUT.read_text(encoding="utf-8"))} if OUTPUT.exists() else {}
    for seed in seeds[:args.limit]:
        cable = seed["id"]
        if not re.fullmatch(r"[A-Z0-9]+_[a-z][0-9]*", cable):
            raise ValueError("Invalid cable ID")
        url = f"{ORIGIN}/plusd/cables/{cable}.html"
        if not robots.can_fetch(AGENT, url):
            raise ValueError("Blocked by robots.txt: " + url)
        sleep(max(1, robots.crawl_delay(AGENT) or 0))
        page = download(url)
        if field(page, "Canonical ID") != cable:
            raise ValueError("Unexpected cable ID for " + url)
        date = datetime.strptime(field(page, "Date").split(",")[0], "%Y %B %d").date().isoformat()
        records[url] = {**seed, "url": url, "date": date, "language": "en", "collection": "WikiLeaks · PlusD"}
        print(f"{cable} {date}", flush=True)
    temporary = OUTPUT.with_suffix(".tmp")
    temporary.write_text(json.dumps(sorted(records.values(), key=lambda row: row["url"]), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temporary.replace(OUTPUT)


if __name__ == "__main__":
    main()
