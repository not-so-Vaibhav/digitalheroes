import type { CompressionPresetId, CompressionSettings, SupportedFormat } from "@/types/image";

export const MAX_FILE_SIZE = 24 * 1024 * 1024;

export const SUPPORTED_FORMATS: SupportedFormat[] = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif"
];

export const OUTPUT_FORMATS: Array<{ label: string; value: SupportedFormat; extension: string }> = [
  { label: "JPEG", value: "image/jpeg", extension: "jpg" },
  { label: "PNG", value: "image/png", extension: "png" },
  { label: "WEBP", value: "image/webp", extension: "webp" },
  { label: "AVIF", value: "image/avif", extension: "avif" }
];

export const PRESETS: Record<
  CompressionPresetId,
  { label: string; description: string; settings: Pick<CompressionSettings, "quality" | "scale"> }
> = {
  "maximum-quality": {
    label: "Maximum Quality",
    description: "Clean visuals for product shots and portfolio work.",
    settings: { quality: 92, scale: 100 }
  },
  balanced: {
    label: "Balanced",
    description: "The best everyday tradeoff between quality and size.",
    settings: { quality: 78, scale: 90 }
  },
  "smallest-file": {
    label: "Smallest File",
    description: "Aggressive savings for uploads, forms, and fast sharing.",
    settings: { quality: 58, scale: 72 }
  }
};

export const DEFAULT_SETTINGS: CompressionSettings = {
  preset: "balanced",
  quality: PRESETS.balanced.settings.quality,
  scale: PRESETS.balanced.settings.scale,
  format: "image/webp",
  fileName: "pixelshrink-image"
};
