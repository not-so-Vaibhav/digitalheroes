import { MAX_FILE_SIZE, OUTPUT_FORMATS, SUPPORTED_FORMATS } from "@/constants/compression";
import type { CompressedImage, CompressionSettings, ImageMetadata, SupportedFormat } from "@/types/image";
import { safeFileStem } from "@/utils/format";

export function validateImageFile(file: File) {
  if (!SUPPORTED_FORMATS.includes(file.type as SupportedFormat)) {
    return "PixelShrink supports PNG, JPEG, WEBP, and AVIF images.";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "Please choose an image under 24 MB to keep compression fast in the browser.";
  }

  return null;
}

export async function readImageMetadata(file: File): Promise<ImageMetadata> {
  const url = URL.createObjectURL(file);

  try {
    const dimensions = await getImageDimensions(url);
    return {
      ...dimensions,
      type: file.type,
      size: file.size,
      name: file.name,
      lastModified: file.lastModified
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function compressImage(file: File, settings: CompressionSettings): Promise<CompressedImage> {
  const bitmap = await createImageBitmap(file);
  const width = Math.max(1, Math.round(bitmap.width * (settings.scale / 100)));
  const height = Math.max(1, Math.round(bitmap.height * (settings.scale / 100)));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d", {
    alpha: settings.format === "image/png",
    willReadFrequently: false
  });

  if (!context) {
    bitmap.close();
    throw new Error("Your browser could not prepare a canvas for this image.");
  }

  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await canvasToBlob(canvas, settings.format, settings.quality / 100);
  const extension = OUTPUT_FORMATS.find((format) => format.value === settings.format)?.extension ?? "webp";
  const fileName = `${safeFileStem(settings.fileName || file.name)}.${extension}`;

  return {
    blob,
    url: URL.createObjectURL(blob),
    size: blob.size,
    width,
    height,
    type: settings.format,
    fileName,
    createdAt: Date.now()
  };
}

export async function copyBlobToClipboard(blob: Blob) {
  const clipboard = navigator.clipboard as Clipboard & {
    write?: (items: ClipboardItem[]) => Promise<void>;
  };

  if (!clipboard.write || typeof ClipboardItem === "undefined") {
    throw new Error("Image clipboard writes are not supported by this browser.");
  }

  await clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
}

function canvasToBlob(canvas: HTMLCanvasElement, type: SupportedFormat, quality: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("This browser could not encode the compressed image."));
      },
      type,
      quality
    );
  });
}

function getImageDimensions(url: string) {
  return new Promise<{ width: number; height: number }>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
    image.onerror = () => reject(new Error("PixelShrink could not read this image."));
    image.src = url;
  });
}
