export function formatBytes(bytes: number) {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** index;
  return `${value.toFixed(value >= 10 || index === 0 ? 0 : 1)} ${units[index]}`;
}

export function formatPercent(value: number) {
  return `${Math.max(0, Math.round(value))}%`;
}

export function estimateUploadSeconds(bytesSaved: number, megabitsPerSecond = 10) {
  const bitsSaved = bytesSaved * 8;
  return bitsSaved / (megabitsPerSecond * 1_000_000);
}

export function formatDuration(seconds: number) {
  if (seconds < 1) return "<1 sec";
  if (seconds < 60) return `${Math.round(seconds)} sec`;
  return `${Math.round(seconds / 60)} min`;
}

export function safeFileStem(name: string) {
  const stem = name.replace(/\.[^.]+$/, "") || "pixelshrink-image";
  return stem
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 72);
}
