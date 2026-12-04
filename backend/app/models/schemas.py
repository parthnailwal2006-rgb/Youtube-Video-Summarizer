
from typing import Literal
from pydantic import BaseModel, Field


# 1. Health Check
class HealthResponse(BaseModel):
    status: str
    llm_model: str
    embedding_model: str


# 2. Process Video Request
class ProcessVideoRequest(BaseModel):
    url: str = Field(
        ...,
        min_length=1,
        description="YouTube video URL"
    )


# 3. Process Video Response
class ProcessVideoResponse(BaseModel):
    video_id: str
    source_url: str
    summary: str
    chunk_count: int
    cached: bool
    created_at: str


# 4. Chat Turn & Request
class ChatTurn(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(..., min_length=1)


class ChatRequest(BaseModel):
    video_id: str = Field(..., min_length=1)
    question: str = Field(..., min_length=1)
    chat_history: list[ChatTurn] = []


# 5. Source Timestamp
class SourceTimestamp(BaseModel):
    start_seconds: float
    timestamp: str
    text: str = ""


# 6. Chat Response
class ChatResponse(BaseModel):
    video_id: str
    answer: str
    sources: list[SourceTimestamp]


# 7. Video List Response
class VideoListResponse(BaseModel):
    videos: list[ProcessVideoResponse]
