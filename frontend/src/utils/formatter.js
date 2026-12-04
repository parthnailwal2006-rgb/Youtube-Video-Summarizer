
export function formatTimestamp(seconds) {
  if (seconds == null || !Number.isFinite(Number(seconds))) {
    return "00:00";
  }

  const totalSeconds = Math.max(0, Math.floor(Number(seconds)));

  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours > 0) {
    return `${hours}:${String(remainingMinutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}
