import os
import json
import anthropic
from storage import RawPost

CATEGORIES = [
    "Pain Points",
    "Excitement & Praise",
    "Feature Gaps & Wishlist",
    "Bugs & Reliability",
    "UI / UX Observations",
    "Comparisons (vs CarPlay / Old AA)",
    "Use Cases & Context",
]

SYSTEM_PROMPT = """You are an expert product researcher analyzing social media conversations.
Your job is to extract structured insights from a collection of posts and comments about a product/topic.
Always respond with valid JSON only — no prose, no markdown fences."""

ANALYSIS_PROMPT = """Analyze these {count} social media posts about: "{topic}"

Posts:
{posts_text}

Return a JSON object with this exact structure:
{{
  "summary": "2-3 sentence executive summary of overall sentiment and key themes",
  "overall_sentiment": "positive|negative|mixed|neutral",
  "sentiment_score": <float -1.0 to 1.0>,
  "total_insights": <integer>,
  "categories": [
    {{
      "name": "<category name from the list>",
      "sentiment": "positive|negative|neutral|mixed",
      "volume": <integer, number of posts touching this>,
      "themes": [
        {{
          "label": "<short theme label, max 5 words>",
          "description": "<1-2 sentence description>",
          "sentiment": "positive|negative|neutral",
          "weight": <integer 1-10, prominence>,
          "example_quotes": ["<verbatim short quote>", "<verbatim short quote>"]
        }}
      ]
    }}
  ],
  "trending_terms": ["<term>", "<term>", ...],
  "notable_quotes": [
    {{"text": "<quote>", "source": "<reddit|youtube|hackernews|twitter>", "sentiment": "positive|negative|neutral"}}
  ]
}}

Categories to use: {categories}
Focus on extracting real, specific insights — not generic observations.
Only include categories that have actual data. Themes should be concrete and specific."""


def analyze(posts: list[RawPost], topic: str) -> dict:
    client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

    # Build condensed post text (stay within token budget)
    post_lines = []
    for p in posts[:150]:  # cap at 150 posts
        src = f"[{p.source.upper()}]"
        title = f"{p.title}: " if p.title else ""
        text = f"{src} {title}{p.body[:300]}"
        post_lines.append(text)

    posts_text = "\n---\n".join(post_lines)

    prompt = ANALYSIS_PROMPT.format(
        count=len(posts),
        topic=topic,
        posts_text=posts_text,
        categories=", ".join(CATEGORIES),
    )

    response = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=4096,
        system=SYSTEM_PROMPT,
        messages=[{"role": "user", "content": prompt}],
    )

    raw = response.content[0].text.strip()
    # Strip markdown fences if present
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    return json.loads(raw)


def build_mindmap_nodes_edges(analysis: dict, topic: str) -> tuple[list, list]:
    """Convert analysis JSON → ReactFlow nodes + edges."""
    nodes = []
    edges = []

    # Central root node
    root_id = "root"
    nodes.append({
        "id": root_id,
        "type": "root",
        "data": {
            "label": topic,
            "sentiment": analysis.get("overall_sentiment", "neutral"),
            "score": analysis.get("sentiment_score", 0),
            "summary": analysis.get("summary", ""),
            "postCount": analysis.get("total_insights", 0),
        },
        "position": {"x": 0, "y": 0},
    })

    CATEGORY_COLORS = {
        "Pain Points": "#ef4444",
        "Excitement & Praise": "#22c55e",
        "Feature Gaps & Wishlist": "#f59e0b",
        "Bugs & Reliability": "#f97316",
        "UI / UX Observations": "#8b5cf6",
        "Comparisons (vs CarPlay / Old AA)": "#3b82f6",
        "Use Cases & Context": "#06b6d4",
    }

    for cat_idx, category in enumerate(analysis.get("categories", [])):
        cat_name = category["name"]
        cat_id = f"cat_{cat_idx}"
        color = CATEGORY_COLORS.get(cat_name, "#6b7280")

        nodes.append({
            "id": cat_id,
            "type": "category",
            "data": {
                "label": cat_name,
                "sentiment": category.get("sentiment", "neutral"),
                "volume": category.get("volume", 0),
                "color": color,
            },
            "position": {"x": 0, "y": 0},
        })
        edges.append({
            "id": f"e_root_{cat_id}",
            "source": root_id,
            "target": cat_id,
            "type": "smoothstep",
            "style": {"stroke": color, "strokeWidth": 2},
        })

        for theme_idx, theme in enumerate(category.get("themes", [])[:6]):
            theme_id = f"theme_{cat_idx}_{theme_idx}"
            nodes.append({
                "id": theme_id,
                "type": "theme",
                "data": {
                    "label": theme["label"],
                    "description": theme.get("description", ""),
                    "sentiment": theme.get("sentiment", "neutral"),
                    "weight": theme.get("weight", 5),
                    "quotes": theme.get("example_quotes", []),
                    "color": color,
                },
                "position": {"x": 0, "y": 0},
            })
            edges.append({
                "id": f"e_{cat_id}_{theme_id}",
                "source": cat_id,
                "target": theme_id,
                "type": "smoothstep",
                "style": {"stroke": color, "strokeWidth": 1, "opacity": 0.7},
            })

    return nodes, edges
