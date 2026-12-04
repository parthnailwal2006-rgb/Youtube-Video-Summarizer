
import { AlertCircle, X } from "lucide-react";

export default function ErrorBanner({ message, onDismiss }) {
  // Don't render anything if there is no error
  if (!message) return null;

  return (
    <div className="mb-6 flex items-start justify-between gap-3 rounded-xl border border-red-800 bg-red-950/60 p-4 text-red-200">

      {/* Error Message */}
      <div className="flex items-start gap-2.5">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />

        <p className="text-sm leading-5">
          {message}
        </p>
      </div>

      {/* Dismiss Button */}
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 text-red-300 transition-colors hover:text-white"
        aria-label="Dismiss error"
      >
        <X className="h-4 w-4" />
      </button>

    </div>
  );
}
