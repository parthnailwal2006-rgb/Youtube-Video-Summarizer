import json
from pathlib import Path
from app.config import settings

def _cache_dir() -> Path:
    path = Path(settings.VIDEO_CACHE_DIR)
    path.mkdir(parents=True, exist_ok=True)
    return path

def save_video_session(data: dict) -> None:
    file_path = _cache_dir() / f"{data['video_id']}.json"
    file_path.write_text(json.dumps(data, indent=2), encoding="utf-8")

def get_video_session(video_id: str) -> dict | None:
    file_path = _cache_dir() / f"{video_id}.json"
    if not file_path.exists():
        return None
    return json.loads(file_path.read_text(encoding="utf-8"))

def list_video_sessions() -> list[dict]:
    sessions = []
    for file_path in _cache_dir().glob("*.json"):
        data = json.loads(file_path.read_text(encoding="utf-8"))
        data["cached"] = True
        sessions.append(data)

    # Sort newest first
    sessions.sort(key=lambda s: s.get("created_at", ""), reverse=True)
    return sessions