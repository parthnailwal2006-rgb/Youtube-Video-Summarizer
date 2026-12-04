# Product Requirements Document (PRD): YouTube AI Summarizer

## 1. Project Overview

**YouTube AI Summarizer** is a full-stack, beginner-friendly Retrieval-Augmented Generation (RAG) web application that turns any YouTube video with an available transcript into a structured, readable summary and an interactive Q&A experience.

Users paste a YouTube video URL into a modern React web interface. The backend validates the URL, extracts the video ID, checks whether the video has already been processed, retrieves the video's transcript with timestamps, splits it into chunks, generates vector embeddings in rate-limit-aware batches, and stores them persistently. Using an LLM, the application generates a structured summary and answers follow-up questions strictly grounded in the video's transcript—displaying relevant source timestamps so users can jump directly to the corresponding moment in the video.

The application requires no login, registration, authentication, or paid user accounts.

---

## 2. Problem Statement

Long-form YouTube videos—such as university lectures, technical tutorials, podcasts, conference talks, and documentaries—pack dense knowledge into 30-minute to 3-hour formats:
- Watching an entire video just to extract core takeaways or verify a specific point is slow and inefficient.
- Video descriptions and chapters are often missing, incomplete, or promotional.
- Pasting an entire raw transcript into a general-purpose chatbot hits context limits, loses timestamp attribution, and increases the risk of hallucinated answers.

**YouTube AI Summarizer** solves this by indexing the video's transcript with timestamp metadata, generating a structured summary via retrieval, and enabling grounded, timestamp-cited Q&A.

---

## 3. Product Vision

Empower learners, developers, and researchers to absorb and interrogate long-form YouTube videos as effortlessly as reading a well-organized document with interactive citations—using a clean, modular, zero-auth web application that respects free-tier AI API limits.

---

## 4. Product Goals

1. **Structured, Grounded Summarization:** Deliver a clear, multi-section summary of any YouTube video with an available transcript without dumping an entire oversized transcript into one prompt.
2. **Contextual Video Q&A:** Allow users to ask multiple follow-up questions about the active video, receiving answers strictly grounded in retrieved transcript excerpts with clickable timestamps.
3. **Rate-Limit-Safe & Resource-Conscious Operation:** Respect free-tier embedding limits (assumed ~100 RPM) via configurable batching, conservative inter-batch delays, retries with backoff, and persistent caching so videos are never re-embedded unnecessarily.
4. **Beginner-Friendly & Maintainable Design:** Keep the system modular, readable, and free of overengineering (no authentication, no microservices, no Docker unless genuinely required).
5. **Local & Cloud Readiness:** Support smooth local development as well as public deployment on Vercel (frontend) and Render (backend).

---

## 5. Target Users

- **Students & Self-Learners:** Summarizing lectures, tutorials, and courses, and asking clarifying questions about specific topics.
- **Software Developers & Engineers:** Extracting key concepts, terminology, and explanations from conference talks and deep-dives.
- **Researchers & Analysts:** Reviewing long interviews, panels, or briefings and jumping straight to exact timestamps.

---

## 6. Scope

### In Scope
- YouTube URL submission, validation, and video ID extraction (`youtube.com/watch?v=`, `youtu.be/`, `youtube.com/embed/`, `youtube.com/shorts/`).
- Transcript retrieval with timestamp metadata (no video/audio file downloading or speech-to-text).
- Transcript normalization, chunking, rate-limit-aware batch embedding, and persistent vector storage.
- Pre-processing cache check to reuse previously processed videos without re-embedding.
- Structured summary generation (overview, main concepts, key points, important explanations, conclusions, terminology, and timestamps where possible).
- Interactive Q&A chat strictly scoped to the active video, maintaining active session chat history and returning source timestamps.
- Embedded YouTube player supporting timestamp navigation.
- Switching to / processing another video cleanly.
- Clear, user-friendly error handling across all failure modes.

### Out of Scope
- User authentication, registration, login/logout, or personal accounts.
- Payments, subscriptions, or billing.
- Multi-user real-time collaboration or shared workspaces.
- Downloading, storing, or transcoding YouTube video/audio files or running speech-to-text (e.g., Whisper).
- Cross-video search (searching across multiple videos at once); Q&A is strictly scoped to one active video at a time.
- Native mobile apps (responsive web only).

---

## 7. Functional Requirements

### 7.1 YouTube URL Input & Validation
- **FR-1.1:** Users can paste a YouTube video URL into an input field and submit it for processing.
- **FR-1.2:** The backend validates the URL and extracts the 11-character YouTube video ID.
- **FR-1.3:** Supported URL formats include:
  - `youtube.com/watch?v=VIDEO_ID` (including extra query parameters such as `&t=`, `&list=`)
  - `youtu.be/VIDEO_ID`
  - `youtube.com/embed/VIDEO_ID`
  - `youtube.com/shorts/VIDEO_ID`
- **FR-1.4:** Malformed URLs, non-YouTube URLs, and invalid video IDs are rejected with clear error messages.

### 7.2 Transcript Retrieval & Deduplication
- **FR-2.1:** Before fetching or embedding, the backend checks whether the `video_id` has already been processed and stored persistently. If found, it reuses the stored data and returns the cached summary without re-embedding.
- **FR-2.2:** For new videos, the backend retrieves the transcript with timestamps and metadata.
- **FR-2.3:** Videos that are inaccessible or lack available transcripts return an understandable error.

### 7.3 Chunking & Rate-Limit-Aware Embedding
- **FR-3.1:** Transcripts are normalized and split into chunks with configurable size and overlap while preserving `video_id`, `chunk_id`, `source_url`, and timestamp metadata.
- **FR-3.2:** Embeddings are generated in configurable batches rather than one API call per chunk.
- **FR-3.3:** A conservative, configurable delay (30–60 seconds) is applied between embedding batch-processing cycles when multiple batches are required.
- **FR-3.4:** HTTP 429 rate-limit errors and transient failures are handled with retries using exponential backoff and jitter; permanently invalid requests fail fast.
- **FR-3.5:** Persistent storage and deterministic chunk IDs prevent duplicate embeddings and allow safe recovery if a partial failure occurs.

### 7.4 Summary Generation
- **FR-4.1:** The system generates a readable, structured summary containing:
  - Video Overview
  - Main Concepts
  - Key Points
  - Important Explanations
  - Conclusions
  - Terminology
  - Relevant timestamps where possible
- **FR-4.2:** Summarization handles long transcripts without dumping the entire raw transcript into a single oversized prompt.

### 7.5 Video Q&A
- **FR-5.1:** Users can ask multiple contextual questions about the active processed video.
- **FR-5.2:** Chat history is maintained during the active video session.
- **FR-5.3:** Answers rely strictly on retrieved chunks from the active video (preventing cross-video leakage).
- **FR-5.4:** If the transcript does not contain enough information to answer a question, the AI clearly states this rather than fabricating an answer.
- **FR-5.5:** Responses display relevant source timestamps where available, and clicking a timestamp navigates the embedded video player to that point.

### 7.6 Video Session Management
- **FR-6.1:** Each processed video has a session identifier (`video_id`) that frontend requests reference.
- **FR-6.2:** Users can start a new video session or switch to a previously processed video.

---

## 8. Non-Functional Requirements

- **NFR-1 (Modularity & Readability):** Separate frontend and backend codebases, structured cleanly for developers learning React, Python, FastAPI, LangChain, and RAG.
- **NFR-2 (Configuration & Security):** API keys and tunable parameters live in environment variables (`.env` / `.env.example`), never hardcoded or exposed in frontend code.
- **NFR-3 (API Documentation):** FastAPI automatically documents all endpoints via Swagger UI (`/docs`).
- **NFR-4 (Responsive UI):** Clean, usable layout on desktop, tablet, and mobile screens.
- **NFR-5 (Local & Cloud Execution):** Runs locally without Docker and deploys to Vercel (frontend) and Render (backend) with configurable storage paths.
- **NFR-6 (No Auth & No Paid Bloat):** Zero login/registration flows; avoids unnecessary paid services or state-management libraries.

---

## 9. Detailed User Flows

### Flow 1: Process and Summarize a Video
1. User opens the application and sees an empty-state dashboard with a YouTube URL input bar.
2. User pastes a YouTube URL and clicks **Summarize**.
3. Frontend displays a multi-step processing indicator (*Validating URL → Retrieving Transcript → Generating Embeddings → Generating Summary*).
4. Backend validates the URL, checks persistent cache, retrieves the transcript (if new), chunks and embeds in rate-limit-aware batches, stores vectors, generates the structured summary, and returns the session payload.
5. Frontend displays the embedded YouTube player, the structured summary, and the Q&A chat panel.

### Flow 2: Ask Questions & Navigate Timestamps
1. User types a question in the Q&A chat input (or clicks a suggested starter question) and submits.
2. Frontend appends the user message, shows a loading indicator, and sends `{ video_id, question, chat_history }` to the backend.
3. Backend retrieves relevant chunks for `video_id`, generates a grounded answer, and returns the answer with source timestamps.
4. Frontend renders the answer and clickable timestamp pills (e.g., `04:15`).
5. User clicks `04:15`; the embedded YouTube player jumps to `255` seconds.

### Flow 3: Switch or Process Another Video
1. User clicks **New Video** or selects a previously processed video from the session list.
2. If selecting a previously processed video, the backend returns the cached summary immediately (`cached: true`) without re-embedding.
3. If submitting a new URL, a fresh chat session starts for the new `video_id`.

---

## 10. Feature Descriptions & User Interaction Expectations

- **URL Input Bar:** Supports pasting any valid YouTube URL format, clearing input, and keyboard submit (`Enter`). Disables duplicate submissions while processing.
- **Processing Status Indicator:** Communicates progress clearly—especially during multi-batch embedding delays (30–60s) so the user knows the app is working rather than frozen.
- **Embedded Video Player:** Plays the active YouTube video inline and responds to timestamp clicks.
- **Structured Summary Panel:** Displays cleanly formatted Markdown sections with a one-click **Copy** button and a **Cached** indicator when served from storage.
- **Interactive Q&A Chat:** Supports multi-turn questions within the active video session, displays ground-truth disclaimers when information is absent, and renders clickable timestamp citations.
- **Session List:** Allows switching back to previously processed videos without losing their summaries or re-running embeddings.

---

## 11. High-Level API Expectations

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Verify backend availability and active model configuration |
| `POST` | `/api/videos/process` | Validate URL, extract/check cache, embed if new, and return structured summary |
| `POST` | `/api/chat` | Answer a question scoped to `video_id` with source timestamps |
| `GET` | `/api/videos` | List processed video sessions available in storage |
| `GET` | `/api/videos/{video_id}` | Retrieve cached summary and metadata for a specific video |

---

## 12. Constraints

- **Embedding Free-Tier Rate Limit:** Assumed ~100 RPM for Gemini Embedding 2; requires batching, inter-batch delays, and retry handling. Actual limits must be verified during implementation.
- **Transcript Dependency:** Only videos with accessible YouTube captions/transcripts can be processed.
- **Free-Tier Hosting Limits:** Free cloud tiers (Render/Vercel) have cold starts, request timeout limits (~100s on Render proxies), memory limits, and ephemeral filesystems unless persistent disks are configured.

---

## 13. Error Scenarios

| Scenario | Expected Behavior |
| :--- | :--- |
| Invalid or malformed URL | Return `400`/`422` with clear guidance on supported YouTube URL formats |
| Invalid `video_id` | Return `400` stating a valid 11-character video ID could not be extracted |
| Video inaccessible or transcript unavailable | Return `404`/`422` explaining captions are disabled or unavailable |
| Transcript retrieval failure | Return `502` asking the user to retry |
| Embedding API rate-limit (`429`) | Retry with exponential backoff; if exhausted, return `429` with retry guidance |
| Embedding / Groq API failure | Return `502` with a clear service error message |
| Vector store failure | Return `500` with a storage error message |
| Empty question | Return `400`/`422` prompting the user to enter a question |
| Video not processed before chat | Return `404` instructing the user to process the video first |
| Network error / Backend unavailable / Timeout | Frontend displays a clear banner noting potential server wake-up delay |

---

## 14. Acceptance Criteria

1. All 4 supported YouTube URL formats resolve to the correct 11-character `video_id`.
2. Re-submitting an already-processed `video_id` returns the cached summary without calling the embedding API.
3. Multi-batch embedding respects configurable batch size, 30–60s inter-batch delays, and retry/backoff rules.
4. Generated summaries include structured sections (overview, concepts, key points, explanations, conclusions, terminology).
5. Q&A answers are grounded strictly in the active video's transcript; unrelated questions are not fabricated.
6. Clicking a timestamp pill seeks the embedded YouTube player to that exact time.
7. All error scenarios produce understandable JSON errors and clean UI error banners.
8. Application runs locally without Docker and deploys cleanly to Vercel + Render.

---

## 15. Out-of-Scope Features

- User accounts, authentication, or role-based access.
- Payment gateways or subscription tiers.
- Video/audio downloading or Whisper-based transcription.
- Multi-video global search.
- Real-time collaborative editing or sharing.

---

## 16. Product Limitations

- **Processing Time for Long Videos:** Due to intentional 30–60s delays between embedding batches, a 2-hour video will take several minutes to index the first time.
- **Caption Quality:** Summary and Q&A accuracy depend directly on the quality of YouTube's manual or auto-generated transcript.
- **Ephemeral Cloud Storage on Free Hosting:** Without a paid persistent disk on Render, cached videos and embeddings reset whenever the backend container restarts or redeploys.
