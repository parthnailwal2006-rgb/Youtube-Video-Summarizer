import { Plus, Video } from "lucide-react";

export default function Navbar({
  backendOnline = false,
  showNewVideo = false,
  onNewVideo = () => {},
}) {
  return (
    <header className="h-14 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur px-4 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-2">
        <Video className="w-6 h-6 text-red-500" />
        <span className="text-lg font-semibold tracking-tight text-zinc-50">
          YouTube AI Summarizer
        </span>
      </div>

      <div className="flex items-center gap-3">
        {showNewVideo && (
          <button
            type="button"
            onClick={onNewVideo}
            aria-label="Create new video"
            className="text-xs bg-indigo-500 hover:bg-indigo-600 text-white font-medium px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            New Video
          </button>
        )}

        <span
          className={`text-xs px-2.5 py-1 rounded-full border ${
            backendOnline
              ? "border-emerald-800 text-emerald-400 bg-emerald-950/40"
              : "border-zinc-700 text-zinc-400 bg-zinc-900"
          }`}
        >
          {backendOnline ? "API Ready" : "Offline"}
        </span>
      </div>
    </header>
  );
}
