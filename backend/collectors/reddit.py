import os
import praw
from datetime import datetime


def collect(subreddits: list[str], topic_keywords: list[str], limit: int = 50) -> list[dict]:
    reddit = praw.Reddit(
        client_id=os.getenv("REDDIT_CLIENT_ID"),
        client_secret=os.getenv("REDDIT_CLIENT_SECRET"),
        user_agent=os.getenv("REDDIT_USER_AGENT", "social_listner/1.0"),
    )

    keywords_lower = [k.lower() for k in topic_keywords]
    posts = []

    for sub_name in subreddits:
        try:
            sub = reddit.subreddit(sub_name)
            for submission in sub.new(limit=limit):
                text = f"{submission.title} {submission.selftext}".lower()
                if any(kw in text for kw in keywords_lower):
                    posts.append({
                        "source": "reddit",
                        "external_id": submission.id,
                        "title": submission.title,
                        "body": submission.selftext[:2000] or submission.title,
                        "url": f"https://reddit.com{submission.permalink}",
                        "score": submission.score,
                        "fetched_at": datetime.utcnow(),
                    })

            # Also scan comments on top posts
            for submission in sub.search(" ".join(topic_keywords[:2]), limit=10, time_filter="week"):
                submission.comments.replace_more(limit=0)
                for comment in submission.comments.list()[:30]:
                    if len(comment.body) > 20:
                        posts.append({
                            "source": "reddit",
                            "external_id": f"comment_{comment.id}",
                            "title": f"Comment on: {submission.title}",
                            "body": comment.body[:2000],
                            "url": f"https://reddit.com{submission.permalink}",
                            "score": comment.score,
                            "fetched_at": datetime.utcnow(),
                        })
        except Exception as e:
            print(f"[Reddit] Error on r/{sub_name}: {e}")

    print(f"[Reddit] Collected {len(posts)} posts/comments")
    return posts
