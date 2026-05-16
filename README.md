# Social Listner — AI Mind Map for Social Listening

Track what people are saying about any topic across Reddit, Hacker News, YouTube, and Twitter/X. Claude analyzes the posts every 6-8 hours and generates an interactive mind map organized by sentiment, pain points, excitement, gaps, and more.

---

## Architecture

```
Reddit ──┐
HN ──────┤──► Collector ──► SQLite ──► Claude (Analyzer) ──► Snapshot ──► React Mind Map
YouTube ─┤                                   ↑
Twitter ─┘                          APScheduler (6-8h)
```

## Quick Start

### 1. Set up credentials

```bash
cp .env.example .env
# Edit .env with your API keys
```

**Required:**
- `ANTHROPIC_API_KEY` — from [console.anthropic.com](https://console.anthropic.com)
- `REDDIT_CLIENT_ID` + `REDDIT_CLIENT_SECRET` — create app at [reddit.com/prefs/apps](https://www.reddit.com/prefs/apps) (script type, no redirect URI needed)

**Optional (more sources):**
- `YOUTUBE_API_KEY` — [Google Cloud Console](https://console.cloud.google.com) → YouTube Data API v3
- `TWITTER_BEARER_TOKEN` — requires Twitter API Basic tier ($100/mo)

### 2. Run with Docker Compose

```bash
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

### 3. Run locally (without Docker)

**Backend:**
```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

---

## Configuration (`.env`)

| Variable | Description | Default |
|---|---|---|
| `TOPIC` | What to listen for | `Android Auto new version` |
| `SUBREDDITS` | Comma-separated subreddits | `androidauto,Android,GooglePixel` |
| `YOUTUBE_QUERIES` | YouTube search queries | `android auto 2025` |
| `HN_QUERIES` | Hacker News search terms | `android auto` |
| `SCAN_INTERVAL_HOURS` | How often to scan | `6` |

---

## Mind Map

- **Central node** — topic with overall sentiment + summary
- **Category nodes** — Pain Points, Excitement, Feature Gaps, Bugs, UI/UX, Comparisons, Use Cases
- **Theme nodes** — click to expand, shows real quotes, sentiment bar, prominence weight
- **History panel** — compare mind maps over time to track how sentiment evolves
- **Scan Now** button — trigger an immediate scan without waiting

---

## API Endpoints

| Endpoint | Description |
|---|---|
| `GET /api/mindmap` | Latest snapshot (nodes + edges) |
| `GET /api/mindmap/{id}` | Specific historical snapshot |
| `GET /api/history` | List of all snapshots |
| `GET /api/status` | Scheduler status, last/next scan |
| `POST /api/scan` | Trigger immediate scan |

---

## Changing the Topic

Edit `TOPIC` in `.env`. Example topics:
- `Android Auto new version`
- `Claude AI vs ChatGPT`
- `Apple Vision Pro developer experience`
- `Rivian R2 launch`

Restart the backend and it will scan for the new topic automatically.
