import os
import httpx
from datetime import datetime


def collect(queries: list[str], max_results: int = 50) -> list[dict]:
    """
    Requires Twitter API Basic tier or higher (Bearer Token).
    Set TWITTER_BEARER_TOKEN in .env to enable.
    """
    token = os.getenv("TWITTER_BEARER_TOKEN")
    if not token:
        print("[Twitter/X] No bearer token set, skipping")
        return []

    headers = {"Authorization": f"Bearer {token}"}
    posts = []

    with httpx.Client(timeout=15, headers=headers) as client:
        for query in queries:
            try:
                resp = client.get(
                    "https://api.twitter.com/2/tweets/search/recent",
                    params={
                        "query": f"{query} -is:retweet lang:en",
                        "max_results": min(max_results, 100),
                        "tweet.fields": "public_metrics,created_at",
                        "expansions": "author_id",
                    },
                )
                resp.raise_for_status()
                for tweet in resp.json().get("data", []):
                    posts.append({
                        "source": "twitter",
                        "external_id": tweet["id"],
                        "title": None,
                        "body": tweet["text"][:2000],
                        "url": f"https://x.com/i/web/status/{tweet['id']}",
                        "score": tweet.get("public_metrics", {}).get("like_count", 0),
                        "fetched_at": datetime.utcnow(),
                    })
            except Exception as e:
                print(f"[Twitter/X] Error for query '{query}': {e}")

    print(f"[Twitter/X] Collected {len(posts)} tweets")
    return posts
