# Technical Architecture Document: YouTube AI Summarizer

This architecture is derived directly from [prd.md](file:///c:/AI%20development/YOUTUBE/prd.md) and defines how every product requirement is implemented without introducing out-of-scope complexity.

---

## 1. Overall Architecture

**YouTube AI Summarizer** uses a decoupled **Client–Server (SPA + REST API)** monolith—no microservices, no Docker, and no authentication layer:
- **Frontend:** React + Vite + JavaScript + Tailwind CSS + Axios + Lucide React (hosted on **Vercel**).
- **Backend:** Python + FastAPI + LangChain + Pydantic (hosted on **Render**).
- **Vector Store:** Local persistent **ChromaDB** (`langchain-chroma`) with configurable storage path (`CHROMA_PERSIST_DIR`) and a lightweight JSON summary cache (`VIDEO_CACHE_DIR`).
- **AI Providers:**
  - **Embeddings:** Google **Gemini Embedding 2** (`gemini-embedding-2-preview` via `langchain-google-genai`).
  - **LLM:** Groq **`openai/gpt-oss-120b`** (via `langchain-groq`).

### System Architecture Diagram

```mermaid
flowchart LR
    User[User Browser] -->|HTTPS| FE[React + Vite Frontend\nVercel]
    FE -->|REST JSON via Axios\nVITE_API_BASE_URL| BE[FastAPI Backend\nRender]
    BE -->|YoutubeLoader / youtube-transcript-api| YT[YouTube Transcripts]
    BE -->|Batched Embeddings + 30-60s Delay\nGOOGLE_API_KEY| GEM[Gemini Embedding 2\ngemini-embedding-2-preview]
    BE -->|Upsert & Filtered Query| CHROMA[(ChromaDB\nCHROMA_PERSIST_DIR)]
    BE -->|Read / Write Summary Cache| CACHE[(JSON Session Cache\nVIDEO_CACHE_DIR)]
    BE -->|Summary & Q&A Prompts\nGROQ_API_KEY| GROQ[Groq LLM\nopenai/gpt-oss-120b]
```

---

## 2. Frontend Architecture

- **Stack:** React, Vite, plain JavaScript (`.jsx` / `.js`, **no TypeScript**), Tailwind CSS, Axios, Lucide React.
- **State Management:** Built-in React hooks (`useState`, `useEffect`, `useRef`) in `App.jsx`. No Redux or Zustand is needed because state is cleanly scoped to:
  - `activeVideo`: `{ video_id, source_url, summary, chunk_count, cached, created_at }`
  - `sessions`: Array of processed video metadata for the sidebar
  - `messages`: Chat history array for the active video
  - `isProcessing`, `processingStage`, `isChatLoading`, `error`
- **Centralized API Client:** `frontend/src/services/api.js` creates one Axios instance using `import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"`. No component hardcodes backend URLs.
- **Routing:** Single-page workspace; React Router is omitted because there is only one primary view.
- **Video Player Control:** `VideoPlayer.jsx` embeds `https://www.youtube.com/embed/{video_id}?enablejsapi=1` and exposes `seekTo(seconds)` via `iframe.contentWindow.postMessage`.

---

## 3. Backend Architecture & Module Responsibilities

The FastAPI backend (`backend/app/`) is organized into clean, single-responsibility modules:

| Module | Responsibility |
| :--- | :--- |
| `app/main.py` | Creates FastAPI app, registers `CORSMiddleware` from `CORS_ORIGINS`, mounts `api/routes.py` |
| `app/config.py` | Loads `.env` via `python-dotenv` and exposes centralized `Settings` |
| `app/models/schemas.py` | Pydantic v2 request/response models and error schemas |
| `app/api/routes.py` | REST endpoints (`/api/health`, `/api/videos/process`, `/api/chat`, `/api/videos`, `/api/videos/{video_id}`) |
| `app/utils/youtube.py` | URL validation, `video_id` extraction, and `seconds_to_timestamp` formatting |
| `app/services/transcript_service.py` | Fetches transcript chunks + timestamps via LangChain `YoutubeLoader` |
| `app/services/session_cache.py` | Reads/writes `{video_id}.json` summary & session metadata cache |
| `app/rag/chunker.py` | Normalizes transcript text and splits oversized segments while preserving metadata |
| `app/rag/embeddings.py` | Initializes `GoogleGenerativeAIEmbeddings` and runs rate-limit-aware batching + retries |
| `app/rag/vector_store.py` | Wraps `Chroma` (`langchain-chroma`) for idempotent upserts and `video_id`-filtered queries |
| `app/rag/summarizer.py` | Initializes `ChatGroq` (`openai/gpt-oss-120b`) and runs stratified/map-reduce summarization |
| `app/rag/qa.py` | Embeds question, retrieves `video_id`-filtered chunks, and generates grounded answers + timestamps |

---

## 4. Transcript Ingestion & Video ID Extraction

### Video ID Extraction (`app/utils/youtube.py`)
Uses Python's `urllib.parse` (`urlparse`, `parse_qs`) and regex validation (`^[A-Za-z0-9_-]{11}$`) to extract the 11-character `video_id` from:
- `youtube.com/watch?v=VIDEO_ID`
- `youtu.be/VIDEO_ID`
- `youtube.com/embed/VIDEO_ID`
- `youtube.com/shorts/VIDEO_ID`

### Transcript Retrieval (`app/services/transcript_service.py`)
- Uses `YoutubeLoader.from_youtube_url(..., add_video_info=False, language=["en", "en-US", "en-GB"], transcript_format=TranscriptFormat.CHUNKS, chunk_size_seconds=settings.TRANSCRIPT_CHUNK_SECONDS)`.
- `add_video_info=False` avoids fragile `pytube` scraping breakages; `video_id` and `source_url` are supplied by our URL parser.
- Maps `TranscriptsDisabled`, `NoTranscriptFound`, and `VideoUnavailable` to clean `404`/`422` errors.

### Ingestion Flow Diagram

```mermaid
flowchart TD
    A[POST /api/videos/process] --> B[Validate URL & Extract video_id]
    B -->|Invalid| E1[400/422 Invalid URL]
    B -->|Valid| C{Already in Cache & ChromaDB?}
    C -->|Yes| D[Return Cached Summary cached=true]
    C -->|No| F[Fetch Transcript via YoutubeLoader]
    F -->|Unavailable| E2[404/422 Transcript Unavailable]
    F -->|Success| G[Normalize & Split Chunks + Metadata]
    G --> H[Batch Embed & Upsert to ChromaDB]
    H --> I[Summarize via Groq openai/gpt-oss-120b]
    I --> J[Save to JSON Session Cache]
    J --> K[Return Summary & Metadata cached=false]
```

---

## 5. Chunking Strategy

- `YoutubeLoader` (`TranscriptFormat.CHUNKS`, `chunk_size_seconds=60`) groups captions into 60-second windows with `start_seconds` metadata.
- Because dense speech in 60 seconds can exceed optimal chunk lengths, `RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=150)` splits any oversized segment while preserving the parent timestamp.
- **Chunk Metadata:**
  - `video_id`: 11-char YouTube ID
  - `chunk_index`: `0, 1, 2, ...`
  - `chunk_id`: Deterministic `"{video_id}_{chunk_index}"`
  - `start_seconds`: Integer start time in seconds
  - `timestamp`: Formatted `"MM:SS"` or `"HH:MM:SS"`
  - `source_url`: `"https://www.youtube.com/watch?v={video_id}&t={start_seconds}s"`

---

## 6. Embedding Pipeline: Batching, Rate Limits, Retries & Recovery

Gemini Embedding 2 (`gemini-embedding-2-preview`) is assumed to have a free-tier limit of **~100 RPM** (to be verified during implementation). Unthrottled per-chunk calls will trigger HTTP `429`.

```mermaid
flowchart TD
    S[Chunks List] --> B[Slice into Batches of EMBEDDING_BATCH_SIZE]
    B --> L{Next Batch}
    L --> R[embed_documents with Exponential Backoff + Jitter]
    R -->|429 / 5xx / Timeout| W[Wait base * 2^attempt + jitter]
    W -->|Retries Left| R
    W -->|Exhausted| FAIL[Return 429/502 Error]
    R -->|400 / 401 / 403| FAST[Fail Fast - No Retry]
    R -->|Success| UP[Upsert Batch to ChromaDB with Deterministic chunk_id]
    UP --> MORE{More Batches?}
    MORE -->|Yes| SLEEP[Sleep EMBEDDING_BATCH_DELAY_SECONDS 30-60s]
    SLEEP --> L
    MORE -->|No| DONE[All Chunks Persisted]
```

### Key Mechanisms
1. **Batch Construction:** Chunks are sliced into batches of `EMBEDDING_BATCH_SIZE` (default `25`). Each batch is sent in a single `embeddings.embed_documents(texts)` call.
2. **Conservative Waiting (30–60s):** Between consecutive batch cycles, the pipeline sleeps `EMBEDDING_BATCH_DELAY_SECONDS` (default `35` seconds). **No sleep** occurs if there is only 1 batch or after the final batch.
3. **Exponential Backoff + Jitter:** Retryable errors (`429`, `ResourceExhausted`, `500`, `502`, `503`, `504`, timeouts) wait `min(BASE * (2 ** attempt) + random.uniform(0, 2), 120)` up to `EMBEDDING_MAX_RETRIES` (default `4`). Permanent errors (`400`, `401`, `403`) fail immediately.
4. **Incremental Persistence & Recovery:** Each batch is upserted to ChromaDB immediately upon completion using deterministic IDs (`{video_id}_{chunk_index}`). Retries never duplicate vectors, and partial progress is preserved.
5. **Duplicate Prevention:** `POST /api/videos/process` checks `session_cache` and `vector_store.is_video_indexed(video_id)` before touching YouTube or Gemini.

---

## 7. Groq Integration, Summarization & Q&A Architecture

- **Model:** `ChatGroq(model=settings.GROQ_MODEL_NAME, temperature=settings.GROQ_TEMPERATURE, api_key=settings.GROQ_API_KEY)` with `openai/gpt-oss-120b`.
- **Summarization Strategy:**
  - **Short/Medium Videos (`<= 15` chunks):** Pass all chronological chunks with `[MM:SS]` prefixes into a single structured summary prompt.
  - **Long Videos (`> 15` chunks):** Use **Map-Reduce** over 4–5 chronological chunk groups: summarize each group (*Map*), then synthesize into the final structured summary (*Reduce*) covering Overview, Main Concepts, Key Points, Important Explanations, Conclusions, Terminology, and Timestamps.
  - *Trade-off:* Map-reduce costs 5–6 Groq calls for long videos instead of 1, but guarantees full-video coverage without hitting context limits.

### RAG Q&A Workflow

```mermaid
sequenceDiagram
    participant FE as React ChatPanel
    participant API as POST /api/chat
    participant EMB as Gemini Embedding 2
    participant DB as ChromaDB
    participant LLM as Groq (openai/gpt-oss-120b)

    FE->>API: { video_id, question, chat_history }
    API->>DB: Verify video_id is indexed
    API->>EMB: embed_query(question)
    EMB-->>API: Query vector
    API->>DB: similarity_search(k=5, filter={video_id})
    DB-->>API: Top-k chunks + timestamps
    API->>LLM: System Prompt + Context + History + Question
    LLM-->>API: Grounded Answer
    API-->>FE: { video_id, answer, sources: [{timestamp, start_seconds, text}] }
```

- **Cross-Video Isolation:** Every ChromaDB query enforces `filter={"video_id": video_id}`.
- **Hallucination Guard:** System prompt instructs Groq to answer *only* from retrieved transcript chunks and state *"The video transcript does not provide enough information to answer that question."* when unsupported.

---

## 8. ChromaDB & Persistence Strategy

- **Why ChromaDB:** Embedded Python vector database requiring no external server or Docker, native `langchain-chroma` support, local disk persistence, and `where` metadata filtering.
- **Local Development:** `CHROMA_PERSIST_DIR=./data/chroma` and `VIDEO_CACHE_DIR=./data/cache`.
- **Render Deployment:**
  - **Render Free Tier:** Default filesystem is **ephemeral**—data is lost on spin-down, restart, or redeploy.
  - **Render Paid Tier (Persistent Disk):** Mount a disk at `/var/data` and set `CHROMA_PERSIST_DIR=/var/data/chroma` and `VIDEO_CACHE_DIR=/var/data/cache`.
  - **Behavior Without Persistence:** If the container restarts on free tier, users simply re-submit the YouTube URL to re-index the video.

---

## 9. API Endpoint Design & Examples

### `GET /api/health`
- **Response (`200 OK`):**
```json
{ "status": "ok", "llm_model": "openai/gpt-oss-120b", "embedding_model": "gemini-embedding-2-preview" }
```

### `POST /api/videos/process`
- **Request:**
```json
{ "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ" }
```
- **Response (`200 OK`):**
```json
{
  "video_id": "dQw4w9WgXcQ",
  "source_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "summary": "## Video Overview\n...",
  "chunk_count": 12,
  "cached": false,
  "created_at": "2026-12-01T14:00:00Z"
}
```
- **Errors:** `400` (invalid URL/ID), `404`/`422` (no transcript), `429` (rate limit), `502` (YouTube/Gemini/Groq failure).

### `POST /api/chat`
- **Request:**
```json
{
  "video_id": "dQw4w9WgXcQ",
  "question": "What is the main topic discussed?",
  "chat_history": [
    { "role": "user", "content": "Give me a quick intro." },
    { "role": "assistant", "content": "The speaker introduces..." }
  ]
}
```
- **Response (`200 OK`):**
```json
{
  "video_id": "dQw4w9WgXcQ",
  "answer": "At 01:15, the speaker explains...",
  "sources": [
    { "timestamp": "01:15", "start_seconds": 75, "text": "..." }
  ]
}
```
- **Errors:** `400`/`422` (empty question), `404` (video not indexed), `502` (Gemini/Groq failure).

### `GET /api/videos` & `GET /api/videos/{video_id}`
- Lists all cached video sessions or fetches a single cached video session (`404` if not found).

---

## 10. Project Folder Structure

```text
youtube-summarizer/
├── prd.md
├── architecture.md
├── design.md
├── phases.md
├── mentor_rules.md
├── README.md
├── .gitignore
│
├── frontend/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Sidebar.jsx
│       │   ├── VideoInput.jsx
│       │   ├── ProcessingStatus.jsx
│       │   ├── VideoPlayer.jsx
│       │   ├── SummaryPanel.jsx
│       │   ├── ChatPanel.jsx
│       │   ├── EmptyState.jsx
│       │   └── ErrorBanner.jsx
│       ├── services/
│       │   └── api.js
│       ├── utils/
│       │   └── formatters.js
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
└── backend/
    ├── requirements.txt
    ├── .env.example
    ├── app/
    │   ├── __init__.py
    │   ├── main.py
    │   ├── config.py
    │   ├── api/
    │   │   ├── __init__.py
    │   │   └── routes.py
    │   ├── models/
    │   │   ├── __init__.py
    │   │   └── schemas.py
    │   ├── services/
    │   │   ├── __init__.py
    │   │   ├── transcript_service.py
    │   │   └── session_cache.py
    │   ├── rag/
    │   │   ├── __init__.py
    │   │   ├── chunker.py
    │   │   ├── embeddings.py
    │   │   ├── vector_store.py
    │   │   ├── summarizer.py
    │   │   └── qa.py
    │   └── utils/
    │       ├── __init__.py
    │       └── youtube.py
    ├── data/
    │   ├── chroma/
    │   └── cache/
    └── .venv/
```

---

## 11. Environment Variables & Security

- **Frontend (`frontend/.env` / Vercel):** `VITE_API_BASE_URL` (`http://localhost:8000` locally, `https://<backend>.onrender.com` in prod). **Never** put `GROQ_API_KEY` or `GOOGLE_API_KEY` in frontend env vars.
- **Backend (`backend/.env` / Render):** `GROQ_API_KEY`, `GOOGLE_API_KEY`, `GROQ_MODEL_NAME`, `GROQ_TEMPERATURE`, `EMBEDDING_MODEL_NAME`, `EMBEDDING_BATCH_SIZE`, `EMBEDDING_BATCH_DELAY_SECONDS`, `EMBEDDING_MAX_RETRIES`, `EMBEDDING_RETRY_BASE_SECONDS`, `CHUNK_SIZE`, `CHUNK_OVERLAP`, `TRANSCRIPT_CHUNK_SECONDS`, `RETRIEVAL_TOP_K`, `CHROMA_PERSIST_DIR`, `VIDEO_CACHE_DIR`, `CORS_ORIGINS`.

---

## 12. Deployment Architecture (Vercel & Render)

```mermaid
flowchart LR
    Browser[User Browser] -->|HTTPS| Vercel[Vercel\nReact + Vite Static SPA]
    Vercel -->|VITE_API_BASE_URL| Render[Render Web Service\nFastAPI + Uvicorn --host 0.0.0.0 --port $PORT]
    Render -->|Mount /var/data optional| Disk[(Render Persistent Disk)]
    Render --> GEM[Gemini Embedding 2 API]
    Render --> GROQ[Groq API]
```

### Free-Tier Hosting Limitations & Trade-Offs
- **Cold Starts:** Render free tier sleeps after 15 minutes of inactivity, causing 30–60s delay on the first request.
- **Request Timeouts:** Long videos requiring multiple 35s embedding delays may exceed Render's ~100s HTTP proxy timeout during synchronous `POST /api/videos/process` calls.
- **Ephemeral Disk:** Free Render instances lose `data/chroma` and `data/cache` on restart/redeploy unless upgraded with a Persistent Disk.
- **Memory Constraints:** Render free tier (512 MB RAM) is sufficient for ChromaDB on individual/small collections, but very large multi-thousand-chunk collections should be monitored.
