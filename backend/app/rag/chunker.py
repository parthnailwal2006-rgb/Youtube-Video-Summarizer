import re

from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document

from app.config import settings


def split_documents_bounded(docs: list[Document]) -> list[Document]:

    # Step 1: Normalize whitespace without removing paragraph boundaries
    cleaned_docs = []

    for doc in docs:
        cleaned_text = re.sub(r"[ \t]+", " ", doc.page_content)
        cleaned_text = re.sub(r"\n{3,}", "\n\n", cleaned_text)
        cleaned_text = cleaned_text.strip()

        # Create a new Document while preserving its metadata
        cleaned_docs.append(
            Document(
                page_content=cleaned_text,
                metadata=doc.metadata.copy()
            )
        )

    # Step 2: Configure the text splitter
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=settings.CHUNK_SIZE,
        chunk_overlap=settings.CHUNK_OVERLAP,
    )

    # Step 3: Split oversized documents
    return splitter.split_documents(cleaned_docs)


from app.utils.youtube import format_timestamp


def chunk_transcript_documents(
    docs: list[Document],
    video_id: str
) -> list[Document]:

    # Step 1: Clean and split the original transcript documents
    split_docs = split_documents_bounded(docs)

    # Step 2: Attach metadata to every resulting chunk
    for idx, doc in enumerate(split_docs):

        start_sec = int(doc.metadata.get("start_seconds", 0))

        doc.metadata.update({
            "video_id": video_id,
            "chunk_index": idx,
            "chunk_id": f"{video_id}_{idx}",
            "start_seconds": start_sec,
            "timestamp": format_timestamp(start_sec),
            "source_url": (
                f"https://www.youtube.com/watch?v={video_id}&t={start_sec}s"
            ),
        })

    return split_docs