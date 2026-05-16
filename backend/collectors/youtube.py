import os
from datetime import datetime
from googleapiclient.discovery import build


def collect(queries: list[str], max_comments_per_video: int = 30) -> list[dict]:
    api_key = os.getenv("YOUTUBE_API_KEY")
    if not api_key:
        print("[YouTube] No API key set, skipping")
        return []

    youtube = build("youtube", "v3", developerKey=api_key)
    posts = []

    for query in queries:
        try:
            search_resp = youtube.search().list(
                q=query, part="snippet", type="video", maxResults=5,
                order="relevance", relevanceLanguage="en",
            ).execute()

            for item in search_resp.get("items", []):
                video_id = item["id"]["videoId"]
                title = item["snippet"]["title"]

                # Collect comments
                try:
                    comments_resp = youtube.commentThreads().list(
                        part="snippet", videoId=video_id,
                        maxResults=max_comments_per_video,
                        order="relevance",
                    ).execute()

                    for thread in comments_resp.get("items", []):
                        comment = thread["snippet"]["topLevelComment"]["snippet"]
                        posts.append({
                            "source": "youtube",
                            "external_id": thread["id"],
                            "title": f"Comment on: {title}",
                            "body": comment["textOriginal"][:2000],
                            "url": f"https://youtube.com/watch?v={video_id}",
                            "score": comment.get("likeCount", 0),
                            "fetched_at": datetime.utcnow(),
                        })
                except Exception as e:
                    print(f"[YouTube] Comments error for {video_id}: {e}")

        except Exception as e:
            print(f"[YouTube] Search error for '{query}': {e}")

    print(f"[YouTube] Collected {len(posts)} comments")
    return posts
