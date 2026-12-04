
import { useEffect, useRef, useState } from "react";
import { Clock, Send, Loader2 } from "lucide-react";
import { formatTimestamp } from "../utils/formatter";

const STARTER_PROMPTS = [
  "What are the main takeaways?",
  "Explain the key concepts simply.",
  "What conclusions does the speaker reach?",
];

export default function ChatPanel({
  messages = [],
  isLoading = false,
  onSendMessage,
  onTimestampClick,
}) {
  const [input, setInput] = useState("");

  // Reference to the bottom of the message container
  const bottomRef = useRef(null);

  // Automatically scroll when messages or loading state changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const question = input.trim();

    if (!question || isLoading) return;

    onSendMessage?.(question);
    setInput("");
  };

  return (
    <section className="flex h-[520px] flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 lg:h-[calc(100vh-11rem)]">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
        <h2 className="text-base font-semibold text-zinc-50">
          Ask About This Video
        </h2>

        <span className="text-xs text-zinc-400">
          Grounded in transcript
        </span>
      </div>

      {/* Messages Container */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">

        {/* Starter Prompts */}
        {messages.length === 0 ? (
          <div className="space-y-2">
            <p className="mb-3 text-xs text-zinc-400">
              Try asking a question:
            </p>

            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={isLoading}
                onClick={() => onSendMessage?.(prompt)}
                className="block w-full rounded-lg border border-zinc-700/60 bg-zinc-800/70 px-3 py-2 text-left text-sm text-zinc-200 transition-colors hover:bg-zinc-800 disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>
        ) : (
          messages.map((msg, i) => (
            <div
              key={msg.id ?? i}
              className={`flex flex-col ${
                msg.role === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "rounded-br-sm bg-indigo-600 text-white"
                    : "rounded-bl-sm bg-zinc-800 text-zinc-100"
                }`}
              >
                {/* Message Content */}
                <p className="whitespace-pre-wrap">
                  {msg.content}
                </p>

                {/* Timestamp Sources */}
                {msg.sources?.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-zinc-700/60 pt-2">
                    {msg.sources.map((src, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          onTimestampClick?.(src.start_seconds)
                        }
                        className="inline-flex items-center gap-1 rounded-full border border-indigo-800/60 bg-indigo-950 px-2.5 py-1 font-mono text-xs text-indigo-300 transition-colors hover:bg-indigo-900"
                      >
                        <Clock className="h-3 w-3" />

                        {src.timestamp ??
                          formatTimestamp(src.start_seconds)}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <Loader2 className="h-4 w-4 animate-spin text-indigo-400" />
            AI is thinking...
          </div>
        )}

        {/* Auto-scroll target */}
        <div ref={bottomRef} />
      </div>

      {/* Question Input */}
      <form
        onSubmit={handleSubmit}
        className="flex gap-2 border-t border-zinc-800 p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about the video..."
          disabled={isLoading}
          className="min-w-0 flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none disabled:opacity-50"
        />

        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="rounded-lg bg-indigo-500 px-3.5 py-2 text-white transition-colors hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Send question"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </section>
  );
}
