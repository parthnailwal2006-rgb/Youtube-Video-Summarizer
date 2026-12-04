# YouTube AI Summarizer

A full-stack **Retrieval-Augmented Generation (RAG)** web application that transforms any captioned YouTube video into a structured, readable Markdown summary and an interactive Q&A workspace with clickable video timestamps.

---

## Features

- **Flexible YouTube URL Support:** Works with `youtube.com/watch?v=`, `youtu.be/`, `youtube.com/embed/`, and `youtube.com/shorts/` (including `&t=`, `&si=`, and `&list=` parameters).
- **Timestamped Transcript Ingestion:** Fetches captions with `start_seconds` metadata via LangChain's `YoutubeLoader` (`TranscriptFormat.CHUNKS`) and splits oversized segments with `RecursiveCharacterTextSplitter`.
- **Rate-Limit-Aware Gemini Embeddings:** Batches chunks using **Gemini Embedding 2** (`gemini-embedding-2-preview`) with configurable inter-batch delays (30–60s), exponential backoff + jitter on HTTP `429` / transient errors, and incremental resume on partial failures.
- **Persistent ChromaDB + Session Cache:** Stores chunk vectors in ChromaDB (`CHROMA_PERSIST_DIR`) and summaries in `VIDEO_CACHE_DIR` so already-processed videos return immediately without re-embedding.
- **Structured Map-Reduce Summarization:** Uses **Groq `openai/gpt-oss-120b`** with `ChatPromptTemplate` to summarize short and long (30+ min) videos into clear sections (*Overview, Main Concepts, Key Points, Important Explanations, Conclusions, Terminology*).
- **Grounded Video Q&A & Click-to-Seek:** Answers follow-up questions strictly from the active video's chunks (`where={"video_id": video_id}`), filters low-relevance queries before calling Groq, and renders clickable `[MM:SS]` timestamp pills that jump the embedded YouTube player.
- **Prompt-Injection & Hallucination Guards:** Validates `chat_history` roles (`Literal["user", "assistant"]`), wraps transcript/question inputs in `<transcript>` / `<question>` XML delimiters, and enforces an honest fallback when the transcript lacks an answer.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, JavaScript, Tailwind CSS, Axios, Lucide React, `react-markdown`, `remark-gfm` |
| **Backend** | Python, FastAPI, Uvicorn, Pydantic, `python-dotenv` |
| **AI / RAG** | LangChain (`langchain-groq`, `langchain-google-genai`, `langchain-chroma`, `langchain-community`, `langchain-text-splitters`), Groq `openai/gpt-oss-120b`, Gemini Embedding 2 |
| **Vector Store & Transcripts** | ChromaDB (persistent local storage), `youtube-transcript-api` |

---

## Project Structure

```text
youtube-summarizer/
├── prd.md
├── architecture.md
├── design.md
├── phases.md
├── mentor_rules.md
├── .gitignore
├── frontend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── components/        # Navbar, VideoInput, ProcessingStatus, VideoPlayer, SummaryPanel, ChatPanel, EmptyState, ErrorBanner
│       ├── services/api.js    # Centralized Axios client & error interceptor
│       ├── utils/formatter.js
│       └── App.jsx
└── backend/
    ├── .env.example
    ├── requirements.txt
    ├── app/
    │   ├── config.py          # Centralized environment settings
    │   ├── api/
    │   │   ├── main.py        # FastAPI app + CORS middleware
    │   │   └── routes.py      # /api/health, /api/videos/process, /api/chat, /api/videos
    │   ├── models/schemas.py  # Pydantic v2 request/response contracts
    │   ├── services/          # transcript_service.py, session_cache.py
    │   ├── rag/               # chunker.py, embeddings.py, vector_store.py, summarizer.py, qa.py
    │   └── utils/youtube.py   # URL validation & timestamp formatting
    └── tests/
        ├── test_youtube.py    # Unit & API validation tests
        └── golden_eval.py     # 11-video golden evaluation suite
```

---

## Local Setup

### 1. Backend (`backend/`)

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Create `backend/.env` from `backend/.env.example` and add your keys:
```env
GROQ_API_KEY=your_groq_api_key
GOOGLE_API_KEY=your_google_gemini_api_key
```

Start the FastAPI server:
```powershell
uvicorn app.api.main:app --reload --port 8000
```
- Swagger UI: `http://localhost:8000/docs`
- Health check: `http://localhost:8000/api/health`

### 2. Frontend (`frontend/`)

```powershell
cd frontend
npm install
```

Create `frontend/.env` from `frontend/.env.example`:
```env
VITE_API_BASE_URL=http://localhost:8000
```

Start the Vite dev server:
```powershell
npm run dev
```
Open `http://localhost:5173`.

---

## Testing

- **Backend unit & API validation tests:**
  ```powershell
  cd backend
  .\venv\Scripts\python.exe -m pytest -v
  ```
- **Frontend production build check:**
  ```powershell
  cd frontend
  npm run build
  ```

---

## Deployment Notes (Render & Vercel)

- **Backend (Render Web Service):**
  - Root Directory: `backend`
  - Build Command: `pip install -r requirements.txt`
  - Start Command: `uvicorn app.api.main:app --host 0.0.0.0 --port $PORT`
  - Set `GROQ_API_KEY`, `GOOGLE_API_KEY`, `CORS_ORIGINS` (your Vercel URL without a trailing slash), and `CHROMA_PERSIST_DIR` / `VIDEO_CACHE_DIR` (mount `/var/data` if using a Render Persistent Disk).
- **Frontend (Vercel):**
  - Root Directory: `frontend`
  - Build Command: `npm run build` | Output Directory: `dist`
  - Set `VITE_API_BASE_URL=https://<your-backend>.onrender.com` (never expose backend API keys in Vercel).
