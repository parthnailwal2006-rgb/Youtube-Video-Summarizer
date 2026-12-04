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