"""Fetch top investing news for Canada and the US from Yahoo Finance RSS feeds.

Writes news.json with the 5 best stories: newest first, balanced between Canada and the US,
each with a one-sentence summary. If every feed fails, the existing news.json is kept.
"""
import html, json, re, sys, urllib.request
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
import xml.etree.ElementTree as ET

FEEDS = [
    ("Canada", "https://feeds.finance.yahoo.com/rss/2.0/headline?s=%5EGSPTSE,RY.TO,TD.TO,SHOP.TO,ENB.TO,BMO.TO&region=CA&lang=en-CA"),
    ("Canada", "https://ca.finance.yahoo.com/news/rssindex"),
    ("US", "https://finance.yahoo.com/news/rssindex"),
    ("US", "https://feeds.finance.yahoo.com/rss/2.0/headline?s=%5EGSPC,%5EDJI,%5EIXIC&region=US&lang=en-US"),
]
CANADA_WORDS = re.compile(r"\b(canada|canadian|tsx|toronto|bank of canada|loonie|ottawa|alberta|ontario|quebec|nova scotia)\b", re.I)
OUT = sys.argv[1] if len(sys.argv) > 1 else "news.json"


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (news reader)"})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read()


def clean(text):
    text = html.unescape(re.sub(r"<[^>]+>", " ", text or ""))
    return re.sub(r"\s+", " ", text).strip()


def one_sentence(text, limit=220):
    text = clean(text)
    if not text:
        return ""
    m = re.match(r"(.+?[.!?])(\s|$)", text)
    s = m.group(1) if m else text
    if len(s) > limit:
        s = s[:limit].rsplit(" ", 1)[0].rstrip(",;:") + "…"
    return s


def parse(feed_region, raw):
    items = []
    root = ET.fromstring(raw)
    for it in root.iter("item"):
        title = clean(it.findtext("title"))
        link = (it.findtext("link") or "").strip()
        if not title or not link.startswith("https://"):
            continue
        pub = None
        try:
            pub = parsedate_to_datetime(it.findtext("pubDate") or "")
            if pub.tzinfo is None:
                pub = pub.replace(tzinfo=timezone.utc)
        except Exception:
            pass
        desc = it.findtext("description") or ""
        region = "Canada" if (feed_region == "Canada" or CANADA_WORDS.search(title + " " + desc)) else "US"
        summary = one_sentence(desc)
        if summary.lower() == title.lower():
            summary = ""
        items.append({"title": title, "link": link, "summary": summary, "region": region,
                      "published": pub.astimezone(timezone.utc).isoformat() if pub else None})
    return items


def main():
    all_items, ok = [], 0
    for region, url in FEEDS:
        try:
            all_items += parse(region, get(url))
            ok += 1
        except Exception as e:
            print(f"feed failed: {url}: {e}", file=sys.stderr)
    if not all_items:
        print("no news fetched; keeping existing file", file=sys.stderr)
        return
    seen, uniq = set(), []
    for it in all_items:
        k = re.sub(r"\W+", "", it["title"].lower())[:80]
        if k not in seen:
            seen.add(k)
            uniq.append(it)
    now = datetime.now(timezone.utc)
    recent = [i for i in uniq if i["published"] and datetime.fromisoformat(i["published"]) > now - timedelta(hours=36)]
    pool = recent if len(recent) >= 5 else uniq
    pool.sort(key=lambda i: i["published"] or "", reverse=True)
    ca = [i for i in pool if i["region"] == "Canada"]
    us = [i for i in pool if i["region"] == "US"]
    picked = ca[:2] + us[:3]
    for i in pool:
        if len(picked) >= 5:
            break
        if i not in picked:
            picked.append(i)
    picked.sort(key=lambda i: i["published"] or "", reverse=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump({"updated": now.isoformat(), "source": "Yahoo Finance", "items": picked[:5]}, f, ensure_ascii=False, indent=1)
    print(f"wrote {len(picked[:5])} stories from {ok} feeds")


if __name__ == "__main__":
    main()
