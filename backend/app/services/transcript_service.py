from langchain_community.document_loaders import YoutubeLoader
from langchain_community.document_loaders.youtube import TranscriptFormat

from youtube_transcript_api import (
    TranscriptsDisabled,
    NoTranscriptFound,
    VideoUnavailable,
)

from app.config import settings


# Custom domain exceptions
class TranscriptUnavailableError(Exception):
    pass


class TranscriptRetrievalError(Exception):
    pass


def fetch_transcript(video_id: str) -> list:
    canonical_url = f"https://www.youtube.com/watch?v={video_id}"

    loader = YoutubeLoader.from_youtube_url(
        canonical_url,
        add_video_info=False,
        language=["en", "en-US", "en-GB"],
        transcript_format=TranscriptFormat.CHUNKS,
        chunk_size_seconds=settings.TRANSCRIPT_CHUNK_SECONDS,
    )

    try:
        docs = loader.load()

    except (
        TranscriptsDisabled,
        NoTranscriptFound,
        VideoUnavailable,
    ) as e:
        raise TranscriptUnavailableError(
            "This video does not have an accessible transcript."
        ) from e

    except Exception as e:
        raise TranscriptRetrievalError(
            "An error occurred while retrieving the YouTube transcript."
        ) from e

    # Some loader versions return an empty list instead of raising
    # an exception when captions are disabled.
    if not docs:
        raise TranscriptUnavailableError(
            "This video does not have an accessible transcript."
        )

    return docs