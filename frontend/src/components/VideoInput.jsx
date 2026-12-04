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