# Graph Report - YOUTUBE  (2026-12-03)

## Corpus Check
- 39 files · ~22,595 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .css 2)

## Summary
- 431 nodes · 716 edges · 23 communities (19 shown, 4 thin omitted)
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 114 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- routes.py
- App.jsx
- package.json
- phases.md
- Technical Architecture Document: YouTube AI Summarizer
- test_youtube.py
- Product Requirements Document (PRD): YouTube AI Summarizer
- embeddings.py
- schemas.py
- PHASE 1 : Frontend Setup and Dashboard Layout
- PHASE 8 : ChromaDB and Persistent Vector Storage
- PHASE 13 : Production Preparation and GitHub
- PHASE 5 : Transcript Retrieval
- PHASE 12 : Testing, Error Handling and Optimization
- PHASE 15 : Frontend Deployment on Vercel
- UI/UX Design Document: YouTube AI Summarizer
- .oxlintrc.json
- AI Mentor Rules: YouTube AI Summarizer
- React + Vite

## God Nodes (most connected - your core abstractions)
1. `process_video()` - 19 edges
2. `Product Requirements Document (PRD): YouTube AI Summarizer` - 17 edges
3. `App()` - 15 edges
4. `Technical Architecture Document: YouTube AI Summarizer` - 13 edges
5. `ChatPanel()` - 12 edges
6. `InvalidYouTubeURLError` - 11 edges
7. `chunk_transcript_documents()` - 10 edges
8. `embed_texts_with_retry()` - 10 edges
9. `extract_video_id()` - 10 edges
10. `lucide-react` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Milestone 8.1 — Initialize Persistent ChromaDB & Existence Check` --references--> `get_vector_store()`  [INFERRED]
  phases.md → backend/app/rag/vector_store.py
- `Milestone 8.2 — Implement Idempotent Batch Upsert & `video_id`-Filtered Search` --references--> `search_video_chunks()`  [INFERRED]
  phases.md → backend/app/rag/vector_store.py
- `Milestone 12.2 — Write Backend Unit Tests & Verify Production Build` --references--> `format_timestamp()`  [INFERRED]
  phases.md → backend/app/utils/youtube.py
- `Milestone 1.3 — Build the `Navbar` Component Independently` --references--> `Navbar()`  [INFERRED]
  phases.md → frontend/src/components/Navbar.jsx
- `Milestone 1.4 — Build the `Sidebar` Component Independently` --references--> `Sidebar()`  [INFERRED]
  phases.md → frontend/src/components/Sidebar.jsx

## Import Cycles
- None detected.

## Communities (23 total, 4 thin omitted)

### Community 0 - "routes.py"
Cohesion: 0.06
Nodes (39): chat_with_video(), get_video(), get_videos(), health_check(), process_video(), validate_video(), answer_question(), _build_history_messages() (+31 more)

### Community 1 - "App.jsx"
Cohesion: 0.07
Nodes (49): 5. UI Component Styles & States, 6. Responsive Layout & Navigation, Application States, Button Styles, Input & Card Styles, App(), init(), extractVideoId() (+41 more)

### Community 2 - "package.json"
Cohesion: 0.06
Nodes (41): dependencies, axios@^1.21.1, lucide-react@^1.86.0, react@^19.3.1, react-dom@^19.3.1, react-markdown@^10.1.0, remark-gfm@^4.0.1, devDependencies (+33 more)

### Community 3 - "phases.md"
Cohesion: 0.05
Nodes (41): 1. What to install, 1. What to install, 1. What to install, 1. What to install, 1. What to install, 1. What to install, 2. Phase objective, 2. Phase objective (+33 more)

### Community 4 - "Technical Architecture Document: YouTube AI Summarizer"
Cohesion: 0.06
Nodes (35): 10. Project Folder Structure, 11. Environment Variables & Security, 12. Deployment Architecture (Vercel & Render), 1. Overall Architecture, 2. Frontend Architecture, 3. Backend Architecture & Module Responsibilities, 4. Transcript Ingestion & Video ID Extraction, 5. Chunking Strategy (+27 more)

### Community 5 - "test_youtube.py"
Cohesion: 0.10
Nodes (17): chunk_transcript_documents(), split_documents_bounded(), format_timestamp(), test_chunk_transcript_documents_metadata(), test_extract_video_id_invalid(), test_extract_video_id_valid(), test_format_timestamp(), 1. What to install (+9 more)

### Community 6 - "Product Requirements Document (PRD): YouTube AI Summarizer"
Cohesion: 0.07
Nodes (28): 10. Feature Descriptions & User Interaction Expectations, 11. High-Level API Expectations, 12. Constraints, 13. Error Scenarios, 14. Acceptance Criteria, 15. Out-of-Scope Features, 16. Product Limitations, 1. Project Overview (+20 more)

### Community 7 - "embeddings.py"
Cohesion: 0.15
Nodes (17): embed_chunks_in_batches(), embed_texts_with_retry(), EmbeddingRateLimitError, EmbeddingServiceError, get_embedding_model(), _is_retryable(), 1. What to install, 2. Phase objective (+9 more)

### Community 8 - "schemas.py"
Cohesion: 0.32
Nodes (10): ChatRequest, ChatResponse, ChatTurn, HealthResponse, ProcessVideoRequest, ProcessVideoResponse, SourceTimestamp, VideoListResponse (+2 more)

### Community 9 - "PHASE 1 : Frontend Setup and Dashboard Layout"
Cohesion: 0.20
Nodes (10): 1. What to install, 3. Milestones, Common mistakes and troubleshooting, Milestone 1.1 — Initialize Vite React (JS) Project & Verify Dev Server, Milestone 1.2 — Configure Tailwind CSS & Base Dark Theme, Milestone 1.3 — Build the `Navbar` Component Independently, Milestone 1.4 — Build the `Sidebar` Component Independently, PHASE 1 : Frontend Setup and Dashboard Layout (+2 more)

### Community 10 - "PHASE 8 : ChromaDB and Persistent Vector Storage"
Cohesion: 0.20
Nodes (10): 1. What to install, 2. Phase objective, 3. Milestones, Common mistakes and troubleshooting, Milestone 8.1 — Initialize Persistent ChromaDB & Existence Check, Milestone 8.2 — Implement Idempotent Batch Upsert & `video_id`-Filtered Search, Milestone 8.3 — Implement JSON Session Cache (`app/services/session_cache.py`), PHASE 8 : ChromaDB and Persistent Vector Storage (+2 more)

### Community 11 - "PHASE 13 : Production Preparation and GitHub"
Cohesion: 0.22
Nodes (9): 1. What to install, 2. Phase objective, 3. Milestones, Common mistakes and troubleshooting, Milestone 13.1 — Audit `.gitignore` & `.env.example` Files, Milestone 13.2 — Initialize Git & Push to GitHub, PHASE 13 : Production Preparation and GitHub, Phase completion checklist (+1 more)

### Community 12 - "PHASE 5 : Transcript Retrieval"
Cohesion: 0.25
Nodes (8): 1. What to install, 2. Phase objective, 3. Milestones, Common mistakes and troubleshooting, Milestone 5.1 — Fetch Timestamped Transcripts via `YoutubeLoader`, PHASE 5 : Transcript Retrieval, Phase completion checklist, What NOT to do yet

### Community 13 - "PHASE 12 : Testing, Error Handling and Optimization"
Cohesion: 0.25
Nodes (8): 1. What to install, 2. Phase objective, 3. Milestones, Common mistakes and troubleshooting, Milestone 12.2 — Write Backend Unit Tests & Verify Production Build, PHASE 12 : Testing, Error Handling and Optimization, Phase completion checklist, What NOT to do yet

### Community 14 - "PHASE 15 : Frontend Deployment on Vercel"
Cohesion: 0.25
Nodes (8): 1. What to install, 2. Phase objective, 3. Milestones, Common mistakes and troubleshooting, Milestone 15.1 — Import Repository & Set `VITE_API_BASE_URL`, PHASE 15 : Frontend Deployment on Vercel, Phase completion checklist, What NOT to do yet

### Community 15 - "UI/UX Design Document: YouTube AI Summarizer"
Cohesion: 0.33
Nodes (5): 1. Design Philosophy & Visual Direction, 2. Component Hierarchy, 3. Color Palette (Exact HEX Codes), 4. Typography, Spacing & Border Radius, UI/UX Design Document: YouTube AI Summarizer

### Community 16 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 17 - "AI Mentor Rules: YouTube AI Summarizer"
Cohesion: 0.33
Nodes (5): 1. Core Mentoring Rules, 2. Protocol When the User Says: `"Start Phase X"`, 3. End-of-Phase Tracking, AI Mentor Rules: YouTube AI Summarizer, `progress.md` Template (Do Not Mark Anything Done During Planning)

### Community 18 - "React + Vite"
Cohesion: 0.50
Nodes (3): Expanding the Oxlint configuration, React Compiler, React + Vite

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ErrorBanner()` connect `App.jsx` to `embeddings.py`?**
  _High betweenness centrality (0.182) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `process_video()` (e.g. with `ProcessVideoRequest` and `ProcessVideoResponse`) actually correct?**
  _`process_video()` has 9 INFERRED edges - model-reasoned connections that need verification._
- **Should `routes.py` be split into smaller, more focused modules?**
  _Cohesion score 0.06103286384976526 - nodes in this community are weakly interconnected._
- **Why does `Milestone 12.1 — Normalize Backend Error Responses & Frontend Network Error Handling` connect `embeddings.py` to `routes.py`, `App.jsx`, `PHASE 12 : Testing, Error Handling and Optimization`?**
  _High betweenness centrality (0.178) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `ChatPanel()` (e.g. with `6. Responsive Layout & Navigation` and `Application States`) actually correct?**
  _`ChatPanel()` has 8 INFERRED edges - model-reasoned connections that need verification._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0701484895033282 - nodes in this community are weakly interconnected._
- **Why does `PHASE 2 : Video Input, Workspace and UI Components` connect `App.jsx` to `phases.md`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._