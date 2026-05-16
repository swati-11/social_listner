import os
from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.interval import IntervalTrigger

scheduler = BackgroundScheduler()


def run_scan():
    """Full pipeline: collect → store → analyze → save snapshot."""
    from collectors import reddit, hackernews, youtube, twitter
    import storage
    from analyzer import analyze, build_mindmap_nodes_edges

    topic = os.getenv("TOPIC", "Android Auto new version")
    subreddits = [s.strip() for s in os.getenv("SUBREDDITS", "androidauto,Android").split(",")]
    hn_queries = [s.strip() for s in os.getenv("HN_QUERIES", "android auto").split(",")]
    yt_queries = [s.strip() for s in os.getenv("YOUTUBE_QUERIES", "android auto 2025").split(",")]
    topic_keywords = topic.lower().split()

    print(f"\n[Scan] Starting scan for topic: {topic}")

    all_posts = []
    all_posts += reddit.collect(subreddits, topic_keywords)
    all_posts += hackernews.collect(hn_queries)
    all_posts += youtube.collect(yt_queries)
    all_posts += twitter.collect([topic])

    saved = storage.save_posts(all_posts)
    print(f"[Scan] Saved {saved} new posts (total collected: {len(all_posts)})")

    recent = storage.get_recent_posts(hours=72)
    if not recent:
        print("[Scan] No posts to analyze")
        return

    print(f"[Scan] Analyzing {len(recent)} recent posts with Claude...")
    analysis = analyze(recent, topic)
    nodes, edges = build_mindmap_nodes_edges(analysis, topic)

    snap = storage.save_snapshot(
        topic=topic,
        nodes=nodes,
        edges=edges,
        summary=analysis.get("summary", ""),
        post_count=len(recent),
    )
    print(f"[Scan] Snapshot #{snap.id} saved — {len(nodes)} nodes, {len(edges)} edges")


def start(interval_hours: float = 6.0):
    scheduler.add_job(
        run_scan,
        trigger=IntervalTrigger(hours=interval_hours),
        id="social_scan",
        replace_existing=True,
        max_instances=1,
    )
    scheduler.start()
    print(f"[Scheduler] Scan scheduled every {interval_hours}h")
