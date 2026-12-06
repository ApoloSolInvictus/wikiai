"""Build and search the public PlusD document index."""
import argparse
import json
from pathlib import Path
import re
import sqlite3

BASE = Path(__file__).resolve().parent


def load_documents():
    documents = {}
    for name in ("plusd-costa-rica.json", "plusd-importado.json"):
        path = BASE / name
        if not path.exists() and name == "plusd-importado.json":
            continue
        for document in json.loads(path.read_text(encoding="utf-8-sig")):
            url = document["url"]
            if not re.fullmatch(r"https://wikileaks\.org/plusd/cables/[A-Za-z0-9_]+\.html", url):
                raise ValueError(f"Invalid PlusD source: {url}")
            documents[url] = document
    return list(documents.values())


def rebuild(db, documents):
    with db:
        db.execute("CREATE VIRTUAL TABLE IF NOT EXISTS pages USING fts5(url UNINDEXED, title, body)")
        db.execute("DELETE FROM pages")
        db.executemany("INSERT INTO pages VALUES (?, ?, ?)", (
            (doc["url"], doc["title"], doc["text"]) for doc in documents
        ))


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
    documents = load_documents()
    with sqlite3.connect(args.db) as db:
        rebuild(db, documents)
        if args.check:
            indexed = {url for (url,) in db.execute("SELECT url FROM pages")}
            if not indexed or indexed != {doc["url"] for doc in documents}:
                raise SystemExit("PlusD index does not match the document collection")
            hits = search(db, "Sala Constitucional CAFTA")
            if not any(url.endswith("/08SANJOSE745_a.html") for url, _, _ in hits):
                raise SystemExit("Expected CAFTA cable was not found")
            print(f"OK: {len(indexed)} PlusD documents indexed")
        if args.export:
            args.export.write_text(json.dumps(documents, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        if args.query is not None:
            print(json.dumps(search(db, args.query), ensure_ascii=False))


if __name__ == "__main__":
    main()
