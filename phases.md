# Development Roadmap: YouTube AI Summarizer

This roadmap is an **AI-assisted, hands-on programming learning journey**, derived from [prd.md](file:///c:/AI%20development/YOUTUBE/prd.md), [architecture.md](file:///c:/AI%20development/YOUTUBE/architecture.md), and [design.md](file:///c:/AI%20development/YOUTUBE/design.md). Work through **one milestone at a time** with your AI mentor (see [mentor_rules.md](file:///c:/AI%20development/YOUTUBE/mentor_rules.md)).

---

# PHASE 1 : Frontend Setup and Dashboard Layout

## 1. What to install
Open a **Frontend Terminal** in the project root (`youtube-summarizer/`):

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install axios lucide-react
npm install -D tailwindcss @tailwindcss/vite
```

- `vite` + `react`: Fast development server and UI library (using **JavaScript**, not TypeScript).
- `axios`: HTTP client we will use in Phase 11 to talk to FastAPI.
- `lucide-react`: Crisp SVG icon library (`Youtube`, `Menu`, `Sparkles`, etc.).
- `tailwindcss` + `@tailwindcss/vite`: Utility-first CSS framework matching `design.md`.

## 2. Phase objective
In this phase, you will scaffold the React application, configure Tailwind CSS with our dark-mode palette, and build the outer dashboard shell (`Navbar`, `Sidebar`, `EmptyState`, and `App.jsx`) using local mock data. By the end, you will have a responsive, runnable UI skeleton ready for interactive components in Phase 2.

## 3. Milestones

### Milestone 1.1 — Initialize Vite React (JS) Project & Verify Dev Server

**Goal:**
Create the `frontend/` workspace using Vite's JavaScript React template and confirm the dev server runs locally.

**Files involved:**
- `frontend/package.json` (created by Vite)
- `frontend/index.html` (created by Vite)
- `frontend/src/App.jsx` (created by Vite)
- `frontend/src/main.jsx` (created by Vite)

**Concepts to understand before coding:**
- **Vite:** A modern frontend build tool that serves ES modules natively during development for near-instant reloads, and bundles optimized static files (`dist/`) for production.
- **JSX (`.jsx`):** JavaScript XML syntax that lets you write HTML-like UI markup inside JavaScript functions.

**Implementation guide:**
1. Run the `npm create vite@latest frontend -- --template react` command from the project root so `frontend/` sits beside `backend/`.
2. Enter `frontend/`, install dependencies with `npm install`, and install `axios`, `lucide-react`, and `@tailwindcss/vite`.
3. Update `frontend/index.html` to set the `<title>` to `YouTube AI Summarizer` and load `Inter` and `JetBrains Mono` from Google Fonts so typography matches `design.md`.
4. Start the dev server with `npm run dev` before writing any custom components to confirm the baseline works.

**Illustrative code:**
```html
<!-- frontend/index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>YouTube AI Summarizer</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

**Code explanation:**
- `<div id="root"></div>` is the mount point where `main.jsx` renders `<App />`.
- Loading `Inter` and `JetBrains Mono` in `index.html` ensures timestamps (`font-mono`) and summary text (`font-sans`) render with the exact fonts specified in `design.md`.

**Expected result:**
The default Vite + React starter page loads at `http://localhost:5173`.

**Verification and testing:**
- Run `npm run dev` inside `frontend/`.
- Open `http://localhost:5173` in your browser and confirm the page renders with zero console errors.

**Checkpoint:**
Vite dev server is running cleanly and `frontend/` uses `.jsx`/`.js` files (no `.ts`/`.tsx`).

---

### Milestone 1.2 — Configure Tailwind CSS & Base Dark Theme

**Goal:**
Enable Tailwind CSS v4 in Vite and apply the dark-mode canvas (`#09090B`) from `design.md`.

**Files involved:**
- `frontend/vite.config.js` (modified)
- `frontend/src/index.css` (modified)
- `frontend/src/App.jsx` (temporarily modified to test a Tailwind class)

**Concepts to understand before coding:**
- **Tailwind v4 Vite Plugin:** `@tailwindcss/vite` scans your `.jsx` files automatically and generates only the utility classes you use—no `tailwind.config.js` is required for basic setup.

**Implementation guide:**
1. Open `frontend/vite.config.js`, import `tailwindcss` from `@tailwindcss/vite`, and add `tailwindcss()` to the `plugins` array.
2. Replace the contents of `frontend/src/index.css` with `@import "tailwindcss";` and base `body` styles for `#09090B` background and `#FAFAFA` text.
3. Render a simple test heading in `App.jsx` with `text-indigo-400` to confirm Tailwind utilities are active.

**Illustrative code:**
```js
// frontend/vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```
```css
/* frontend/src/index.css */
@import "tailwindcss";

body {
  background-color: #09090b;
  color: #fafafa;
  font-family: "Inter", system-ui, -apple-system, sans-serif;
}
```

**Code explanation:**
- `@import "tailwindcss";` injects Tailwind's base reset, component layer, and utility classes.
- Setting `background-color: #09090b` on `body` prevents white flashes while loading.

**Expected result:**
The page background turns deep zinc (`#09090B`) and Tailwind classes style elements immediately.

**Verification and testing:**
- Check `http://localhost:5173` and inspect `<body>` in DevTools to verify `background-color: rgb(9, 9, 11)`.

**Checkpoint:**
Tailwind CSS utilities and dark base styling are working.

---

### Milestone 1.3 — Build the `Navbar` Component Independently

**Goal:**
Create the sticky top navigation bar with brand identity, a mobile sidebar toggle button, and a backend status pill.

**Files involved:**
- `frontend/src/components/Navbar.jsx` (created)

**Concepts to understand before coding:**
- **Presentational Components & Props:** `Navbar` does not own state; it receives `onToggleSidebar` (a callback function) and `backendOnline` (a boolean) as props from its parent.

**Implementation guide:**
1. Create `frontend/src/components/` directory and `Navbar.jsx`.
2. Render a `h-14` sticky header (`bg-zinc-950/90 border-b border-zinc-800`).
3. On the left, add a mobile-only hamburger button (`lg:hidden`) calling `onToggleSidebar`, followed by the red `Youtube` icon (`text-red-500`) and `"YouTube AI Summarizer"` title.
4. On the right, render a status badge showing `"API Ready"` (emerald) or `"Offline"` (zinc) based on `backendOnline`.

**Illustrative code:**
```jsx
// frontend/src/components/Navbar.jsx
import { Menu, Youtube } from "lucide-react";

export default function Navbar({ onToggleSidebar, backendOnline = false }) {
  return (
    <header className="h-14 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur px-4 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          className="lg:hidden p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <Youtube className="w-6 h-6 text-red-500" />
          <span className="text-lg font-semibold tracking-tight text-zinc-50">
            YouTube AI Summarizer
          </span>
        </div>
      </div>

      <span
        className={`text-xs px-2.5 py-1 rounded-full border ${
          backendOnline
            ? "border-emerald-800 text-emerald-400 bg-emerald-950/40"
            : "border-zinc-700 text-zinc-400 bg-zinc-900"
        }`}
      >
        {backendOnline ? "API Ready" : "Mock Mode"}
      </span>
    </header>
  );
}
```

**Code explanation:**
- `lg:hidden` hides the hamburger button on desktop (`>=1024px`) where the sidebar is permanently visible.
- Template literals switch the status pill's border/text colors cleanly without extra CSS files.

**Expected result:**
`Navbar.jsx` exports a clean, reusable header component.

**Verification and testing:**
- Temporarily import `<Navbar onToggleSidebar={() => alert("toggle")} backendOnline={false} />` in `App.jsx`, shrink the browser below `1024px`, and click the menu icon to verify the callback fires.

**Checkpoint:**
`Navbar` renders cleanly at all widths and triggers `onToggleSidebar`.

---

### Milestone 1.4 — Build the `Sidebar` Component Independently

**Goal:**
Create the collapsible session sidebar displaying a `"New Video"` button and a list of processed video sessions.

**Files involved:**
- `frontend/src/components/Sidebar.jsx` (created)

**Concepts to understand before coding:**
- **List Rendering & Keys:** Rendering arrays in React with `.map()` requires a unique `key` prop (`session.video_id`) so React tracks item updates efficiently.
- **Responsive Drawer Pattern:** On desktop, the sidebar sits inline (`lg:static`); on mobile, it slides over content (`fixed inset-y-0 left-0 z-30`).

**Implementation guide:**
1. Create `frontend/src/components/Sidebar.jsx` accepting `isOpen`, `onClose`, `sessions`, `activeVideoId`, `onSelectSession`, and `onNewVideo`.
2. Add a `"New Video"` button at the top (`bg-indigo-500 hover:bg-indigo-600`) that calls `onNewVideo` and closes the mobile drawer.
3. Map over `sessions` to render clickable session items highlighting `session.video_id === activeVideoId`. If `sessions` is empty, display `"No videos processed yet"`.

**Illustrative code:**
```jsx
// frontend/src/components/Sidebar.jsx
import { Plus, Video, X } from "lucide-react";

export default function Sidebar({
  isOpen,
  onClose,
  sessions = [],
  activeVideoId,
  onSelectSession,
  onNewVideo,
}) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-30 w-64 bg-zinc-900 border-r border-zinc-800 p-4 flex flex-col transition-transform lg:static lg:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between mb-4 lg:hidden">
        <span className="text-sm font-semibold text-zinc-200">Sessions</span>
        <button onClick={onClose} className="p-1 text-zinc-400 hover:text-zinc-200">
          <X className="w-4 h-4" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => {
          onNewVideo();
          onClose();
        }}
        className="w-full bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium py-2 px-3 rounded-lg flex items-center justify-center gap-2 mb-6"
      >
        <Plus className="w-4 h-4" />
        New Video
      </button>

      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 mb-2">
        Processed Videos
      </p>

      <div className="flex-1 overflow-y-auto space-y-1">
        {sessions.length === 0 ? (
          <p className="text-xs text-zinc-500 py-2">No videos processed yet.</p>
        ) : (
          sessions.map((s) => (
            <button
              key={s.video_id}
              type="button"
              onClick={() => {
                onSelectSession(s.video_id);
                onClose();
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${
                s.video_id === activeVideoId
                  ? "bg-zinc-800 text-zinc-50 border border-zinc-700"
                  : "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200"
              }`}
            >
              <Video className="w-4 h-4 shrink-0 text-red-400" />
              <span className="truncate font-mono text-xs">{s.video_id}</span>
            </button>
          ))
        )}
      </div>
    </aside>
  );
}
```

**Code explanation:**
- `translate-x-0` vs `-translate-x-full` slides the sidebar smoothly on mobile, while `lg:static lg:translate-x-0` locks it open on desktop.

**Expected result:**
Sidebar renders `"New Video"` and highlights the active `video_id`.

**Verification and testing:**
- Render `<Sidebar>` with 2 mock sessions in `App.jsx` and test clicking between them and toggling open/closed on mobile width.

**Checkpoint:**
`Sidebar` works independently on both mobile and desktop viewports.

---

### Milestone 1.5 — Build `EmptyState` & Connect the Layout in `App.jsx`

**Goal:**
Create the onboarding `EmptyState` component and wire `Navbar`, `Sidebar`, and `EmptyState` together in `App.jsx` with sidebar visibility state.

**Files involved:**
- `frontend/src/components/EmptyState.jsx` (created)
- `frontend/src/App.jsx` (modified)

**Concepts to understand before coding:**
- **Layout Shell:** Using `flex min-h-screen flex-col` for the outer page and `flex flex-1` for `[Sidebar + MainContent]` creates a clean full-height workspace.

**Implementation guide:**
1. Create `EmptyState.jsx` showing a centered card with a `Youtube` + `Sparkles` icon and 3 concise steps (*1. Paste URL → 2. AI Summarizes → 3. Ask Questions with Timestamps*).
2. In `App.jsx`, declare `isSidebarOpen` (`useState(false)`) and mock `sessions` (`useState([...])`).
3. Render `Navbar` at the top, followed by a flex container holding `Sidebar` and `<main>` with `EmptyState`.

**Illustrative code:**
```jsx
// frontend/src/App.jsx
import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import EmptyState from "./components/EmptyState";

const MOCK_SESSIONS = [
  { video_id: "dQw4w9WgXcQ", chunk_count: 12 },
  { video_id: "aircAruvnKk", chunk_count: 28 },
];

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState(null);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col">
      <Navbar onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)} backendOnline={false} />
      <div className="flex flex-1">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          sessions={MOCK_SESSIONS}
          activeVideoId={activeVideoId}
          onSelectSession={(id) => setActiveVideoId(id)}
          onNewVideo={() => setActiveVideoId(null)}
        />
        <main className="flex-1 p-4 lg:p-6 max-w-7xl mx-auto w-full">
          <EmptyState />
        </main>
      </div>
    </div>
  );
}
```

**Code explanation:**
- `setIsSidebarOpen((prev) => !prev)` uses a functional state update so toggling is always reliable.

**Expected result:**
A complete, responsive dark-theme dashboard shell with working sidebar toggle and session highlighting.

**Verification and testing:**
- Click `"New Video"`, click mock session items, and toggle the mobile sidebar at `375px` width.

**Checkpoint:**
Phase 1 dashboard shell is complete and verified.

## Phase completion checklist
- [x] Vite React (JavaScript) project initialized in `frontend/`
- [x] Tailwind CSS configured with `#09090B` dark theme
- [x] `Navbar.jsx`, `Sidebar.jsx`, `EmptyState.jsx`, and `App.jsx` implemented and tested
- [ ] Unresolved issues: None

## Common mistakes and troubleshooting
- **Tailwind classes not applying:** Verify `tailwindcss()` is in `vite.config.js` and `@import "tailwindcss";` is at the top of `src/index.css`.
- **TypeScript files created by mistake:** Ensure you chose `--template react` (not `react-ts`).

## What NOT to do yet
- Do not install or configure backend Python packages yet.
- Do not write Axios API calls yet.

---

# PHASE 2 : Video Input, Workspace and UI Components

## 1. What to install
No new packages are required (all UI icons come from `lucide-react`, already installed in Phase 1).

## 2. Phase objective
In this phase, you will build every interactive workspace component from `design.md`—`VideoInput`, `ProcessingStatus`, `ErrorBanner`, `VideoPlayer`, `SummaryPanel`, and `ChatPanel`—and test them with mock data and responsive mobile tabs before connecting to the backend in Phase 11.

## 3. Milestones

### Milestone 2.1 — Build `VideoInput` Component with Controlled State

**Goal:**
Create the YouTube URL input bar with clear button, Enter-to-submit, and disabled state while processing.

**Files involved:**
- `frontend/src/components/VideoInput.jsx` (created)

**Concepts to understand before coding:**
- **Controlled Input:** React stores the input's text in `useState("")` so we can easily clear it or disable submission when empty or busy.

**Implementation guide:**
1. Create `VideoInput.jsx` accepting `onSubmit` and `isProcessing`.
2. Wrap an `<input>` inside a `<form onSubmit={handleSubmit}>` styled with `focus-within:border-indigo-500`.
3. Show an `X` clear button only when `url` is non-empty, and disable the `"Summarize"` button if `!url.trim() || isProcessing`.

**Illustrative code:**
```jsx
// frontend/src/components/VideoInput.jsx
import { useState } from "react";
import { Link2, Sparkles, X } from "lucide-react";

export default function VideoInput({ onSubmit, isProcessing }) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url.trim() || isProcessing) return;
    onSubmit(url.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-zinc-900 border border-zinc-800 focus-within:border-indigo-500 rounded-xl p-2 flex items-center gap-2 mb-6"
    >
      <Link2 className="w-5 h-5 text-zinc-400 ml-2 shrink-0" />
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Paste a YouTube video URL (youtube.com/watch?v=... or youtu.be/...)"
        className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
      />
      {url && (
        <button type="button" onClick={() => setUrl("")} className="p-1 text-zinc-400 hover:text-zinc-200">
          <X className="w-4 h-4" />
        </button>
      )}
      <button
        type="submit"
        disabled={!url.trim() || isProcessing}
        className="bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-1.5 shrink-0"
      >
        <Sparkles className="w-4 h-4" />
        {isProcessing ? "Processing..." : "Summarize"}
      </button>
    </form>
  );
}
```

**Code explanation:**
- `e.preventDefault()` stops the browser from reloading the page on form submission.
- `shrink-0` prevents the icon and button from squishing on narrow mobile screens.

**Expected result:**
Users can type/paste a URL, clear it with `X`, and submit via click or `Enter`.

**Verification and testing:**
- Render `<VideoInput>` in `App.jsx` with `onSubmit={(u) => console.log(u)}` and test empty vs. non-empty submission.

**Checkpoint:**
`VideoInput` validates non-empty input and prevents duplicate clicks.

---

### Milestone 2.2 — Build `ProcessingStatus` & `ErrorBanner` Components

**Goal:**
Display clear 4-stage progress feedback during long embedding waits and a dismissible error banner for failures.

**Files involved:**
- `frontend/src/components/ProcessingStatus.jsx` (created)
- `frontend/src/components/ErrorBanner.jsx` (created)

**Concepts to understand before coding:**
- **Conditional Rendering:** Components return `null` when their data (`error` or `isProcessing`) is absent, keeping `App.jsx` clean.

**Implementation guide:**
1. In `ProcessingStatus.jsx`, define the 4 stages (`Validating URL`, `Retrieving Transcript`, `Generating Embeddings`, `Generating Summary`), highlighting the active stage with `Loader2 animate-spin` and completed stages with `CheckCircle2`. Include the amber rate-limit note.
2. In `ErrorBanner.jsx`, render a red alert card (`bg-red-950/60 border-red-800`) with `AlertCircle`, the error string, and an `X` dismiss button calling `onDismiss`.

**Illustrative code:**
```jsx
// frontend/src/components/ErrorBanner.jsx
import { AlertCircle, X } from "lucide-react";

export default function ErrorBanner({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div className="bg-red-950/60 border border-red-800 text-red-200 rounded-xl p-4 mb-6 flex items-start justify-between gap-3">
      <div className="flex items-start gap-2.5">
        <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
        <p className="text-sm">{message}</p>
      </div>
      <button type="button" onClick={onDismiss} className="text-red-300 hover:text-white">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
```

**Code explanation:**
- Returning `null` when `!message` lets `App.jsx` render `<ErrorBanner message={error} onDismiss={() => setError(null)} />` unconditionally.

**Expected result:**
Both status and error feedback components render cleanly when triggered.

**Verification and testing:**
- Temporarily pass a mock error string and mock stage index in `App.jsx` to verify styling and dismiss behavior.

**Checkpoint:**
`ProcessingStatus` and `ErrorBanner` render and dismiss properly.

---

### Milestone 2.3 — Build `VideoPlayer` Component with `seekTo` Control

**Goal:**
Embed the YouTube player (`<iframe>`) and expose a `seekTo(seconds)` method so clicking timestamps in chat jumps the video.

**Files involved:**
- `frontend/src/components/VideoPlayer.jsx` (created)

**Concepts to understand before coding:**
- **`useRef` + `useImperativeHandle`:** Lets a parent (`App.jsx`) call `playerRef.current.seekTo(75)` directly on the child component without re-rendering or reloading the iframe.
- **YouTube IFrame `postMessage`:** Appending `?enablejsapi=1` to the embed URL lets us send JSON commands (`seekTo`, `playVideo`) to the YouTube player.

**Implementation guide:**
1. Wrap the component in `forwardRef`.
2. Render an `aspect-video` container with `<iframe src="https://www.youtube.com/embed/${videoId}?enablejsapi=1" />`.
3. Expose `seekTo(seconds)` via `useImperativeHandle`.

**Illustrative code:**
```jsx
// frontend/src/components/VideoPlayer.jsx
import { forwardRef, useImperativeHandle, useRef } from "react";

const VideoPlayer = forwardRef(function VideoPlayer({ videoId }, ref) {
  const iframeRef = useRef(null);

  useImperativeHandle(ref, () => ({
    seekTo(seconds) {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      win.postMessage(JSON.stringify({ event: "command", func: "seekTo", args: [seconds, true] }), "*");
      win.postMessage(JSON.stringify({ event: "command", func: "playVideo", args: [] }), "*");
    },
  }));

  if (!videoId) return null;

  return (
    <div className="aspect-video w-full rounded-xl overflow-hidden border border-zinc-800 bg-black">
      <iframe
        ref={iframeRef}
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1`}
        title="YouTube Video Player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
});

export default VideoPlayer;
```

**Code explanation:**
- Sending `seekTo` followed by `playVideo` ensures the video jumps to `seconds` and starts playing immediately.

**Expected result:**
The YouTube video renders in 16:9 aspect ratio and responds to `playerRef.current.seekTo(seconds)`.

**Verification and testing:**
- Render `<VideoPlayer videoId="dQw4w9WgXcQ" ref={playerRef} />` and add a temporary button calling `playerRef.current.seekTo(45)` to confirm it jumps to `0:45`.

**Checkpoint:**
Programmatic timestamp seeking works on the embedded player.

---

### Milestone 2.4 — Build `SummaryPanel` Component with Copy & Skeleton States

**Goal:**
Display the structured video summary, a `"Cached"` badge when served from storage, a `"Copy"` button, and a loading skeleton.

**Files involved:**
- `frontend/src/components/SummaryPanel.jsx` (created)

**Concepts to understand before coding:**
- **Clipboard API:** `navigator.clipboard.writeText(summary)` copies text asynchronously; a `copied` boolean state provides 2-second visual feedback.

**Implementation guide:**
1. Create `SummaryPanel.jsx` accepting `summary`, `cached`, and `isLoading`.
2. When `isLoading` is true, render pulsing `animate-pulse` skeleton bars.
3. Otherwise render the header (`"Video Summary"`, optional emerald `"Cached"` pill, and `"Copy"` button) and the formatted summary body (`whitespace-pre-wrap text-sm leading-relaxed text-zinc-300`).

**Illustrative code:**
```jsx
// frontend/src/components/SummaryPanel.jsx
import { useState } from "react";
import { Check, Copy, Database } from "lucide-react";

export default function SummaryPanel({ summary, cached, isLoading }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!summary) return;
    await navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-3 animate-pulse">
        <div className="h-5 bg-zinc-800 rounded w-1/3" />
        <div className="h-4 bg-zinc-800 rounded w-full" />
        <div className="h-4 bg-zinc-800 rounded w-5/6" />
      </div>
    );
  }

  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-zinc-50">Video Summary</h2>
          {cached && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-800 text-emerald-400 inline-flex items-center gap-1">
              <Database className="w-3 h-3" /> Cached
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-3 py-1.5 rounded-lg border border-zinc-700 inline-flex items-center gap-1.5"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className="text-sm leading-relaxed text-zinc-300 whitespace-pre-wrap">{summary}</div>
    </section>
  );
}
```

**Code explanation:**
- `whitespace-pre-wrap` preserves Markdown line breaks and headings cleanly without requiring heavy external dependencies.

**Expected result:**
Summary renders clearly with working Copy feedback and skeleton state.

**Verification and testing:**
- Test both `isLoading={true}` and `cached={true}` with a mock summary, and click `"Copy"` to verify clipboard contents.

**Checkpoint:**
`SummaryPanel` is tested and ready.

---

### Milestone 2.5 — Build `ChatPanel` Component & Timestamp Pill Interaction

**Goal:**
Build the interactive Q&A chat panel with starter question chips, message bubbles, clickable timestamp pills, and a bottom question form.

**Files involved:**
- `frontend/src/components/ChatPanel.jsx` (created)
- `frontend/src/utils/formatters.js` (created)

**Concepts to understand before coding:**
- **Auto-Scrolling Chat:** A `useRef` at the bottom of the message list (`bottomRef.current?.scrollIntoView({ behavior: "smooth" })`) keeps new answers visible.

**Implementation guide:**
1. Create `ChatPanel.jsx` accepting `messages`, `isLoading`, `onSendMessage`, and `onTimestampClick`.
2. When `messages.length === 0`, show 3 clickable starter prompt chips that call `onSendMessage(chipText)`.
3. Render user messages right-aligned (`bg-indigo-600`) and assistant messages left-aligned (`bg-zinc-800`), with clickable timestamp pills (`onClick={() => onTimestampClick(src.start_seconds)}`).

**Illustrative code:**
```jsx
// frontend/src/components/ChatPanel.jsx
import { useState } from "react";
import { Clock, Send } from "lucide-react";

const STARTER_PROMPTS = [
  "What are the main takeaways?",
  "Explain the key concepts simply.",
  "What conclusions does the speaker reach?",
];

export default function ChatPanel({ messages = [], isLoading, onSendMessage, onTimestampClick }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput("");
  };

  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-xl flex flex-col h-[520px] lg:h-[calc(100vh-11rem)]">
      <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-50">Ask About This Video</h2>
        <span className="text-xs text-zinc-400">Grounded in transcript</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="space-y-2">
            <p className="text-xs text-zinc-400 mb-3">Try asking a question:</p>
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => onSendMessage(prompt)}
                className="block w-full text-left text-sm bg-zinc-800/70 hover:bg-zinc-800 border border-zinc-700/60 text-zinc-200 px-3 py-2 rounded-lg"
              >
                {prompt}
              </button>
            ))}
          </div>
        ) : (
          messages.map((msg, i) => (
            <div key={i} className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
              <div
                className={`max-w-[85%] text-sm leading-relaxed px-4 py-2.5 rounded-2xl ${
                  msg.role === "user" ? "bg-indigo-600 text-white rounded-br-sm" : "bg-zinc-800 text-zinc-100 rounded-bl-sm"
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>
                {msg.sources?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5 pt-2 border-t border-zinc-700/60">
                    {msg.sources.map((src, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => onTimestampClick(src.start_seconds)}
                        className="bg-indigo-950 hover:bg-indigo-900 text-indigo-300 border border-indigo-800/60 font-mono text-xs px-2.5 py-1 rounded-full inline-flex items-center gap-1"
                      >
                        <Clock className="w-3 h-3" />
                        {src.timestamp}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-3 border-t border-zinc-800 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about the video..."
          className="flex-1 bg-zinc-800 border border-zinc-700 focus:border-indigo-500 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white px-3.5 py-2 rounded-lg"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </section>
  );
}
```

**Code explanation:**
- Clicking a timestamp pill calls `onTimestampClick(src.start_seconds)`, which `App.jsx` routes to `playerRef.current.seekTo(...)`.

**Expected result:**
Starter chips, message bubbles, and timestamp pills render and trigger callbacks cleanly.

**Verification and testing:**
- Test sending a mock question and clicking a mock `01:15` pill.

**Checkpoint:**
`ChatPanel` is complete and interactive.

---

### Milestone 2.6 — Assemble `App.jsx` Mock Workspace & Responsive Tabs

**Goal:**
Combine all components in `App.jsx` with simulated processing and mobile/tablet `Summary | Q&A Chat` tab switching.

**Files involved:**
- `frontend/src/App.jsx` (modified)

**Concepts to understand before coding:**
- **Responsive Split vs. Tabs:** Desktop uses `grid-cols-12` (`lg:col-span-7` + `lg:col-span-5`); mobile/tablet (`lg:hidden`) shows a tab bar so the player stays visible near chat.

**Implementation guide:**
1. Add `activeVideo`, `messages`, `isProcessing`, `error`, and `mobileTab` (`"summary"` | `"chat"`) state to `App.jsx`.
2. Create mock `handleProcessUrl` and `handleSendMessage` functions using `setTimeout` to simulate backend delays.
3. Wire `onTimestampClick={(sec) => playerRef.current?.seekTo(sec)}`.

**Expected result:**
The full UI workflow (Empty → Processing → Active Video + Summary + Chat + Timestamp Seek) works end-to-end with mock data.

**Verification and testing:**
- Submit any URL, wait for the mock summary, ask a mock question, click a timestamp pill, and verify mobile tab switching at `375px`.

**Checkpoint:**
Frontend UI is complete and ready for backend development.

## Phase completion checklist
- [x] `VideoInput`, `ProcessingStatus`, `ErrorBanner`, `VideoPlayer`, `SummaryPanel`, `ChatPanel` built
- [x] Mock flow and responsive layout verified
- [ ] Unresolved issues: None

## Common mistakes and troubleshooting
- **Player does not seek on timestamp click:** Ensure `?enablejsapi=1` is present in the iframe `src`.

## What NOT to do yet
- Do not connect to real APIs yet (Phase 11).

---

# PHASE 3 : Python Backend Setup and FastAPI Foundation

## 1. What to install
Open a **separate Backend Terminal** inside `youtube-summarizer/backend/`:

**Windows PowerShell:**
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install --upgrade pip
pip install -r requirements.txt
```

**Windows CMD:**
```cmd
cd backend
python -m venv .venv
.venv\Scripts\activate.bat
pip install --upgrade pip
pip install -r requirements.txt
```

**Linux / macOS:**
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```

- `requirements.txt` installs `fastapi`, `uvicorn[standard]`, `pydantic`, `pydantic-settings`, `python-dotenv`, `langchain`, `langchain-community`, `langchain-text-splitters`, `langchain-google-genai`, `langchain-groq`, `langchain-chroma`, `chromadb`, `youtube-transcript-api`, and `httpx`.

## 2. Phase objective
Set up an isolated Python virtual environment, create your local `.env` from `.env.example`, centralize configuration in `app/config.py`, and launch a working FastAPI server with CORS and `/api/health`.

## 3. Milestones

### Milestone 3.1 — Create Virtual Environment & Install `requirements.txt`

**Goal:**
Isolate Python dependencies inside `backend/.venv` and verify FastAPI/Uvicorn are importable.

**Files involved:**
- `backend/requirements.txt` (already generated)
- `backend/.venv/` (created locally, gitignored)

**Concepts to understand before coding:**
- **Virtual Environment (`venv`):** Keeps project packages separate from your global Python installation so versions never conflict across projects.

**Implementation guide:**
1. Create `.venv` inside `backend/`.
2. Activate it for your OS shell (confirm `(.venv)` appears in your prompt).
3. Run `pip install -r requirements.txt`.

**Expected result:**
All backend libraries install cleanly inside `backend/.venv`.

**Verification and testing:**
- Run `python -c "import fastapi, langchain, chromadb; print('OK')"` and confirm `OK` prints.

**Checkpoint:**
Virtual environment is active and packages are installed.

---

### Milestone 3.2 — Create `backend/.env` & Centralized `app/config.py`

**Goal:**
Load API keys and tunable RAG/rate-limit parameters from `.env` without hardcoding secrets.

**Files involved:**
- `backend/.env` (created locally from `backend/.env.example`, gitignored)
- `backend/app/__init__.py` (created)
- `backend/app/config.py` (created)

**Concepts to understand before coding:**
- **Centralized Settings:** Reading `os.getenv(...)` in one `config.py` file prevents scattered environment lookups and makes tuning batch sizes or delays trivial.

**Implementation guide:**
1. Copy `backend/.env.example` to `backend/.env` and add your real `GROQ_API_KEY` and `GOOGLE_API_KEY`.
2. Create `backend/app/config.py` calling `load_dotenv()` and defining a `Settings` class with typed defaults.

**Illustrative code:**
```python
# backend/app/config.py
import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")
    GOOGLE_API_KEY: str = os.getenv("GOOGLE_API_KEY", "")
    GROQ_MODEL_NAME: str = os.getenv("GROQ_MODEL_NAME", "openai/gpt-oss-120b")
    GROQ_TEMPERATURE: float = float(os.getenv("GROQ_TEMPERATURE", "0.2"))
    EMBEDDING_MODEL_NAME: str = os.getenv("EMBEDDING_MODEL_NAME", "gemini-embedding-2-preview")
    EMBEDDING_BATCH_SIZE: int = int(os.getenv("EMBEDDING_BATCH_SIZE", "25"))
    EMBEDDING_BATCH_DELAY_SECONDS: int = int(os.getenv("EMBEDDING_BATCH_DELAY_SECONDS", "35"))
    EMBEDDING_MAX_RETRIES: int = int(os.getenv("EMBEDDING_MAX_RETRIES", "4"))
    EMBEDDING_RETRY_BASE_SECONDS: int = int(os.getenv("EMBEDDING_RETRY_BASE_SECONDS", "15"))
    TRANSCRIPT_CHUNK_SECONDS: int = int(os.getenv("TRANSCRIPT_CHUNK_SECONDS", "60"))
    CHUNK_SIZE: int = int(os.getenv("CHUNK_SIZE", "1000"))
    CHUNK_OVERLAP: int = int(os.getenv("CHUNK_OVERLAP", "150"))
    RETRIEVAL_TOP_K: int = int(os.getenv("RETRIEVAL_TOP_K", "5"))
    CHROMA_PERSIST_DIR: str = os.getenv("CHROMA_PERSIST_DIR", "./data/chroma")
    VIDEO_CACHE_DIR: str = os.getenv("VIDEO_CACHE_DIR", "./data/cache")
    CORS_ORIGINS: list[str] = [
        o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",") if o.strip()
    ]

settings = Settings()
```

**Code explanation:**
- `CORS_ORIGINS` splits a comma-separated string so we can easily allow both `http://localhost:5173` and our future Vercel URL.

**Expected result:**
Importing `settings` from `app.config` exposes all configuration values.

**Verification and testing:**
- Run `python -c "from app.config import settings; print(settings.GROQ_MODEL_NAME, settings.CORS_ORIGINS)"`.

**Checkpoint:**
Configuration is centralized and `.env` is gitignored.

---

### Milestone 3.3 — Define Initial Pydantic Schemas (`app/models/schemas.py`)

**Goal:**
Create typed request/response contracts for Swagger documentation and automatic validation.

**Files involved:**
- `backend/app/models/__init__.py` (created)
- `backend/app/models/schemas.py` (created)

**Concepts to understand before coding:**
- **Pydantic Models:** FastAPI uses Pydantic classes to validate incoming JSON automatically and generate Swagger UI schemas.

**Implementation guide:**
1. Define `HealthResponse`, `ProcessVideoRequest`, `ProcessVideoResponse`, `ChatRequest`, `SourceTimestamp`, `ChatResponse`, and `VideoListResponse`.

**Illustrative code:**
```python
# backend/app/models/schemas.py
from pydantic import BaseModel, Field

class HealthResponse(BaseModel):
    status: str
    llm_model: str
    embedding_model: str

class ProcessVideoRequest(BaseModel):
    url: str = Field(..., min_length=1, description="YouTube video URL")

class ProcessVideoResponse(BaseModel):
    video_id: str
    source_url: str
    summary: str
    chunk_count: int
    cached: bool
    created_at: str
```

**Expected result:**
Schemas are importable and ready for `routes.py`.

**Verification and testing:**
- Run `python -c "from app.models.schemas import HealthResponse; print(HealthResponse(status='ok', llm_model='x', embedding_model='y'))"`.

**Checkpoint:**
Initial Pydantic models validate cleanly.

---

### Milestone 3.4 — Initialize FastAPI App, CORS & `/api/health`

**Goal:**
Boot FastAPI with Uvicorn, enable CORS, and verify Swagger UI (`/docs`).

**Files involved:**
- `backend/app/api/__init__.py` (created)
- `backend/app/api/routes.py` (created)
- `backend/app/main.py` (created)

**Implementation guide:**
1. Create `router = APIRouter()` in `routes.py` with `@router.get("/health", response_model=HealthResponse)`.
2. Create `app = FastAPI(...)` in `main.py`, attach `CORSMiddleware`, and include `router` under `/api`.

**Illustrative code:**
```python
# backend/app/api/routes.py
from fastapi import APIRouter
from app.config import settings
from app.models.schemas import HealthResponse

router = APIRouter()

@router.get("/health", response_model=HealthResponse)
def health_check():
    return HealthResponse(
        status="ok",
        llm_model=settings.GROQ_MODEL_NAME,
        embedding_model=settings.EMBEDDING_MODEL_NAME,
    )
```

**Expected result:**
`uvicorn app.main:app --reload --port 8000` serves `/api/health` and `/docs`.

**Verification and testing:**
- Visit `http://localhost:8000/api/health` and `http://localhost:8000/docs`.

**Checkpoint:**
Backend foundation is running and documented via Swagger.

## Phase completion checklist
- [x] `.venv` active with `requirements.txt` installed
- [x] `config.py`, `schemas.py`, `routes.py`, `main.py` created
- [x] `/api/health` returns `200 OK`

## Common mistakes and troubleshooting
- **PowerShell script execution error on `Activate.ps1`:** Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once in PowerShell.

## What NOT to do yet
- Do not add YouTube, LangChain, or ChromaDB logic yet.

---

# PHASE 4 : YouTube URL Validation and Video ID Extraction

## 1. What to install
Nothing new to install (`urllib.parse` and `re` are built into Python).

## 2. Phase objective
Build a reliable URL parser that extracts the 11-character YouTube `video_id` from all 4 supported URL formats (`watch?v=`, `youtu.be/`, `embed/`, `shorts/`) and rejects malformed URLs with clear errors.

## 3. Milestones

### Milestone 4.1 — Build YouTube URL Parser & Video ID Extractor

**Goal:**
Extract and validate the 11-character `video_id` across all supported YouTube URL variations.

**Files involved:**
- `backend/app/utils/__init__.py` (created)
- `backend/app/utils/youtube.py` (created)

**Concepts to understand before coding:**
- **Why `urlparse` + `parse_qs`:** Naive `.split("v=")` breaks on `youtu.be/ID`, `/shorts/ID`, `/embed/ID`, or extra query params like `&t=120s`. `urlparse` cleanly separates `netloc` (host), `path`, and `query`.
- **Regex Validation:** Valid YouTube IDs are always 11 characters matching `^[A-Za-z0-9_-]{11}$`.

**Implementation guide:**
1. Parse the URL with `urlparse(url.strip())` and normalize `host` by removing `www.` and `m.`.
2. If `host == "youtu.be"`, take the first path segment.
3. If `host` is `youtube.com` or `youtube-nocookie.com`, check `/watch` (`v` query param) or `/embed/` / `/shorts/` (second path segment).
4. Validate against `VIDEO_ID_RE`; raise `InvalidYouTubeURLError` if missing or invalid.

**Illustrative code:**
```python
# backend/app/utils/youtube.py
import re
from urllib.parse import parse_qs, urlparse

VIDEO_ID_RE = re.compile(r"^[A-Za-z0-9_-]{11}$")

class InvalidYouTubeURLError(ValueError):
    pass

def extract_video_id(url: str) -> str:
    parsed = urlparse(url.strip())
    host = parsed.netloc.lower().replace("www.", "").replace("m.", "")
    video_id = None

    if host == "youtu.be":
        video_id = parsed.path.lstrip("/").split("/")[0]
    elif host in {"youtube.com", "youtube-nocookie.com"}:
        if parsed.path == "/watch":
            video_id = parse_qs(parsed.query).get("v", [None])[0]
        elif parsed.path.startswith(("/embed/", "/shorts/")):
            parts = [p for p in parsed.path.split("/") if p]
            video_id = parts[1] if len(parts) >= 2 else None

    if not video_id or not VIDEO_ID_RE.match(video_id):
        raise InvalidYouTubeURLError("Please enter a valid YouTube video URL.")
    return video_id
```

**Code explanation:**
- `parse_qs(parsed.query).get("v", [None])[0]` safely returns `None` instead of crashing if `v` is absent.

**Expected result:**
All 4 URL formats resolve to the exact 11-character ID; invalid URLs raise `InvalidYouTubeURLError`.

**Verification and testing:**
- Test all 4 formats + `https://google.com` in a quick `python -c` command.

**Checkpoint:**
`extract_video_id` handles valid and invalid URLs accurately.

---

### Milestone 4.2 — Add Timestamp Formatter & Validation Endpoint Test

**Goal:**
Add `format_timestamp(seconds)` to `youtube.py` and verify URL validation via a FastAPI endpoint.

**Files involved:**
- `backend/app/utils/youtube.py` (modified)
- `backend/app/api/routes.py` (modified temporarily or with `/videos/validate`)

**Implementation guide:**
1. Add `format_timestamp(seconds)` using `divmod` to produce `MM:SS` or `HH:MM:SS`.
2. Add a lightweight `POST /api/videos/validate` test route returning `{ "video_id": ... }` or `400 Bad Request` on `InvalidYouTubeURLError`.

**Illustrative code:**
```python
def format_timestamp(seconds: int | float) -> str:
    total = max(0, int(seconds))
    hrs, rem = divmod(total, 3600)
    mins, secs = divmod(rem, 60)
    return f"{hrs:02d}:{mins:02d}:{secs:02d}" if hrs else f"{mins:02d}:{secs:02d}"
```

**Expected result:**
`format_timestamp(75)` returns `"01:15"` and `/api/videos/validate` returns `400` on invalid URLs.

**Verification and testing:**
- Test valid and invalid URLs in Swagger UI (`http://localhost:8000/docs`).

**Checkpoint:**
URL validation and timestamp formatting are verified.

## Phase completion checklist
- [x] `extract_video_id` supports `watch?v=`, `youtu.be/`, `embed/`, `shorts/`
- [x] `format_timestamp` implemented
- [x] Error handling verified in Swagger

## Common mistakes and troubleshooting
- **Missing `https://`:** If a user pastes `youtube.com/watch?v=...` without `https://`, `urlparse` puts it in `path` instead of `netloc`. You can prepend `https://` if `not url.startswith(("http://", "https://"))`.

## What NOT to do yet
- Do not fetch transcripts or call LLMs yet.

---

# PHASE 5 : Transcript Retrieval

## 1. What to install
Nothing new to install (`langchain-community` and `youtube-transcript-api` are in `requirements.txt`).

## 2. Phase objective
Retrieve YouTube transcripts with timestamp metadata using LangChain's `YoutubeLoader` (`TranscriptFormat.CHUNKS`) without downloading video or audio files, and handle missing/disabled transcripts cleanly.

## 3. Milestones

### Milestone 5.1 — Fetch Timestamped Transcripts via `YoutubeLoader`

**Goal:**
Load time-windowed transcript `Document` objects containing `page_content` and `start_seconds`.

**Files involved:**
- `backend/app/services/__init__.py` (created)
- `backend/app/services/transcript_service.py` (created)

**Concepts to understand before coding:**
- **`TranscriptFormat.CHUNKS`:** Instead of returning one giant wall of text, `YoutubeLoader` groups captions into fixed time windows (e.g., 60s) and preserves each window's `start_seconds` in `metadata`.

**Implementation guide:**
1. Build the canonical URL `https://www.youtube.com/watch?v={video_id}`.
2. Initialize `YoutubeLoader.from_youtube_url(...)` with `add_video_info=False`, `language=["en", "en-US", "en-GB"]`, `transcript_format=TranscriptFormat.CHUNKS`, and `chunk_size_seconds=settings.TRANSCRIPT_CHUNK_SECONDS`.
3. Call `loader.load()` and return the list of `Document`s.

**Illustrative code:**
```python
# backend/app/services/transcript_service.py
from langchain_community.document_loaders import YoutubeLoader
from langchain_community.document_loaders.youtube import TranscriptFormat
from app.config import settings

def fetch_transcript(video_id: str) -> list:
    canonical_url = f"https://www.youtube.com/watch?v={video_id}"
    loader = YoutubeLoader.from_youtube_url(
        canonical_url,
        add_video_info=False,
        language=["en", "en-US", "en-GB"],
        transcript_format=TranscriptFormat.CHUNKS,
        chunk_size_seconds=settings.TRANSCRIPT_CHUNK_SECONDS,
    )
    return loader.load()
```

**Code explanation:**
- `add_video_info=False` avoids `pytube` scraping errors when YouTube changes page markup.

**Expected result:**
Returns a non-empty list of LangChain `Document` objects with `start_seconds` metadata.

**Verification and testing:**
- Run `python -c "from app.services.transcript_service import fetch_transcript; docs = fetch_transcript('dQw4w9WgXcQ'); print(len(docs), docs[0].metadata)"`.

**Checkpoint:**
Transcript retrieval returns timestamped chunks for captioned videos.

---

### Milestone 5.2 — Handle Unavailable, Disabled & Network Transcript Errors

**Goal:**
Catch `youtube-transcript-api` exceptions and empty transcripts, converting them into clear domain exceptions.

**Files involved:**
- `backend/app/services/transcript_service.py` (modified)

**Implementation guide:**
1. Define `TranscriptUnavailableError` and `TranscriptRetrievalError`.
2. Wrap `loader.load()` in `try/except` catching `(TranscriptsDisabled, NoTranscriptFound, VideoUnavailable)` vs. generic network exceptions.
3. Raise `TranscriptUnavailableError` if `not docs`.

**Illustrative code:**
```python
from youtube_transcript_api import NoTranscriptFound, TranscriptsDisabled, VideoUnavailable

class TranscriptUnavailableError(Exception):
    pass

class TranscriptRetrievalError(Exception):
    pass
```

**Expected result:**
Videos without captions raise `TranscriptUnavailableError` (mapped later to `404`/`422`), never an unhandled `500` traceback.

**Verification and testing:**
- Test `fetch_transcript` with a video ID that has disabled captions or does not exist.

**Checkpoint:**
Transcript retrieval and error handling are verified.

## Phase completion checklist
- [x] `transcript_service.py` retrieves timestamped `Document`s
- [x] Unavailable/disabled transcripts raise clean domain errors

## Common mistakes and troubleshooting
- **Video has only non-English captions:** Extend `language` list or document English-caption preference in `prd.md`.

## What NOT to do yet
- Do not split chunks further or generate embeddings yet.

---

# PHASE 6 : Transcript Processing and Chunking

## 1. What to install
Nothing new to install (`langchain-text-splitters` is in `requirements.txt`).

## 2. Phase objective
Normalize transcript text, split any oversized time-windowed segments using `RecursiveCharacterTextSplitter`, and attach deterministic `chunk_id` and timestamp metadata so embeddings are bounded and idempotent.

## 3. Milestones

### Milestone 6.1 — Split Oversized Segments with `RecursiveCharacterTextSplitter`

**Goal:**
Ensure no transcript chunk exceeds `settings.CHUNK_SIZE` while preserving natural sentence boundaries and `CHUNK_OVERLAP`.

**Files involved:**
- `backend/app/rag/__init__.py` (created)
- `backend/app/rag/chunker.py` (created)

**Concepts to understand before coding:**
- **Why split after time-chunking?** A fast speaker in a 60-second window can produce 1,500+ characters. `RecursiveCharacterTextSplitter` breaks oversized segments on paragraphs/sentences/spaces while keeping `chunk_overlap` (150 chars) so context isn't cut in half.

**Implementation guide:**
1. Clean extra whitespace/newlines in each `doc.page_content`.
2. Pass the list of `Document`s to `RecursiveCharacterTextSplitter(chunk_size=settings.CHUNK_SIZE, chunk_overlap=settings.CHUNK_OVERLAP).split_documents(docs)`.

**Illustrative code:**
```python
# backend/app/rag/chunker.py
from langchain_text_splitters import RecursiveCharacterTextSplitter
from app.config import settings

def split_documents_bounded(docs: list) -> list:
    for doc in docs:
        doc.page_content = " ".join(doc.page_content.split())
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=settings.CHUNK_SIZE,
        chunk_overlap=settings.CHUNK_OVERLAP,
    )
    return splitter.split_documents(docs)
```

**Expected result:**
Every returned `Document` has `len(doc.page_content) <= settings.CHUNK_SIZE`.

**Verification and testing:**
- Run on a sample transcript and assert `max(len(d.page_content) for d in chunks) <= 1000`.

**Checkpoint:**
Text normalization and bounded splitting work cleanly.

---

### Milestone 6.2 — Attach Deterministic `chunk_id` & Timestamp Metadata

**Goal:**
Enrich every chunk with `video_id`, `chunk_index`, `chunk_id`, `start_seconds`, `timestamp`, and `source_url`.

**Files involved:**
- `backend/app/rag/chunker.py` (modified)

**Concepts to understand before coding:**
- **Deterministic IDs (`{video_id}_{idx}`):** If an embedding batch fails and retries, deterministic IDs let ChromaDB `upsert` overwrite cleanly instead of creating duplicate vectors.

**Implementation guide:**
1. Wrap `split_documents_bounded` inside `chunk_transcript_documents(docs, video_id)`.
2. Loop with `enumerate(split_docs)` and populate `doc.metadata` using `format_timestamp(start_sec)`.

**Illustrative code:**
```python
from app.utils.youtube import format_timestamp

def chunk_transcript_documents(docs: list, video_id: str) -> list:
    split_docs = split_documents_bounded(docs)
    for idx, doc in enumerate(split_docs):
        start_sec = int(doc.metadata.get("start_seconds", 0))
        doc.metadata.update({
            "video_id": video_id,
            "chunk_index": idx,
            "chunk_id": f"{video_id}_{idx}",
            "start_seconds": start_sec,
            "timestamp": format_timestamp(start_sec),
            "source_url": f"https://www.youtube.com/watch?v={video_id}&t={start_sec}s",
        })
    return split_docs
```

**Expected result:**
Every chunk carries complete, deterministic metadata for ChromaDB and timestamped Q&A.

**Verification and testing:**
- Inspect `chunks[0].metadata` and `chunks[-1].metadata` in Python to verify `chunk_id`, `timestamp`, and `source_url`.

**Checkpoint:**
Chunking pipeline is complete and deterministic.

## Phase completion checklist
- [x] `chunk_transcript_documents` normalizes, splits, and enriches metadata

## Common mistakes and troubleshooting
- **Missing `start_seconds`:** Default to `0` with `.get("start_seconds", 0)` so `int(...)` never raises `KeyError`.

## What NOT to do yet
- Do not call Gemini Embedding 2 yet (Phase 7).

---

# PHASE 7 : Gemini Embedding 2 and Rate-Limit-Aware Batching

## 1. What to install
Nothing new to install (`langchain-google-genai` is already in `requirements.txt`).

## 2. Phase objective
Build a production-grade, rate-limit-aware embedding pipeline using Google's **Gemini Embedding 2** (`gemini-embedding-2-preview`). Because the assumed free-tier limit is ~100 RPM (verify in Google AI Studio during testing), you will implement batching, exponential backoff with jitter on HTTP 429/transient errors, fast-fail on invalid requests, and an intelligent 30–60s inter-batch delay with incremental persistence.

## 3. Milestones

### Milestone 7.1 — Initialize Gemini Embedding 2 & Test a Single Batch

**Goal:**
Configure `GoogleGenerativeAIEmbeddings` with `GOOGLE_API_KEY` and verify a small 2-string embedding call works.

**Files involved:**
- `backend/app/rag/embeddings.py` (created)

**Concepts to understand before coding:**
- **Batch Embedding (`embed_documents` vs `embed_query`):** `embed_documents(texts)` sends multiple texts in a single API call, drastically reducing RPM consumption compared to calling `embed_query` in a loop.

**Implementation guide:**
1. Import `GoogleGenerativeAIEmbeddings` from `langchain_google_genai` and `settings` from `app.config`.
2. Write `get_embedding_model()` returning the configured `GoogleGenerativeAIEmbeddings` instance.
3. Verify `GOOGLE_API_KEY` is non-empty before making API calls.

**Illustrative code:**
```python
# backend/app/rag/embeddings.py
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from app.config import settings

def get_embedding_model() -> GoogleGenerativeAIEmbeddings:
    if not settings.GOOGLE_API_KEY:
        raise ValueError("GOOGLE_API_KEY is not configured in backend/.env")
    return GoogleGenerativeAIEmbeddings(
        model=settings.EMBEDDING_MODEL_NAME,
        google_api_key=settings.GOOGLE_API_KEY,
    )
```

**Expected result:**
Calling `get_embedding_model().embed_documents(["hello world", "youtube rag"])` returns 2 float vectors.

**Verification and testing:**
- Run `python -c "from app.rag.embeddings import get_embedding_model; v = get_embedding_model().embed_documents(['test 1', 'test 2']); print(len(v), len(v[0]))"`.

**Checkpoint:**
Gemini Embedding 2 authenticates and returns vectors.

---

### Milestone 7.2 — Implement Retry Logic with Exponential Backoff & Jitter

**Goal:**
Protect batch embedding calls against HTTP `429` rate-limit errors and transient network/5xx timeouts while failing fast on permanent errors (`400`/`401`/`403`).

**Files involved:**
- `backend/app/rag/embeddings.py` (modified)

**Concepts to understand before coding:**
- **Exponential Backoff + Jitter:** Waiting `base * 2^attempt + random(0, 2)` seconds (e.g., 15s → 30s → 60s) gives Google's rate-limit window time to reset, and random jitter prevents synchronized retry spikes.
- **Fast-Fail:** Retrying an invalid API key (`401`/`403`) or bad payload (`400`) wastes time and quota—only retry transient/rate-limit errors.

**Implementation guide:**
1. Define `EmbeddingRateLimitError` and `EmbeddingServiceError`.
2. Write `_is_retryable(exc)` checking for `"429"`, `"resource_exhausted"`, `"rate limit"`, `"timeout"`, `"500"`, `"502"`, `"503"`, `"504"`.
3. Implement `embed_texts_with_retry(model, texts)` looping up to `settings.EMBEDDING_MAX_RETRIES + 1`.

**Illustrative code:**
```python
import logging
import random
import time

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
```

**Code explanation:**
- Capping `wait` at `120` seconds prevents absurdly long sleeps if `MAX_RETRIES` is increased.
- Permanent errors bypass the retry loop immediately.

**Expected result:**
Transient 429s automatically recover; bad API keys fail immediately.

**Verification and testing:**
- Temporarily test `_is_retryable(Exception("429 RESOURCE_EXHAUSTED"))` → `True` and `_is_retryable(Exception("401 Invalid API key"))` → `False`.

**Checkpoint:**
Retry and fast-fail behavior are verified.

---

### Milestone 7.3 — Implement Rate-Limit-Aware Batch Loop & 30–60s Delay

**Goal:**
Slice large transcripts (hundreds/thousands of chunks) into configurable batches, sleep 30–60s between batch cycles, and persist each batch immediately via callback.

**Files involved:**
- `backend/app/rag/embeddings.py` (modified)

**Concepts to understand before coding:**
- **Intelligent Waiting:** Sleeping 35s after a 1-batch short video wastes user time, and sleeping after the *final* batch is pointless. Only sleep when `batch_idx < total_batches - 1`.
- **Incremental Persistence (`on_batch_complete`):** Saving each batch to ChromaDB as soon as it succeeds ensures partial progress isn't lost if a later batch fails.

**Implementation guide:**
1. Slice `chunks` by `settings.EMBEDDING_BATCH_SIZE` (default `25`).
2. For each batch, call `embed_texts_with_retry`, then invoke `on_batch_complete(batch_docs, vectors)`.
3. Log progress (`Batch X/Y embedded`) and sleep `settings.EMBEDDING_BATCH_DELAY_SECONDS` only if more batches remain.

**Illustrative code:**
```python
def embed_chunks_in_batches(chunks: list, on_batch_complete) -> None:
    if not chunks:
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
```

**Expected result:**
Short videos (<=25 chunks) embed in 1 call with 0s delay; long videos pace requests safely under free-tier limits.

**Verification and testing:**
- Test `embed_chunks_in_batches` with 3 mock `Document`s and a dummy callback `lambda docs, vecs: print(len(docs), len(vecs))`.

**Checkpoint:**
Rate-limit-aware batch embedding pipeline is complete.

## Phase completion checklist
- [x] `get_embedding_model`, `embed_texts_with_retry`, `embed_chunks_in_batches` implemented
- [x] 30–60s inter-batch delay and exponential backoff verified

## Common mistakes and troubleshooting
- **Testing with a 2-hour video first:** Always test with a 2–5 minute video first so you don't burn free-tier quota during debugging.

## What NOT to do yet
- Do not wire Groq summarization yet (Phase 9).

---

# PHASE 8 : ChromaDB and Persistent Vector Storage

## 1. What to install
Nothing new to install (`langchain-chroma` and `chromadb` are in `requirements.txt`).

## 2. Phase objective
Store chunk embeddings persistently in ChromaDB (`CHROMA_PERSIST_DIR`), enforce strict per-video filtering so videos never leak into each other's Q&A, and cache summaries in `VIDEO_CACHE_DIR` to skip re-embedding.

## 3. Milestones

### Milestone 8.1 — Initialize Persistent ChromaDB & Existence Check

**Goal:**
Connect to ChromaDB on local disk and check whether a `video_id` is already indexed.

**Files involved:**
- `backend/app/rag/vector_store.py` (created)

**Implementation guide:**
1. Create `get_vector_store()` returning `Chroma(collection_name="youtube_transcripts", embedding_function=get_embedding_model(), persist_directory=settings.CHROMA_PERSIST_DIR)`.
2. Implement `is_video_indexed(video_id)` querying `store._collection.get(where={"video_id": video_id}, limit=1)`.

**Illustrative code:**
```python
# backend/app/rag/vector_store.py
from langchain_chroma import Chroma
from app.config import settings
from app.rag.embeddings import get_embedding_model

def get_vector_store() -> Chroma:
    return Chroma(
        collection_name="youtube_transcripts",
        embedding_function=get_embedding_model(),
        persist_directory=settings.CHROMA_PERSIST_DIR,
    )

def is_video_indexed(video_id: str) -> bool:
    store = get_vector_store()
    res = store._collection.get(where={"video_id": video_id}, limit=1)
    return len(res.get("ids", [])) > 0
```

**Expected result:**
`is_video_indexed("nonexistent")` returns `False` and creates `backend/data/chroma/`.

**Verification and testing:**
- Run `python -c "from app.rag.vector_store import is_video_indexed; print(is_video_indexed('test1234567'))"`.

**Checkpoint:**
ChromaDB initializes persistently on disk.

---

### Milestone 8.2 — Implement Idempotent Batch Upsert & `video_id`-Filtered Search

**Goal:**
Save batches without creating duplicates and restrict similarity search strictly to `video_id`.

**Files involved:**
- `backend/app/rag/vector_store.py` (modified)

**Implementation guide:**
1. Write `upsert_batch(docs, vectors)` passing `ids=[d.metadata["chunk_id"] for d in docs]` to `_collection.upsert(...)`.
2. Write `search_video_chunks(video_id, query, k)` passing `filter={"video_id": video_id}` to `store.similarity_search(...)`.

**Illustrative code:**
```python
def upsert_batch(docs: list, vectors: list[list[float]]) -> None:
    store = get_vector_store()
    store._collection.upsert(
        ids=[d.metadata["chunk_id"] for d in docs],
        embeddings=vectors,
        documents=[d.page_content for d in docs],
        metadatas=[d.metadata for d in docs],
    )

def search_video_chunks(video_id: str, query: str, k: int | None = None) -> list:
    store = get_vector_store()
    return store.similarity_search(
        query,
        k=k or settings.RETRIEVAL_TOP_K,
        filter={"video_id": video_id},
    )
```

**Expected result:**
Re-upserting the same `chunk_id` overwrites cleanly, and `search_video_chunks` never returns chunks from other videos.

**Verification and testing:**
- Upsert 2 mock chunks for `vidA` and 2 for `vidB`, then verify `search_video_chunks("vidA", ...)` only returns `vidA` chunks.

**Checkpoint:**
Idempotent upsert and strict per-video retrieval work.

---

### Milestone 8.3 — Implement JSON Session Cache (`app/services/session_cache.py`)

**Goal:**
Persist generated summaries and session metadata to `VIDEO_CACHE_DIR` so already-processed videos load instantaneously.

**Files involved:**
- `backend/app/services/session_cache.py` (created)

**Implementation guide:**
1. Ensure `Path(settings.VIDEO_CACHE_DIR).mkdir(parents=True, exist_ok=True)`.
2. Implement `save_video_session(data: dict)`, `get_video_session(video_id: str) -> dict | None`, and `list_video_sessions() -> list[dict]`.

**Illustrative code:**
```python
# backend/app/services/session_cache.py
import json
from pathlib import Path
from app.config import settings

def _cache_dir() -> Path:
    path = Path(settings.VIDEO_CACHE_DIR)
    path.mkdir(parents=True, exist_ok=True)
    return path

def save_video_session(data: dict) -> None:
    file_path = _cache_dir() / f"{data['video_id']}.json"
    file_path.write_text(json.dumps(data, indent=2), encoding="utf-8")

def get_video_session(video_id: str) -> dict | None:
    file_path = _cache_dir() / f"{video_id}.json"
    if not file_path.exists():
        return None
    return json.loads(file_path.read_text(encoding="utf-8"))
```

**Expected result:**
Video summaries persist across server restarts.

**Verification and testing:**
- Save and read back a mock session JSON in Python.

**Checkpoint:**
Vector storage and session caching are complete.

## Phase completion checklist
- [x] `vector_store.py` & `session_cache.py` implemented and tested

## Common mistakes and troubleshooting
- **Cross-video leakage:** Never omit `filter={"video_id": video_id}` in `similarity_search`.

## What NOT to do yet
- Do not implement Groq prompts yet (Phase 9).

---

# PHASE 9 : RAG-Based Video Summarization

## 1. What to install
Nothing new to install (`langchain-groq` is already in `requirements.txt`).

## 2. Phase objective
Integrate Groq's `openai/gpt-oss-120b` model to generate structured summaries (handling both short and long transcripts via map-reduce), and wire the complete ingestion pipeline into `POST /api/videos/process`, `GET /api/videos`, and `GET /api/videos/{video_id}`.

## 3. Milestones

### Milestone 9.1 — Initialize Groq & Short-Video Summarization

**Goal:**
Configure `ChatGroq` (`openai/gpt-oss-120b`) and generate structured Markdown summaries for short transcripts (`<= 15` chunks).

**Files involved:**
- `backend/app/rag/summarizer.py` (created)

**Implementation guide:**
1. Write `get_llm()` returning `ChatGroq(model=settings.GROQ_MODEL_NAME, temperature=settings.GROQ_TEMPERATURE, api_key=settings.GROQ_API_KEY)`.
2. Define `SUMMARY_PROMPT` requesting **Video Overview, Main Concepts, Key Points, Important Explanations, Conclusions, Terminology**, and `[MM:SS]` timestamps.

**Illustrative code:**
```python
# backend/app/rag/summarizer.py
from langchain_groq import ChatGroq
from app.config import settings

SUMMARY_PROMPT = """Summarize the following YouTube transcript excerpts into clean Markdown with these exact sections:
## Video Overview
## Main Concepts
## Key Points
## Important Explanations
## Conclusions
## Terminology

Include relevant [MM:SS] timestamps where helpful. Base everything strictly on the transcript:
{context}"""

def get_llm() -> ChatGroq:
    if not settings.GROQ_API_KEY:
        raise ValueError("GROQ_API_KEY is not configured in backend/.env")
    return ChatGroq(
        model=settings.GROQ_MODEL_NAME,
        temperature=settings.GROQ_TEMPERATURE,
        api_key=settings.GROQ_API_KEY,
    )
```

**Expected result:**
`get_llm().invoke("Say hello")` returns a response from Groq `openai/gpt-oss-120b`.

**Verification and testing:**
- Test `get_llm().invoke("Reply with OK")` in Python.

**Checkpoint:**
Groq LLM is configured and responsive.

---

### Milestone 9.2 — Add Map-Reduce Summarization for Long Transcripts

**Goal:**
Summarize long videos (`> 15` chunks) without overflowing Groq's context window or losing middle-of-video content.

**Files involved:**
- `backend/app/rag/summarizer.py` (modified)

**Implementation guide:**
1. In `generate_summary(chunks)`: if `len(chunks) <= 15`, format all chunks chronologically and run `SUMMARY_PROMPT`.
2. If `len(chunks) > 15`, split into ~5 chronological groups, summarize each group (*Map*), then combine those partial summaries into `SUMMARY_PROMPT` (*Reduce*).

**Illustrative code:**
```python
def generate_summary(chunks: list) -> str:
    llm = get_llm()
    if len(chunks) <= 15:
        context = "\n\n".join(f"[{c.metadata['timestamp']}] {c.page_content}" for c in chunks)
        return llm.invoke(SUMMARY_PROMPT.format(context=context)).content

    group_size = max(1, len(chunks) // 5)
    partials = []
    for i in range(0, len(chunks), group_size):
        group_text = "\n".join(f"[{c.metadata['timestamp']}] {c.page_content}" for c in chunks[i : i + group_size])
        partials.append(
            llm.invoke(f"Extract key points, explanations, and [MM:SS] timestamps from this section:\n{group_text}").content
        )
    return llm.invoke(SUMMARY_PROMPT.format(context="\n\n---\n\n".join(partials))).content
```

**Expected result:**
Both short and long transcripts produce structured, timestamped summaries.

**Verification and testing:**
- Test `generate_summary` with 3 mock chunks first.

**Checkpoint:**
Summarization pipeline handles short and long videos.

---

### Milestone 9.3 — Wire `POST /api/videos/process`, `GET /api/videos` & `GET /api/videos/{video_id}`

**Goal:**
Connect URL validation, cache check, transcript fetch, chunking, batch embedding, ChromaDB upsert, and Groq summarization into the API.

**Files involved:**
- `backend/app/api/routes.py` (modified)

**Implementation guide:**
1. Extract `video_id = extract_video_id(req.url)`.
2. Check `cached = get_video_session(video_id)` and `is_video_indexed(video_id)`. If both exist, return immediately with `cached=True`.
3. Otherwise: `fetch_transcript` → `chunk_transcript_documents` → `embed_chunks_in_batches(chunks, upsert_batch)` → `generate_summary(chunks)` → `save_video_session(...)` → return `cached=False`.

**Expected result:**
Processing a new video returns `cached: false`; submitting the same URL again returns `cached: true` instantaneously.

**Verification and testing:**
- Test `POST /api/videos/process` twice on a 3-minute video in Swagger UI (`http://localhost:8000/docs`).

**Checkpoint:**
Full video ingestion and caching pipeline works end-to-end.

## Phase completion checklist
- [x] Groq `openai/gpt-oss-120b` integrated
- [x] `POST /api/videos/process`, `GET /api/videos`, `GET /api/videos/{video_id}` working

## Common mistakes and troubleshooting
- **Re-embedding on every request:** Ensure `get_video_session` AND `is_video_indexed` are checked *before* `fetch_transcript`.

## What NOT to do yet
- Do not build Q&A yet (Phase 10).

---

# PHASE 10 : Video Question-Answering

## 1. What to install
Nothing new to install.

## 2. Phase objective
Implement video-scoped RAG Q&A (`POST /api/chat`) so users can ask contextual follow-up questions grounded strictly in the active video's transcript, with source timestamps returned for click-to-seek navigation.

## 3. Milestones

### Milestone 10.1 — Implement Grounded Q&A Retrieval & Prompt (`app/rag/qa.py`)

**Goal:**
Retrieve top-`k` chunks for `video_id`, instruct Groq not to hallucinate, and return deduplicated timestamp sources.

**Files involved:**
- `backend/app/rag/qa.py` (created)

**Implementation guide:**
1. Verify `is_video_indexed(video_id)` (raise `VideoNotProcessedError` if `False`).
2. Call `search_video_chunks(video_id, question)`.
3. Build a system prompt enforcing strict transcript grounding and honest refusal when information is missing.
4. Append up to the last 6 `chat_history` turns and the current `question`, invoke `get_llm()`, and return `{ video_id, answer, sources }`.

**Illustrative code:**
```python
# backend/app/rag/qa.py
from app.rag.summarizer import get_llm
from app.rag.vector_store import is_video_indexed, search_video_chunks

class VideoNotProcessedError(Exception):
    pass

QA_SYSTEM = (
    "You are an AI assistant answering questions about a YouTube video. "
    "Answer ONLY using the provided transcript excerpts. "
    "If the transcript does not contain enough information, respond: "
    "'The video transcript does not provide enough information to answer that question.' "
    "Cite [MM:SS] timestamps when referencing specific moments."
)

def answer_question(video_id: str, question: str, chat_history: list) -> dict:
    if not is_video_indexed(video_id):
        raise VideoNotProcessedError("This video has not been processed yet.")

    docs = search_video_chunks(video_id, question)
    context = "\n\n".join(f"[{d.metadata['timestamp']}] {d.page_content}" for d in docs)

    messages = [("system", f"{QA_SYSTEM}\n\nTranscript Context:\n{context}")]
    for turn in chat_history[-6:]:
        messages.append((turn["role"], turn["content"]))
    messages.append(("human", question))

    answer = get_llm().invoke(messages).content
    seen = set()
    sources = []
    for d in docs:
        ts = d.metadata["timestamp"]
        if ts not in seen:
            seen.add(ts)
            sources.append({"timestamp": ts, "start_seconds": d.metadata["start_seconds"], "text": d.page_content[:180]})
    return {"video_id": video_id, "answer": answer, "sources": sources}
```

**Expected result:**
Questions return accurate answers with unique timestamp sources, and unrelated questions are politely refused.

**Verification and testing:**
- Test in Python against an already-indexed `video_id`.

**Checkpoint:**
RAG Q&A logic is grounded and isolated per video.

---

### Milestone 10.2 — Wire `POST /api/chat` Endpoint

**Goal:**
Expose Q&A through FastAPI with Pydantic validation (rejecting empty questions).

**Files involved:**
- `backend/app/models/schemas.py` (modified)
- `backend/app/api/routes.py` (modified)

**Implementation guide:**
1. Add `ChatTurn`, `ChatRequest` (`question: str = Field(..., min_length=1)`), `SourceTimestamp`, and `ChatResponse` to `schemas.py`.
2. Add `@router.post("/chat", response_model=ChatResponse)` in `routes.py`, mapping `VideoNotProcessedError` to HTTP `404`.

**Expected result:**
Swagger UI executes `POST /api/chat` and returns `{ video_id, answer, sources }`.

**Verification and testing:**
- Test in Swagger UI with a valid question, an empty question (`422`), and an unknown `video_id` (`404`).

**Checkpoint:**
All backend API endpoints are complete and working.

## Phase completion checklist
- [x] `app/rag/qa.py` and `POST /api/chat` implemented and tested

## Common mistakes and troubleshooting
- **Sending huge `chat_history`:** Keep `chat_history[-6:]` to avoid blowing Groq TPM limits.

## What NOT to do yet
- Do not deploy yet; integrate with React first (Phase 11).

---

# PHASE 11 : Frontend and Backend Integration

## 1. What to install
Nothing new to install (`axios` is already installed).

## 2. Phase objective
Replace all mock data in the React frontend with live FastAPI calls via a centralized Axios client (`src/services/api.js`) configured with `VITE_API_BASE_URL`.

## 3. Milestones

### Milestone 11.1 — Configure `frontend/.env` & Centralized Axios Client

**Goal:**
Create a single API module so no React component hardcodes backend URLs.

**Files involved:**
- `frontend/.env` (created locally from `frontend/.env.example`, gitignored)
- `frontend/src/services/api.js` (created)

**Implementation guide:**
1. Copy `frontend/.env.example` to `frontend/.env` (`VITE_API_BASE_URL=http://localhost:8000`).
2. Create `api.js` with `timeout: 180000` (3 minutes for multi-batch embedding) and export `checkHealth`, `processVideo`, `askQuestion`, `listVideos`, and `getVideo`.

**Illustrative code:**
```js
// frontend/src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000",
  timeout: 180000,
});

export const checkHealth = () => api.get("/api/health").then((r) => r.data);
export const processVideo = (url) => api.post("/api/videos/process", { url }).then((r) => r.data);
export const askQuestion = (video_id, question, chat_history) =>
  api.post("/api/chat", { video_id, question, chat_history }).then((r) => r.data);
export const listVideos = () => api.get("/api/videos").then((r) => r.data);
export const getVideo = (videoId) => api.get(`/api/videos/${videoId}`).then((r) => r.data);
```

**Expected result:**
All API calls route through `api.js` using `VITE_API_BASE_URL`.

**Verification and testing:**
- Call `checkHealth()` in `App.jsx` `useEffect` on mount and confirm the Navbar badge turns `"API Ready"`.

**Checkpoint:**
Frontend communicates with local FastAPI backend.

---

### Milestone 11.2 — Connect `VideoInput`, `ProcessingStatus` & `SummaryPanel`

**Goal:**
Wire live video summarization into `App.jsx`.

**Files involved:**
- `frontend/src/App.jsx` (modified)

**Implementation guide:**
1. Replace the mock `handleProcessUrl` with `async/await` calling `processVideo(url)`.
2. Update `activeVideo`, reset `messages` to `[]`, and prepend the new session to `sessions` if not already listed.

**Expected result:**
Submitting a YouTube URL fetches the real transcript, embeds it, and renders the real Groq summary.

**Verification and testing:**
- Submit a 3-minute YouTube URL in the browser and verify the summary and embedded player appear.

**Checkpoint:**
Live video summarization works in the UI.

---

### Milestone 11.3 — Connect `ChatPanel` & `Sidebar` Session Switching

**Goal:**
Enable live Q&A with timestamp seeking and switching between cached sessions.

**Files involved:**
- `frontend/src/App.jsx` (modified)

**Implementation guide:**
1. In `handleSendMessage(question)`, append the user message optimistically, call `askQuestion(activeVideo.video_id, question, historyPayload)`, and append the assistant response with `sources`.
2. In `handleSelectSession(videoId)`, call `getVideo(videoId)`, set `activeVideo`, and reset `messages` to `[]`.

**Expected result:**
Users can ask follow-up questions, click timestamps to seek the video, and switch between processed videos without re-embedding.

**Verification and testing:**
- Complete a full Summarize → Ask Question → Click Timestamp → Switch Video → Switch Back flow.

**Checkpoint:**
Full-stack application works locally end-to-end.

## Phase completion checklist
- [x] `services/api.js` created
- [x] `App.jsx` wired to all live endpoints

## Common mistakes and troubleshooting
- **CORS error in browser console:** Ensure `backend/.env` has `CORS_ORIGINS=http://localhost:5173`.

## What NOT to do yet
- Do not push to GitHub or deploy until Phase 12 testing passes.

---

# PHASE 12 : Testing, Error Handling and Optimization

## 1. What to install
Optional in the **Backend Terminal** (with `.venv` activated):

```bash
pip install pytest httpx
```

## 2. Phase objective
Harden error handling across both FastAPI and Axios, verify all edge cases (malformed URLs, missing transcripts, rate limits, backend cold-start/offline states), and write automated backend unit tests before deploying.

## 3. Milestones

### Milestone 12.1 — Normalize Backend Error Responses & Frontend Network Error Handling

**Goal:**
Ensure every failure mode from `prd.md` returns a clear, human-readable message in the UI.

**Files involved:**
- `backend/app/api/routes.py` (modified)
- `frontend/src/services/api.js` (modified)

**Implementation guide:**
1. In `routes.py`, map `InvalidYouTubeURLError` → `400`, `TranscriptUnavailableError` → `404`, `EmbeddingRateLimitError` → `429`, and `EmbeddingServiceError` / Groq errors → `502`.
2. In `api.js`, add an Axios response interceptor that extracts `error.response?.data?.detail` or, when `!error.response`, returns `"Unable to reach the server. If deployed on free hosting, it may be waking up—please retry in 30–60 seconds."`.

**Illustrative code:**
```js
// frontend/src/services/api.js (interceptor)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.detail ||
      (err.code === "ECONNABORTED"
        ? "Request timed out. Longer videos may take extra time on first processing."
        : "Unable to reach the server. If deployed on free hosting, it may be waking up—please retry shortly.");
    return Promise.reject(new Error(message));
  }
);
```

**Expected result:**
All backend and network errors display cleanly in `ErrorBanner`.

**Verification and testing:**
- Stop Uvicorn and submit a URL in the browser to confirm the offline/wake-up message appears cleanly.

**Checkpoint:**
Error handling is consistent across backend and frontend.

---

### Milestone 12.2 — Write Backend Unit Tests & Verify Production Build

**Goal:**
Verify URL parsing, chunk metadata, and API validation with `pytest`, and confirm Vite builds `dist/` cleanly.

**Files involved:**
- `backend/tests/test_youtube.py` (created)

**Implementation guide:**
1. Write `pytest` tests covering all 4 YouTube URL formats, invalid URLs, and `format_timestamp`.
2. Run `pytest` in `backend/` and `npm run build` in `frontend/`.

**Expected result:**
All tests pass and `frontend/dist/` builds with zero errors.

**Verification and testing:**
- Backend terminal: `pytest`
- Frontend terminal: `npm run build`

**Checkpoint:**
Codebase is tested and production-ready.

## Phase completion checklist
- [x] Error interceptor and HTTP status mappings verified
- [x] `pytest` and `npm run build` pass

## Common mistakes and troubleshooting
- **Forgetting to test `npm run build`:** Dev mode (`npm run dev`) is forgiving of unused/broken imports that `vite build` will catch.

## What NOT to do yet
- Do not push `.env` or `backend/.venv` to GitHub.

---

# PHASE 13 : Production Preparation and GitHub

## 1. What to install
Ensure `git` is installed locally.

## 2. Phase objective
Audit `.gitignore` and `.env.example` files, confirm no secrets or virtual environments are tracked, and push the repository to GitHub for Render and Vercel deployment.

## 3. Milestones

### Milestone 13.1 — Audit `.gitignore` & `.env.example` Files

**Goal:**
Guarantee secrets (`.env`), virtual environments (`.venv/`), `node_modules/`, and local `backend/data/` stay out of Git.

**Files involved:**
- `.gitignore` (verified)
- `frontend/.env` (verified)
- `backend/.env` (verified)

**Verification and testing:**
- Run `git status` after `git init` and confirm `.env`, `.venv/`, and `node_modules/` are **not** listed.

**Checkpoint:**
Repository is clean and safe to commit.

---

### Milestone 13.2 — Initialize Git & Push to GitHub

**Goal:**
Create the GitHub repository and push the `main` branch.

**Files involved:**
- Project root

**Implementation guide:**
```bash
git init
git status
git add .
git commit -m "Initial commit: YouTube AI Summarizer"
git branch -M main
git remote add origin https://github.com/<your-username>/youtube-ai-summarizer.git
git push -u origin main
```

**Expected result:**
Your code is visible on GitHub with `frontend/` and `backend/` folders intact.

**Checkpoint:**
GitHub repository is ready for Render and Vercel imports.

## Phase completion checklist
- [x] `.gitignore` verified
- [x] Code pushed to GitHub `main` branch

## Common mistakes and troubleshooting
- **Accidentally committing `.env`:** If `git status` shows `.env`, add it to `.gitignore` and run `git rm --cached backend/.env` before committing.

## What NOT to do yet
- Do not deploy Vercel before Render, because Vercel needs your Render URL for `VITE_API_BASE_URL`.

---

# PHASE 14 : Backend Deployment on Render

## 1. What to install
No local installations required (configured in the Render Dashboard).

## 2. Phase objective
Deploy the FastAPI backend to Render, configure environment variables and ChromaDB persistence, and verify the live API via Swagger UI.

## 3. Milestones

### Milestone 14.1 — Create Render Web Service & Configure Build/Start Commands

**Goal:**
Connect your GitHub repository to Render and bind Uvicorn to `0.0.0.0:$PORT`.

**Files involved:**
- Render Dashboard configuration (no repo changes required)

**Implementation guide:**
1. Log in to Render → **New +** → **Web Service** → select your GitHub repo.
2. Set **Root Directory:** `backend`
3. Set **Runtime:** `Python 3`
4. Set **Build Command:** `pip install -r requirements.txt`
5. Set **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

**Expected result:**
Render builds the Python environment and prepares the service.

**Checkpoint:**
Build and start commands match `backend/app/main.py`.

---

### Milestone 14.2 — Configure Environment Variables & ChromaDB Persistence

**Goal:**
Add backend secrets and configure `CHROMA_PERSIST_DIR` / `VIDEO_CACHE_DIR` based on your Render plan.

**Implementation guide:**
1. In Render **Environment Variables**, add `GROQ_API_KEY`, `GOOGLE_API_KEY`, `GROQ_MODEL_NAME=openai/gpt-oss-120b`, `EMBEDDING_MODEL_NAME=gemini-embedding-2-preview`, `EMBEDDING_BATCH_SIZE=25`, `EMBEDDING_BATCH_DELAY_SECONDS=35`, and `CORS_ORIGINS=http://localhost:5173`.
2. **ChromaDB Persistence:**
   - *Paid Render Persistent Disk:* Mount a disk at `/var/data` and set `CHROMA_PERSIST_DIR=/var/data/chroma`, `VIDEO_CACHE_DIR=/var/data/cache`.
   - *Free Tier:* Keep `./data/chroma` and `./data/cache` (ephemeral: data resets on spin-down, restart, or redeploy).

**Expected result:**
Render logs show `Application startup complete`.

**Checkpoint:**
Backend is live at `https://<your-backend>.onrender.com`.

---

### Milestone 14.3 — Test Deployed Backend via Swagger UI

**Goal:**
Verify `/api/health`, `/api/videos/process`, and `/api/chat` on Render before deploying the frontend.

**Verification and testing:**
1. Visit `https://<your-backend>.onrender.com/api/health` → `200 OK`.
2. Open `https://<your-backend>.onrender.com/docs` and test `POST /api/videos/process` with a short (3–5 min) video.

**Checkpoint:**
Render backend works in production.

## Phase completion checklist
- [x] Render Web Service live and verified via `/docs`

## Common mistakes and troubleshooting
- **Port binding error:** Always use `--host 0.0.0.0 --port $PORT`.
- **Timeout on long videos:** Render free proxies time out around ~100s on long synchronous requests; test short-to-medium videos first.

## What NOT to do yet
- Keep `CORS_ORIGINS` updated once Vercel gives you its URL in Phase 15.

---

# PHASE 15 : Frontend Deployment on Vercel

## 1. What to install
No local installations required (configured in the Vercel Dashboard).

## 2. Phase objective
Deploy the React + Vite frontend to Vercel and point `VITE_API_BASE_URL` to your live Render backend.

## 3. Milestones

### Milestone 15.1 — Import Repository & Set `VITE_API_BASE_URL`

**Goal:**
Configure Vercel to build `frontend/` and inject the Render backend URL.

**Implementation guide:**
1. Log in to Vercel → **Add New...** → **Project** → import your GitHub repo.
2. Set **Root Directory:** `frontend`, **Framework Preset:** `Vite`, **Build Command:** `npm run build`, **Output Directory:** `dist`.
3. Add Environment Variable: `VITE_API_BASE_URL=https://<your-backend>.onrender.com` (no trailing slash).
4. Click **Deploy**.

**Expected result:**
Vercel builds `dist/` and publishes your app at `https://<your-app>.vercel.app`.

**Checkpoint:**
Frontend URL is live (CORS will be enabled in Phase 16).

## Phase completion checklist
- [x] Vercel deployment succeeded
- [x] Only `VITE_API_BASE_URL` set on Vercel (no backend API keys)

## Common mistakes and troubleshooting
- **Exposing API keys:** Never put `GROQ_API_KEY` or `GOOGLE_API_KEY` in Vercel env vars.

## What NOT to do yet
- Expect CORS errors until Phase 16 updates `CORS_ORIGINS` on Render.

---

# PHASE 16 : Final Production Integration and Verification

## 1. What to install
No installations required.

## 2. Phase objective
Connect the live Vercel frontend to the live Render backend via CORS and verify every user flow end-to-end in production.

## 3. Milestones

### Milestone 16.1 — Configure Production `CORS_ORIGINS` on Render

**Goal:**
Allow requests from your Vercel domain in FastAPI `CORSMiddleware`.

**Implementation guide:**
1. In Render → **Environment Variables**, update `CORS_ORIGINS` to `https://<your-app>.vercel.app,http://localhost:5173` (no trailing slashes).
2. Save and wait for Render to redeploy.

**Verification and testing:**
- Open `https://<your-app>.vercel.app` and check DevTools Network tab: `/api/health` returns `200 OK` with no CORS errors.

**Checkpoint:**
Frontend and backend communicate cleanly over HTTPS.

---

### Milestone 16.2 — Run End-to-End Production Verification

**Goal:**
Verify every functional and error-handling requirement on the live deployment.

**Verification and testing:**
1. Open `https://<your-app>.vercel.app`.
2. Paste a valid YouTube URL and click **Summarize**.
3. Wait for transcript retrieval, batched embedding, and structured summary display.
4. Ask 2–3 contextual questions in `ChatPanel` and confirm answers are grounded in the transcript.
5. Click a timestamp pill and confirm `VideoPlayer` seeks to that moment.
6. Submit an invalid URL and confirm `ErrorBanner` displays cleanly.
7. Re-submit the same video and confirm `cached: true` returns immediately (and persists across restarts if Render Persistent Disk is configured).

**Checkpoint:**
**YouTube AI Summarizer** is live, verified, and complete!

## Phase completion checklist
- [x] CORS verified between Vercel and Render
- [x] End-to-end Summarize → Q&A → Timestamp Seek → Error Handling → Caching verified

## Common mistakes and troubleshooting
- **Trailing slash in `CORS_ORIGINS`:** `https://app.vercel.app/` will fail browser CORS checks—always omit the trailing `/`.
- **Cold-start delay:** If Render free tier slept, the first request takes 30–60 seconds to wake up.

## What NOT to do yet
- Project complete! Consider future enhancements only after verifying everything above works.
