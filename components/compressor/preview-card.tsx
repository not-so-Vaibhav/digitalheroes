/* eslint-disable @next/next/no-img-element */

import type { CompressedImage, ImageMetadata } from "@/types/image";
import { formatBytes } from "@/utils/format";

export function PreviewCard({
  title,
  imageUrl,
  metadata,
  compressed
}: {
  title: string;
  imageUrl: string | null;
  metadata?: ImageMetadata | null;
  compressed?: CompressedImage | null;
}) {
  const details = compressed
    ? `${formatBytes(compressed.size)} • ${compressed.width} x ${compressed.height}`
    : metadata
      ? `${formatBytes(metadata.size)} • ${metadata.width} x ${metadata.height}`
      : "Waiting for image";

  return (
    <div className="rounded-[1.5rem] border bg-background/60 p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold">{title}</p>
        <p className="text-xs text-muted-foreground">{details}</p>
      </div>
      <div className="mt-4 flex aspect-video items-center justify-center overflow-hidden rounded-[1.25rem] bg-muted">
        {imageUrl ? (
          <img src={imageUrl} alt={`${title} preview`} className="h-full w-full object-contain" />
        ) : (
          <p className="text-sm text-muted-foreground">Preview appears here</p>
        )}
      </div>
    </div>
  );
}
