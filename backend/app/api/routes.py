from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException

from app.config import settings
from app.models.schemas import (
    ChatRequest,
    ChatResponse,
    HealthResponse,
    ProcessVideoRequest,
    ProcessVideoResponse,
    VideoListResponse,
)
from app.rag.chunker import chunk_transcript_documents
from app.rag.embeddings import (
    EmbeddingRateLimitError,
    EmbeddingServiceError,
    embed_chunks_in_batches,
)
from app.rag.qa import QAError, VideoNotProcessedError, answer_question
from app.rag.summarizer import GroqRateLimitError, SummarizationError, generate_summary
from app.rag.vector_store import get_indexed_chunk_ids, is_video_indexed, upsert_batch
from app.services.session_cache import (
    get_video_session,
    list_video_sessions,
    save_video_session,
)
from app.services.transcript_service import (
    TranscriptRetrievalError,
    TranscriptUnavailableError,
    fetch_transcript,
)
from app.utils.youtube import InvalidYouTubeURLError, extract_video_id

router = APIRouter()


@router.get("/health", response_model=HealthResponse)
def health_check():
    return HealthResponse(
        status="ok",
        llm_model=settings.GROQ_MODEL_NAME,
        embedding_model=settings.EMBEDDING_MODEL_NAME,
    )


@router.post("/videos/validate")
def validate_video(request: ProcessVideoRequest):
    try:
        video_id = extract_video_id(request.url)
        return {"video_id": video_id}
    except InvalidYouTubeURLError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/videos/process", response_model=ProcessVideoResponse)
def process_video(request: ProcessVideoRequest):
    # 1. Validate URL & extract video ID
    try:
        video_id = extract_video_id(request.url)
    except InvalidYouTubeURLError as e:
        raise HTTPException(status_code=400, detail=str(e))

    # 2. Check cache & ChromaDB BEFORE calling YouTube or Gemini
    cached_session = get_video_session(video_id)
    if cached_session and is_video_indexed(video_id):
        return ProcessVideoResponse(**{**cached_session, "cached": True})

    # 3. Fetch transcript
    try:
        raw_docs = fetch_transcript(video_id)
    except TranscriptUnavailableError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except TranscriptRetrievalError as e:
        raise HTTPException(status_code=502, detail=str(e))

    # 4. Chunk transcript
    chunks = chunk_transcript_documents(raw_docs, video_id)

    # 5. Batch embed & upsert incrementally to ChromaDB (resuming if partially indexed)
    try:
        existing_ids = get_indexed_chunk_ids(video_id)
        embed_chunks_in_batches(
            chunks,
            on_batch_complete=upsert_batch,
            skip_ids=existing_ids,
        )
    except EmbeddingRateLimitError as e:
        raise HTTPException(status_code=429, detail=str(e))
    except (EmbeddingServiceError, ValueError) as e:
        raise HTTPException(status_code=502, detail=str(e))

    # 6. Generate structured summary with Groq
    try:
        summary = generate_summary(chunks)
    except GroqRateLimitError as e:
        raise HTTPException(status_code=429, detail=str(e))
    except (SummarizationError, ValueError) as e:
        raise HTTPException(status_code=502, detail=str(e))

    # 7. Save session to cache & return
    session_data = {
        "video_id": video_id,
        "source_url": f"https://www.youtube.com/watch?v={video_id}",
        "summary": summary,
        "chunk_count": len(chunks),
        "status": "completed",
        "cached": False,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    save_video_session(session_data)

    return ProcessVideoResponse(**session_data)


@router.get("/videos", response_model=VideoListResponse)
def get_videos():
    return VideoListResponse(videos=list_video_sessions())


@router.get("/videos/{video_id}", response_model=ProcessVideoResponse)
def get_video(video_id: str):
    session = get_video_session(video_id)
    if not session:
        raise HTTPException(status_code=404, detail="Video session not found.")
    return ProcessVideoResponse(**{**session, "cached": True})


@router.post("/chat", response_model=ChatResponse)
def chat_with_video(request: ChatRequest):
    if not request.question.strip():
        raise HTTPException(status_code=400, detail="Please enter a question before submitting.")

    try:
        result = answer_question(
            video_id=request.video_id,
            question=request.question.strip(),
            chat_history=request.chat_history,
        )
        return ChatResponse(**result)
    except VideoNotProcessedError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except (EmbeddingRateLimitError, GroqRateLimitError) as e:
        raise HTTPException(status_code=429, detail=str(e))
    except (EmbeddingServiceError, QAError, ValueError) as e:
        raise HTTPException(status_code=502, detail=str(e))