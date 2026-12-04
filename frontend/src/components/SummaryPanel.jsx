import { useState } from "react";
import { Check, Copy, Database } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const markdownComponents = {
  h2: ({ children }) => (
    <h2 className="mt-6 mb-2.5 text-base font-semibold text-zinc-50 border-b border-zinc-800 pb-1.5 first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-4 mb-1.5 text-sm font-semibold text-zinc-100">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="mb-3 text-sm leading-relaxed text-zinc-300 last:mb-0">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="mb-3 ml-5 list-disc space-y-1.5 text-sm leading-relaxed text-zinc-300">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-3 ml-5 list-decimal space-y-1.5 text-sm leading-relaxed text-zinc-300">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-zinc-100">{children}</strong>
  ),
  hr: () => <hr className="my-5 border-zinc-800" />,
  code: ({ children }) => (
    <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs text-indigo-300">
      {children}
    </code>
  ),
  table: ({ children }) => (
    <div className="my-3 overflow-x-auto rounded-lg border border-zinc-800">
      <table className="w-full border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-zinc-800/70 text-xs font-semibold uppercase tracking-wider text-zinc-300">
      {children}
    </thead>
  ),
  th: ({ children }) => (
    <th className="border-b border-zinc-800 px-3 py-2">{children}</th>
  ),
  td: ({ children }) => (
    <td className="border-b border-zinc-800/60 px-3 py-2 text-zinc-300 align-top">
      {children}
    </td>
  ),
};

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

      <div className="max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
          {summary || ""}
        </ReactMarkdown>
      </div>
    </section>
  );
}
