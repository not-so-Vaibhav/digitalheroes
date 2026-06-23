export type SupportedFormat = "image/jpeg" | "image/png" | "image/webp" | "image/avif";

export type CompressionPresetId = "maximum-quality" | "balanced" | "smallest-file";

export interface CompressionSettings {
  quality: number;
  scale: number;
  format: SupportedFormat;
  preset: CompressionPresetId;
  fileName: string;
}

export interface ImageMetadata {
  width: number;
  height: number;
  type: string;
  size: number;
  name: string;
  lastModified: number;
}

export interface CompressedImage {
  blob: Blob;
  url: string;
  size: number;
  width: number;
  height: number;
  type: SupportedFormat;
  fileName: string;
  createdAt: number;
}

export interface RecentCompression {
  id: string;
  name: string;
  originalSize: number;
  compressedSize: number;
  reduction: number;
  createdAt: number;
}
