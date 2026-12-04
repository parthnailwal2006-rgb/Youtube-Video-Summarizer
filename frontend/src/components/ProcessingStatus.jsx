
import { Loader2, CheckCircle2, Circle } from "lucide-react";

const STAGES = [
  "Validating URL",
  "Retrieving Transcript",
  "Generating Embeddings",
  "Generating Summary",
];

export default function ProcessingStatus({
  isProcessing,
  currentStage = 0,
}) {
  if (!isProcessing) return null;

  return (
    <div className="w-full max-w-2xl mx-auto rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">

      {/* Heading */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-zinc-100">
          Processing Your Video
        </h2>

        <p className="mt-1 text-sm text-zinc-400">
          Please wait while AI analyzes your video.
        </p>
      </div>

      {/* Processing Stages */}
      <div className="space-y-5">
        {STAGES.map((stage, index) => {
          const isCompleted = index < currentStage;
          const isActive = index === currentStage;

          return (
            <div key={stage} className="flex items-center gap-3">

              {/* Status Icon */}
              {isCompleted ? (
                <CheckCircle2
                  size={21}
                  className="shrink-0 text-emerald-400"
                />
              ) : isActive ? (
                <Loader2
                  size={21}
                  className="shrink-0 animate-spin text-purple-400"
                />
              ) : (
                <Circle
                  size={21}
                  className="shrink-0 text-zinc-600"
                />
              )}

              {/* Stage Name */}
              <span
                className={`text-sm ${
                  isCompleted
                    ? "text-emerald-400"
                    : isActive
                    ? "font-semibold text-zinc-100"
                    : "text-zinc-500"
                }`}
              >
                {stage}
              </span>

              {/* Status Label */}
              {isCompleted && (
                <span className="ml-auto text-xs text-emerald-400">
                  Completed
                </span>
              )}

              {isActive && (
                <span className="ml-auto text-xs text-purple-400">
                  In progress
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Rate Limit Note */}
      <div className="mt-7 rounded-lg border border-amber-800/50 bg-amber-950/30 p-3">
        <p className="text-xs leading-5 text-amber-300">
          <span className="font-semibold">Note:</span> Generating embeddings
          may take some time due to API rate limits. Please don't close this
          page while processing.
        </p>
      </div>

    </div>
  );
}
