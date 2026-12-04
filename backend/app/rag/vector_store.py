from langchain_chroma import Chroma
from langchain_core.documents import Document

from app.config import settings
from app.rag.embeddings import embed_texts_with_retry, get_embedding_model
from app.services.session_cache import get_video_session


def get_vector_store() -> Chroma:
    return Chroma(
        collection_name="youtube_transcripts",
        embedding_function=get_embedding_model(),
        persist_directory=settings.CHROMA_PERSIST_DIR,
    )


def get_indexed_chunk_ids(video_id: str) -> set[str]:
    store = get_vector_store()
    res = store._collection.get(where={"video_id": video_id}, include=[])
    return set(res.get("ids", []))


def get_indexed_chunk_count(video_id: str) -> int:
    return len(get_indexed_chunk_ids(video_id))


def is_video_indexed(video_id: str) -> bool:
    session = get_video_session(video_id)
    if not session:
        return False

    # Support explicit status while remaining compatible with older cached files
    status = session.get("status", "completed")
    expected_chunks = session.get("chunk_count", 0)
    if status != "completed" or expected_chunks <= 0:
        return False

    return get_indexed_chunk_count(video_id) >= expected_chunks


def upsert_batch(docs: list, vectors: list[list[float]]) -> None:
    store = get_vector_store()
    store._collection.upsert(
        ids=[d.metadata["chunk_id"] for d in docs],
        embeddings=vectors,
        documents=[d.page_content for d in docs],
        metadatas=[d.metadata for d in docs],
    )


def search_video_chunks(
    video_id: str,
    query: str,
    k: int | None = None,
    min_score: float | None = None,
) -> list[Document]:
    model = get_embedding_model()
    query_vector = embed_texts_with_retry(model, [query])[0]

    store = get_vector_store()
    top_k = k or settings.RETRIEVAL_TOP_K
    threshold = settings.RETRIEVAL_MIN_SCORE if min_score is None else min_score

    res = store._collection.query(
        query_embeddings=[query_vector],
        n_results=top_k,
        where={"video_id": video_id},
        include=["documents", "metadatas", "distances"],
    )

    docs_list = res.get("documents", [[]])[0]
    metas_list = res.get("metadatas", [[]])[0]
    dists_list = res.get("distances", [[]])[0]

    filtered: list[Document] = []
    for text, meta, dist in zip(docs_list, metas_list, dists_list):
        # Convert L2 distance on unit-normalized Gemini vectors to [0, 1] relevance
        relevance = max(0.0, 1.0 - (dist / 2.0))
        if relevance >= threshold:
            filtered.append(Document(page_content=text, metadata=meta or {}))

    return filtered
