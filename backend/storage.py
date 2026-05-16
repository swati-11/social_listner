from datetime import datetime
from typing import Optional
from sqlmodel import Field, SQLModel, create_engine, Session, select
import json

DATABASE_URL = "sqlite:///./social_listner.db"
engine = create_engine(DATABASE_URL, echo=False)


class RawPost(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    source: str
    external_id: str
    title: Optional[str] = None
    body: str
    url: str
    score: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    fetched_at: datetime = Field(default_factory=datetime.utcnow)


class MindMapSnapshot(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    topic: str
    nodes_json: str  # JSON string of ReactFlow nodes
    edges_json: str  # JSON string of ReactFlow edges
    summary: str = ""
    post_count: int = 0


def init_db():
    SQLModel.metadata.create_all(engine)


def save_posts(posts: list[dict]) -> int:
    saved = 0
    with Session(engine) as session:
        for p in posts:
            existing = session.exec(
                select(RawPost).where(
                    RawPost.source == p["source"],
                    RawPost.external_id == p["external_id"],
                )
            ).first()
            if not existing:
                session.add(RawPost(**p))
                saved += 1
        session.commit()
    return saved


def get_recent_posts(hours: int = 48) -> list[RawPost]:
    from datetime import timedelta
    cutoff = datetime.utcnow() - timedelta(hours=hours)
    with Session(engine) as session:
        return session.exec(
            select(RawPost).where(RawPost.fetched_at >= cutoff)
        ).all()


def save_snapshot(topic: str, nodes: list, edges: list, summary: str, post_count: int) -> MindMapSnapshot:
    snap = MindMapSnapshot(
        topic=topic,
        nodes_json=json.dumps(nodes),
        edges_json=json.dumps(edges),
        summary=summary,
        post_count=post_count,
    )
    with Session(engine) as session:
        session.add(snap)
        session.commit()
        session.refresh(snap)
    return snap


def get_latest_snapshot(topic: str) -> Optional[MindMapSnapshot]:
    with Session(engine) as session:
        return session.exec(
            select(MindMapSnapshot)
            .where(MindMapSnapshot.topic == topic)
            .order_by(MindMapSnapshot.created_at.desc())
        ).first()


def get_snapshot_history(topic: str, limit: int = 20) -> list[MindMapSnapshot]:
    with Session(engine) as session:
        return session.exec(
            select(MindMapSnapshot)
            .where(MindMapSnapshot.topic == topic)
            .order_by(MindMapSnapshot.created_at.desc())
            .limit(limit)
        ).all()
