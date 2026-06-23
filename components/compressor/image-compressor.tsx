"use client";

import { motion } from "framer-motion";
import { Copy, Download, History, Trash2, Undo2 } from "lucide-react";
import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { ComparisonSlider } from "@/components/compressor/comparison-slider";
import { CompressionPanel } from "@/components/compressor/compression-panel";
import { PreviewCard } from "@/components/compressor/preview-card";
import { StatisticsCard } from "@/components/compressor/statistics-card";
import { UploadZone } from "@/components/compressor/upload-zone";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { DEFAULT_SETTINGS } from "@/constants/compression";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { compressImage, copyBlobToClipboard, readImageMetadata, validateImageFile } from "@/lib/image-processing";
import type { CompressedImage, CompressionSettings, ImageMetadata, RecentCompression } from "@/types/image";
import { formatBytes, formatPercent, safeFileStem } from "@/utils/format";

export function ImageCompressor() {
  const [settings, setSettings] = useLocalStorage<CompressionSettings>("pixelshrink:settings", DEFAULT_SETTINGS);
  const [recent, setRecent] = useLocalStorage<RecentCompression[]>("pixelshrink:recent", []);
  const [file, setFile] = useState<File | null>(null);
  const [metadata, setMetadata] = useState<ImageMetadata | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [compressed, setCompressed] = useState<CompressedImage | null>(null);
  const [previousCompressed, setPreviousCompressed] = useState<CompressedImage | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const urlsRef = useRef({
    originalUrl: null as string | null,
    compressedUrl: null as string | null,
    previousUrl: null as string | null
  });

  const savings = useMemo(() => {
    if (!metadata || !compressed) return null;
    const bytesSaved = Math.max(0, metadata.size - compressed.size);
    return {
      bytesSaved,
      reduction: (bytesSaved / metadata.size) * 100
    };
  }, [compressed, metadata]);

  const runCompression = useCallback(
    async (targetFile = file, activeSettings = settings) => {
      if (!targetFile) return;

      setIsProcessing(true);
      setProgress(18);

      try {
        await new Promise((resolve) => window.setTimeout(resolve, 70));
        setProgress(54);
        const result = await compressImage(targetFile, activeSettings);
        setProgress(88);

        setPreviousCompressed((current) => {
          if (current?.url) URL.revokeObjectURL(current.url);
          return compressed;
        });
        setCompressed((current) => {
          if (current?.url && current.url !== compressed?.url) URL.revokeObjectURL(current.url);
          return result;
        });

        const originalSize = targetFile.size;
        const reduction = Math.max(0, ((originalSize - result.size) / originalSize) * 100);
        setRecent((items) => [
          {
            id: `${result.createdAt}-${targetFile.name}`,
            name: result.fileName,
            originalSize,
            compressedSize: result.size,
            reduction,
            createdAt: result.createdAt
          },
          ...items
        ].slice(0, 5));

        setProgress(100);
        toast.success(`Compressed ${formatPercent(reduction)} smaller`);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Compression failed.");
      } finally {
        window.setTimeout(() => {
          setIsProcessing(false);
          setProgress(0);
        }, 360);
      }
    },
    [compressed, file, setRecent, settings]
  );

  const handleFile = useCallback(
    async (nextFile: File) => {
      const validationError = validateImageFile(nextFile);
      if (validationError) {
        toast.error(validationError);
        return;
      }

      try {
        setIsProcessing(true);
        setProgress(12);
        const nextMetadata = await readImageMetadata(nextFile);
        const nextOriginalUrl = URL.createObjectURL(nextFile);

        if (originalUrl) URL.revokeObjectURL(originalUrl);
        if (compressed?.url) URL.revokeObjectURL(compressed.url);
        if (previousCompressed?.url) URL.revokeObjectURL(previousCompressed.url);

        const nextSettings = {
          ...settings,
          fileName: safeFileStem(nextFile.name),
          format: nextFile.type === "image/png" ? "image/png" : settings.format
        };

        setFile(nextFile);
        setMetadata(nextMetadata);
        setOriginalUrl(nextOriginalUrl);
        setCompressed(null);
        setPreviousCompressed(null);
        setSettings(nextSettings);
        await runCompression(nextFile, nextSettings);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "PixelShrink could not read this image.");
      } finally {
        setIsProcessing(false);
      }
    },
    [compressed?.url, originalUrl, previousCompressed?.url, runCompression, setSettings, settings]
  );

  useEffect(() => {
    function handlePaste(event: ClipboardEvent) {
      const imageItem = Array.from(event.clipboardData?.items ?? []).find((item) => item.type.startsWith("image/"));
      const pastedFile = imageItem?.getAsFile();
      if (pastedFile) {
        event.preventDefault();
        handleFile(new File([pastedFile], `pasted-image-${Date.now()}.png`, { type: pastedFile.type }));
      }
    }

    function handleKeydown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isTyping = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.tagName === "SELECT";
      if (isTyping) return;
      if (event.key.toLowerCase() === "r") resetControls();
      if (event.key.toLowerCase() === "d") downloadCompressed();
      if (event.key.toLowerCase() === "u") undoCompression();
    }

    window.addEventListener("paste", handlePaste);
    window.addEventListener("keydown", handleKeydown);
    return () => {
      window.removeEventListener("paste", handlePaste);
      window.removeEventListener("keydown", handleKeydown);
    };
  });

  useEffect(() => {
    urlsRef.current = {
      originalUrl,
      compressedUrl: compressed?.url ?? null,
      previousUrl: previousCompressed?.url ?? null
    };
  }, [compressed?.url, originalUrl, previousCompressed?.url]);

  useEffect(() => {
    return () => {
      const urls = urlsRef.current;
      if (urls.originalUrl) URL.revokeObjectURL(urls.originalUrl);
      if (urls.compressedUrl) URL.revokeObjectURL(urls.compressedUrl);
      if (urls.previousUrl) URL.revokeObjectURL(urls.previousUrl);
    };
  }, []);

  function downloadCompressed() {
    if (!compressed) return;
    const anchor = document.createElement("a");
    anchor.href = compressed.url;
    anchor.download = compressed.fileName;
    anchor.click();
    toast.success("Download started");
  }

  async function copyCompressed() {
    if (!compressed) return;
    try {
      await copyBlobToClipboard(compressed.blob);
      toast.success("Compressed image copied");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Copy failed.");
    }
  }

  function removeImage() {
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    if (compressed?.url) URL.revokeObjectURL(compressed.url);
    if (previousCompressed?.url) URL.revokeObjectURL(previousCompressed.url);
    setFile(null);
    setMetadata(null);
    setOriginalUrl(null);
    setCompressed(null);
    setPreviousCompressed(null);
    toast("Image removed");
  }

  function resetControls() {
    setSettings({ ...DEFAULT_SETTINGS, fileName: settings.fileName || DEFAULT_SETTINGS.fileName });
    toast("Compression controls reset");
  }

  function undoCompression() {
    if (!previousCompressed) {
      toast("No previous compression to restore");
      return;
    }
    setCompressed(previousCompressed);
    setPreviousCompressed(null);
    toast.success("Previous compression restored");
  }

  return (
    <section id="compressor" className="section-shell pt-6">
      <Card className="rounded-[2rem] p-4 sm:p-6">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Image compressor</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Private compression workspace</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
              Every action below runs locally. Add another image anytime to restart the workspace.
            </p>
          </div>
          {compressed ? (
            <div className="flex flex-wrap gap-2">
              <Action label="Download (D)">
                <Button onClick={downloadCompressed}>
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </Action>
              <Action label="Copy compressed image">
                <Button variant="outline" size="icon" onClick={copyCompressed} aria-label="Copy compressed image">
                  <Copy className="h-4 w-4" />
                </Button>
              </Action>
              <Action label="Undo last compression (U)">
                <Button variant="outline" size="icon" onClick={undoCompression} aria-label="Undo last compression">
                  <Undo2 className="h-4 w-4" />
                </Button>
              </Action>
              <Action label="Remove image">
                <Button variant="outline" size="icon" onClick={removeImage} aria-label="Remove image">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </Action>
            </div>
          ) : null}
        </div>

        {!file ? (
          <UploadZone onFile={handleFile} />
        ) : (
          <div className="space-y-6">
            {isProcessing ? (
              <div className="rounded-[1.5rem] border bg-background/60 p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Compressing in your browser</span>
                  <span className="text-muted-foreground">{progress}%</span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                  <motion.div className="h-full bg-primary" animate={{ width: `${progress}%` }} />
                </div>
              </div>
            ) : null}

            <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
              <div>
                {originalUrl && compressed ? (
                  <div className="space-y-4">
                    <ComparisonSlider originalUrl={originalUrl} compressedUrl={compressed.url} alt={file.name} />
                    <div className="grid gap-4 md:grid-cols-2">
                      <PreviewCard title="Original file" imageUrl={originalUrl} metadata={metadata} />
                      <PreviewCard title="Compressed file" imageUrl={compressed.url} compressed={compressed} />
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-4 md:grid-cols-2">
                    <PreviewCard title="Original file" imageUrl={originalUrl} metadata={metadata} />
                    <PreviewCard title="Compressed file" imageUrl={compressed?.url ?? null} compressed={compressed} />
                  </div>
                )}
              </div>

              <CompressionPanel
                settings={settings}
                isProcessing={isProcessing}
                onSettingsChange={setSettings}
                onCompress={() => runCompression()}
                onReset={resetControls}
              />
            </div>

            <div className="grid items-start gap-4 lg:grid-cols-3">
              <StatisticsCard metadata={metadata} compressed={compressed} />
              <MetadataPanel metadata={metadata} compressed={compressed} reduction={savings?.reduction ?? null} />
              <RecentPanel recent={recent} />
            </div>
          </div>
        )}
      </Card>
    </section>
  );
}

function Action({ label, children }: { label: string; children: ReactNode }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent>{label}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

function MetadataPanel({
  metadata,
  compressed,
  reduction
}: {
  metadata: ImageMetadata | null;
  compressed: CompressedImage | null;
  reduction: number | null;
}) {
  return (
    <div className="rounded-[1.5rem] border bg-background/60 p-5">
      <p className="font-semibold">Metadata</p>
      <dl className="mt-4 grid gap-3 text-sm">
        <Meta label="Original size" value={metadata ? formatBytes(metadata.size) : "—"} />
        <Meta label="Original format" value={metadata?.type.replace("image/", "").toUpperCase() ?? "—"} />
        <Meta label="Original dimensions" value={metadata ? `${metadata.width} x ${metadata.height}` : "—"} />
        <Meta label="Output format" value={compressed?.type.replace("image/", "").toUpperCase() ?? "—"} />
        <Meta label="Download savings" value={reduction === null ? "—" : formatPercent(reduction)} />
      </dl>
    </div>
  );
}

function RecentPanel({ recent }: { recent: RecentCompression[] }) {
  return (
    <div className="rounded-[1.5rem] border bg-background/60 p-5">
      <div className="flex items-center gap-2">
        <History className="h-4 w-4 text-primary" />
        <p className="font-semibold">Recent compressions</p>
      </div>
      {recent.length === 0 ? (
        <p className="mt-4 text-sm leading-6 text-muted-foreground">Local-only history appears after your first compression.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {recent.map((item) => (
            <li key={item.id} className="rounded-2xl border bg-card p-3 text-sm">
              <p className="truncate font-medium">{item.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {formatBytes(item.originalSize)} → {formatBytes(item.compressedSize)} · {formatPercent(item.reduction)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}
