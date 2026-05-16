import httpx
from datetime import datetime


HN_SEARCH = "https://hn.algolia.com/api/v1/search"


def collect(queries: list[str], limit: int = 30) -> list[dict]:
    posts = []
    with httpx.Client(timeout=15) as client:
        for query in queries:
            try:
                resp = client.get(HN_SEARCH, params={
                    "query": query,
                    "tags": "(story,comment)",
                    "hitsPerPage": limit,
                    "numericFilters": "created_at_i>1700000000",
                })
                resp.raise_for_status()
                for hit in resp.json().get("hits", []):
                    body = hit.get("comment_text") or hit.get("story_text") or hit.get("title", "")
                    posts.append({
                        "source": "hackernews",
                        "external_id": hit.get("objectID", ""),
                        "title": hit.get("title") or hit.get("story_title", ""),
                        "body": body[:2000],
                        "url": hit.get("url") or f"https://news.ycombinator.com/item?id={hit.get('objectID')}",
                        "score": hit.get("points", 0) or 0,
                        "fetched_at": datetime.utcnow(),
                    })
            except Exception as e:
                print(f"[HackerNews] Error for query '{query}': {e}")

    print(f"[HackerNews] Collected {len(posts)} posts")
    return posts
