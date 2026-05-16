import os
import json
from contextlib import asynccontextmanager
from datetime import datetime

from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

import storage
import scheduler as sched


@asynccontextmanager
async def lifespan(app: FastAPI):
    storage.init_db()
    interval = float(os.getenv("SCAN_INTERVAL_HOURS", "6"))
    sched.start(interval_hours=interval)
    # Run an immediate scan on startup if no snapshot exists
    topic = os.getenv("TOPIC", "Android Auto new version")
    snap = storage.get_latest_snapshot(topic)
    if not snap:
        print("[Startup] No existing snapshot — running initial scan...")
        import threading
        t = threading.Thread(target=sched.run_scan, daemon=True)
        t.start()
    yield
    sched.scheduler.shutdown()


app = FastAPI(title="Social Listner API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/mindmap")
def get_mindmap():
    topic = os.getenv("TOPIC", "Android Auto new version")
    snap = storage.get_latest_snapshot(topic)
    if not snap:
        return JSONResponse({"status": "pending", "message": "First scan in progress..."})
    return {
        "status": "ok",
        "id": snap.id,
        "topic": snap.topic,
        "created_at": snap.created_at.isoformat(),
        "post_count": snap.post_count,
        "summary": snap.summary,
        "nodes": json.loads(snap.nodes_json),
        "edges": json.loads(snap.edges_json),
    }


@app.get("/api/history")
def get_history():
    topic = os.getenv("TOPIC", "Android Auto new version")
    snaps = storage.get_snapshot_history(topic)
    return [
        {
            "id": s.id,
            "created_at": s.created_at.isoformat(),
            "post_count": s.post_count,
            "summary": s.summary,
        }
        for s in snaps
    ]


@app.get("/api/mindmap/{snapshot_id}")
def get_snapshot(snapshot_id: int):
    with storage.Session(storage.engine) as session:
        snap = session.get(storage.MindMapSnapshot, snapshot_id)
    if not snap:
        raise HTTPException(404, "Snapshot not found")
    return {
        "id": snap.id,
        "topic": snap.topic,
        "created_at": snap.created_at.isoformat(),
        "post_count": snap.post_count,
        "summary": snap.summary,
        "nodes": json.loads(snap.nodes_json),
        "edges": json.loads(snap.edges_json),
    }


@app.post("/api/scan")
def trigger_scan(background_tasks: BackgroundTasks):
    """Manually trigger a scan without waiting for the scheduler."""
    background_tasks.add_task(sched.run_scan)
    return {"status": "scan started"}


@app.get("/api/status")
def status():
    topic = os.getenv("TOPIC", "Android Auto new version")
    snap = storage.get_latest_snapshot(topic)
    next_run = None
    job = sched.scheduler.get_job("social_scan")
    if job and job.next_run_time:
        next_run = job.next_run_time.isoformat()
    return {
        "topic": topic,
        "last_scan": snap.created_at.isoformat() if snap else None,
        "next_scan": next_run,
        "total_snapshots": len(storage.get_snapshot_history(topic)),
    }
