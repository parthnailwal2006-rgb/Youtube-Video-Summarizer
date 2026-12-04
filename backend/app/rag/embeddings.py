from langchain_google_genai import GoogleGenerativeAIEmbeddings

import logging
import random
import time
from app.config import settings
    
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def get_embedding_model() -> GoogleGenerativeAIEmbeddings:
    if not settings.GOOGLE_API_KEY:
        raise ValueError("GOOGLE_API_KEY is not configured in backend/.env")
    return GoogleGenerativeAIEmbeddings(
        model=settings.EMBEDDING_MODEL_NAME,
        google_api_key=settings.GOOGLE_API_KEY,
    )


logger = logging.getLogger(__name__)

class EmbeddingRateLimitError(Exception):
    pass

class EmbeddingServiceError(Exception):
    pass

def _is_retryable(exc: Exception) -> bool:
    msg = str(exc).lower()
    return any(tok in msg for tok in ("429", "resource_exhausted", "rate limit", "timeout", "500", "502", "503", "504"))

def embed_texts_with_retry(model: GoogleGenerativeAIEmbeddings, texts: list[str]) -> list[list[float]]:
    for attempt in range(settings.EMBEDDING_MAX_RETRIES + 1):
        try:
            return model.embed_documents(texts)
        except Exception as exc:
            is_rate_limit = "429" in str(exc) or "resource_exhausted" in str(exc).lower()
            if not _is_retryable(exc):
                raise EmbeddingServiceError(f"Permanent embedding error: {exc}") from exc
            if attempt == settings.EMBEDDING_MAX_RETRIES:
                if is_rate_limit:
                    raise EmbeddingRateLimitError("Embedding API rate limit exceeded. Please wait and retry.") from exc
                raise EmbeddingServiceError(f"Embedding failed after retries: {exc}") from exc

            wait = min(settings.EMBEDDING_RETRY_BASE_SECONDS * (2 ** attempt) + random.uniform(0, 2), 120)
            logger.warning("Embedding retry %d/%d in %.1fs (%s)", attempt + 1, settings.EMBEDDING_MAX_RETRIES, wait, exc)
            time.sleep(wait)

def embed_chunks_in_batches(
    chunks: list,
    on_batch_complete,
    skip_ids: set[str] | None = None,
) -> None:
    if not chunks:
        return

    # Resume support: skip chunks already stored in ChromaDB
    if skip_ids:
        pending_chunks = [c for c in chunks if c.metadata.get("chunk_id") not in skip_ids]
        skipped = len(chunks) - len(pending_chunks)
        if skipped > 0:
            logger.info("Resuming embedding: skipping %d already-indexed chunks.", skipped)
        chunks = pending_chunks

    if not chunks:
        logger.info("All chunks already indexed; no embedding calls needed.")
        return

    model = get_embedding_model()
    batch_size = settings.EMBEDDING_BATCH_SIZE
    total_batches = (len(chunks) + batch_size - 1) // batch_size

    for batch_idx in range(total_batches):
        start = batch_idx * batch_size
        batch_docs = chunks[start : start + batch_size]
        texts = [doc.page_content for doc in batch_docs]

        logger.info("Embedding batch %d/%d (%d chunks)...", batch_idx + 1, total_batches, len(batch_docs))
        vectors = embed_texts_with_retry(model, texts)
        on_batch_complete(batch_docs, vectors)

        if batch_idx < total_batches - 1 and settings.EMBEDDING_BATCH_DELAY_SECONDS > 0:
            logger.info("Waiting %ds before next embedding batch...", settings.EMBEDDING_BATCH_DELAY_SECONDS)
            time.sleep(settings.EMBEDDING_BATCH_DELAY_SECONDS)