"""Crawl the local Puerto Claro fixture and search its SQLite index."""
import argparse
from collections import deque
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sqlite3
from urllib.parse import unquote, urljoin, urlsplit

BASE = Path(__file__).resolve().parent


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = []
        self.body = []
        self.links = []
        self.in_title = False
        self.in_body = False

    def handle_starttag(self, tag, attrs):
        if tag == "title":
            self.in_title = True
        elif tag in {"main", "h1", "p"}:
            self.in_body = True
        elif tag == "a":
            href = dict(attrs).get("href")
            if href:
                self.links.append(href)

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        elif tag in {"main", "h1", "p"}:
            self.in_body = False

    def handle_data(self, data):
        if data.strip():
            if self.in_title:
                self.title.append(data.strip())
            elif self.in_body:
                self.body.append(data.strip())


def crawl(root, limit=20):
    root = root.resolve()
    queue = deque(["/index.html"])
    visited = set()
    while queue and len(visited) < limit:
        url = queue.popleft()
        if url in visited:
            continue
        visited.add(url)
        path = (root / unquote(url.lstrip("/"))).resolve()
        if not path.is_relative_to(root) or path.suffix != ".html" or not path.is_file():
            continue
        page = Page()
        page.feed(path.read_text(encoding="utf-8"))
        yield url, " ".join(page.title), " ".join(page.body)
        for link in page.links:
            parsed = urlsplit(urljoin(url, link))
            if not parsed.scheme and not parsed.netloc:
                queue.append(parsed.path)


def rebuild(db):
    with db:
        db.execute("CREATE VIRTUAL TABLE IF NOT EXISTS pages USING fts5(url UNINDEXED, title, body)")
        db.execute("DELETE FROM pages")
        db.executemany("INSERT INTO pages VALUES (?, ?, ?)", crawl(BASE))


def search(db, question, limit=4):
    stop = {"cual", "es", "el", "la", "de", "del", "y", "que", "con", "en", "a", "las", "los"}
    words = re.findall(r"[^\W_]+", question.casefold())
    query = " OR ".join(f'"{word}"' for word in words if word not in stop)
    if not query:
        return []
    return db.execute(
        "SELECT url, title, body FROM pages WHERE pages MATCH ? ORDER BY bm25(pages), url LIMIT ?",
        (query, limit),
    ).fetchall()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--db", default=":memory:")
    parser.add_argument("--query")
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--export", type=Path)
    args = parser.parse_args()
    with sqlite3.connect(args.db) as db:
        rebuild(db)
        if args.check:
            count = db.execute("SELECT COUNT(*) FROM pages").fetchone()[0]
            if count != 5:
                raise SystemExit(f"Expected 5 pages, got {count}")
            cases = json.loads((BASE / "casos.json").read_text(encoding="utf-8"))
            for case in cases:
                urls = {row[0] for row in search(db, case["pregunta"], limit=3)}
                missing = set(case["fuentesEsperadas"]) - urls
                if missing:
                    raise SystemExit(f"Missing sources for {case['pregunta']}: {sorted(missing)}")
                print(f"OK {case['pregunta']}")
        if args.export:
            rows = db.execute("SELECT url, title, body FROM pages WHERE url != '/index.html' ORDER BY url")
            documents = [dict(url=url.lstrip("/"), title=title, text=body) for url, title, body in rows]
            documents.extend(json.loads((BASE / "plusd-costa-rica.json").read_text(encoding="utf-8-sig")))
            imported = BASE / "plusd-importado.json"
            if imported.exists():
                documents.extend(json.loads(imported.read_text(encoding="utf-8")))
            args.export.write_text(json.dumps(documents, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        if args.query is not None:
            print(json.dumps(search(db, args.query), ensure_ascii=False))


if __name__ == "__main__":
    main()
