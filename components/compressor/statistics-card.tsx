import { Clock, Download, Percent, Ruler } from "lucide-react";

import type { CompressedImage, ImageMetadata } from "@/types/image";
import { estimateUploadSeconds, formatBytes, formatDuration, formatPercent } from "@/utils/format";

export function StatisticsCard({
  metadata,
  compressed
}: {
  metadata: ImageMetadata | null;
  compressed: CompressedImage | null;
}) {
  if (!metadata || !compressed) {
    return (
      <div className="rounded-[1.5rem] border bg-background/60 p-5">
        <p className="font-semibold">Compression stats</p>
        <div className="mt-5 grid gap-3">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="h-12 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      </div>
    );
  }

  const bytesSaved = Math.max(0, metadata.size - compressed.size);
  const reduction = (bytesSaved / metadata.size) * 100;

  const stats = [
    { icon: Download, label: "New file size", value: formatBytes(compressed.size) },
    { icon: Percent, label: "Compression", value: formatPercent(reduction) },
    { icon: Clock, label: "Upload time saved", value: formatDuration(estimateUploadSeconds(bytesSaved)) },
    { icon: Ruler, label: "Resolution", value: `${compressed.width} x ${compressed.height}` }
  ];

  return (
    <div className="rounded-[1.5rem] border bg-background/60 p-5">
      <p className="font-semibold">Compression stats</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border bg-card p-4">
            <stat.icon className="h-4 w-4 text-primary" />
            <p className="mt-3 text-xs text-muted-foreground">{stat.label}</p>
            <p className="mt-1 font-semibold">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
