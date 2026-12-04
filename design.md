# UI/UX Design Document: YouTube AI Summarizer

This design is derived from [prd.md](file:///c:/AI%20development/YOUTUBE/prd.md) and [architecture.md](file:///c:/AI%20development/YOUTUBE/architecture.md). Every component maps directly to the React + Vite + JavaScript + Tailwind CSS + Lucide React architecture.

---

## 1. Design Philosophy & Visual Direction

- **Content-First AI Workspace:** No generic CRUD tables or unnecessary dashboard widgets. The video player, structured summary, and Q&A chat are the focal points.
- **Dark-Mode-First Palette:** Deep zinc surfaces (`#09090B` / `#18181B`) minimize eye strain while watching videos and reading long summaries, paired with crisp indigo (`#6366F1`) AI accents and YouTube red (`#EF4444`) brand cues.
- **Calm, Purposeful Motion:** Subtle loading spinners and skeletons only—no distracting animations.

---

## 2. Component Hierarchy

```text
App (state: activeVideo, sessions, messages, isProcessing, processingStage, isChatLoading, error)
├── Navbar (brand, mobile sidebar toggle, backend status dot)
├── Sidebar (New Video button, Processed Videos session list)
└── MainContent
    ├── VideoInput (YouTube URL input, clear button, Summarize button)
    ├── ErrorBanner (dismissible error alert + retry action)
    ├── EmptyState (onboarding guide + example URLs)
    ├── ProcessingStatus (4-step pipeline progress indicator)
    └── VideoWorkspace (active video split view)
        ├── VideoPlayer (YouTube iframe + seekTo handler)
        ├── SummaryPanel (structured summary, Cached badge, Copy button, skeleton)
        └── ChatPanel (starter chips, message list, timestamp pills, question input)
```

---

## 3. Color Palette (Exact HEX Codes)

| Token | HEX | Tailwind Class | Usage |
| :--- | :--- | :--- | :--- |
| **App Background** | `#09090B` | `bg-zinc-950` | Main viewport background |
| **Panel Surface** | `#18181B` | `bg-zinc-900` | Sidebar, SummaryPanel, ChatPanel |
| **Elevated Surface** | `#27272A` | `bg-zinc-800` | Inputs, hover states, AI message cards |
| **Subtle Border** | `#27272A` | `border-zinc-800` | Card borders, dividers |
| **Focus Border** | `#6366F1` | `border-indigo-500` | Active input focus ring |
| **Primary Accent** | `#6366F1` | `bg-indigo-500` | Summarize/Send buttons, active states |
| **Primary Hover** | `#4F46E5` | `hover:bg-indigo-600` | Button hover state |
| **YouTube Accent** | `#EF4444` | `text-red-500` | Brand `Youtube` icon |
| **Timestamp Pill Bg** | `#1E1B4B` | `bg-indigo-950` | Clickable timestamp pill background |
| **Timestamp Pill Text** | `#A5B4FC` | `text-indigo-300` | Clickable timestamp pill text |
| **Text Primary** | `#FAFAFA` | `text-zinc-50` | Headings and primary content |
| **Text Secondary** | `#A1A1AA` | `text-zinc-400` | Helper text, subtitles |
| **Text Muted** | `#71717A` | `text-zinc-500` | Placeholders, secondary metadata |
| **Success** | `#10B981` | `text-emerald-500` | Cached badge, completed steps |
| **Warning** | `#F59E0B` | `text-amber-500` | Rate-limit batch delay notice |
| **Error Bg / Border** | `#450A0A` / `#991B1B` | `bg-red-950/60 border-red-800` | ErrorBanner container |
| **Error Text** | `#FCA5A5` | `text-red-300` | Error message text |

---

## 4. Typography, Spacing & Border Radius

- **Fonts:** `Inter` (`font-sans`) for UI & summaries; `JetBrains Mono` (`font-mono`) for timestamps (`04:32`) and `video_id`s.
- **Type Scale:**
  - Navbar Title: `text-lg font-semibold tracking-tight` (`18px`)
  - Section Headings: `text-base font-semibold text-zinc-50` (`16px`)
  - Body / Summary / Chat: `text-sm leading-relaxed text-zinc-300` (`14px`)
  - Timestamp Pills & Metadata: `font-mono text-xs` (`12px`)
- **Spacing:** Tailwind 4px grid (`gap-2`, `gap-4`, `gap-6`, `p-4`, `p-5`, `max-w-7xl mx-auto`).
- **Border Radius:**
  - Panels & Cards: `rounded-xl` (`12px`)
  - Inputs & Buttons: `rounded-lg` (`8px`)
  - Timestamp Pills & Badges: `rounded-full` (`9999px`)

---

## 5. UI Component Styles & States

### Button Styles
- **Primary Button:** `bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed`
- **Secondary / Ghost Button:** `bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm px-3 py-1.5 rounded-lg border border-zinc-700`
- **Timestamp Pill:** `bg-indigo-950 hover:bg-indigo-900 text-indigo-300 border border-indigo-800/60 font-mono text-xs px-2.5 py-1 rounded-full inline-flex items-center gap-1 cursor-pointer`

### Input & Card Styles
- **Inputs (`VideoInput`, `ChatPanel`):** `bg-zinc-900 border border-zinc-800 focus-within:border-indigo-500 rounded-xl px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500`
- **Cards (`SummaryPanel`, `ChatPanel`, `ProcessingStatus`):** `bg-zinc-900 border border-zinc-800 rounded-xl p-5`

### Application States
- **Empty State (`EmptyState.jsx`):** Centered card explaining the 3-step workflow (*Paste URL → AI Summarizes → Ask Questions with Timestamps*) with 2–3 clickable example prompt ideas.
- **Processing State (`ProcessingStatus.jsx`):** 4-stage step indicator (*Validating URL → Retrieving Transcript → Generating Embeddings → Generating Summary*) with a subtle amber notice when batching/waiting is active (*"Rate-limit-safe batching active; longer videos may take 30–90s"*).
- **Loading Skeletons:** Pulsing `bg-zinc-800/70 animate-pulse rounded` placeholder blocks in `SummaryPanel` while summarizing, and a typing indicator bubble in `ChatPanel` while `isChatLoading` is true.
- **Error State (`ErrorBanner.jsx`):** Dismissible red alert banner displaying the exact backend or network error message with a close (`X`) button.

---

## 6. Responsive Layout & Navigation

- **Desktop (`lg: >= 1024px`):**
  - Top `Navbar` (`h-14`), collapsible left `Sidebar` (`w-64`), and `MainContent` with `VideoInput` at top.
  - Active `VideoWorkspace` uses a 2-column grid (`grid-cols-1 lg:grid-cols-12 gap-6`):
    - Left (`lg:col-span-7`): `VideoPlayer` (`aspect-video`) stacked above `SummaryPanel`.
    - Right (`lg:col-span-5`): Sticky full-height `ChatPanel` (`lg:h-[calc(100vh-11rem)]`).
- **Tablet (`md: 768px–1023px`):**
  - `Sidebar` toggles as an overlay drawer.
  - `VideoPlayer` sits at top, followed by `SummaryPanel` and `ChatPanel` (or tabbed toggle).
- **Mobile (`< 768px`):**
  - Single-column stack: `Navbar` → `VideoInput` → `VideoPlayer` → Segmented Tab Bar (**Summary** | **Q&A Chat**) so clicking a timestamp in chat keeps the player nearby.
