
import { Video, Sparkles } from "lucide-react";

export default function EmptyState() {
  const steps = [
    {
      number: "01",
      title: "Paste a YouTube URL",
      description: "Add a YouTube video link to get started.",
    },
    {
      number: "02",
      title: "AI Summarizes",
      description: "Get an intelligent summary of the video's content.",
    },
    {
      number: "03",
      title: "Ask Questions",
      description: "Explore the video with AI answers and timestamps.",
    },
  ];

  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-3xl rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-10 text-center">

        {/* Icon */}
        <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-red-500/10">
          <Video size={42} className="text-red-500" />

          <div className="absolute -right-2 -top-2 rounded-full bg-purple-500 p-2">
            <Sparkles size={18} className="text-white" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="mb-3 text-2xl font-bold tracking-tight sm:text-3xl">
          Turn Videos Into Knowledge
        </h1>

        <p className="mx-auto mb-10 max-w-lg text-sm leading-6 text-zinc-400">
          Transform YouTube videos into interactive learning experiences.
          Get summaries, understand concepts, and ask questions with AI.
        </p>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-5 transition-colors hover:border-purple-500/40"
            >
              <div className="mx-auto mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-purple-500/10 text-sm font-semibold text-purple-400">
                {step.number}
              </div>

              <h3 className="mb-2 text-sm font-semibold text-zinc-100">
                {step.title}
              </h3>

              <p className="text-xs leading-5 text-zinc-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <p className="mt-8 text-xs text-zinc-500">
          Your AI-powered video learning journey starts here.
        </p>

      </div>
    </div>
  );
}
