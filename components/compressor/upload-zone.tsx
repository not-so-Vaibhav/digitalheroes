"use client";

import { Clipboard, ImagePlus, UploadCloud } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function UploadZone({ onFile }: { onFile: (file: File) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files.item(0);
    if (file) onFile(file);
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={cn(
        "relative flex min-h-[360px] flex-col items-center justify-center rounded-[1.75rem] border border-dashed bg-background/70 p-8 text-center transition",
        isDragging ? "border-primary bg-primary/5 shadow-soft" : "border-border hover:border-primary/50"
      )}
    >
      <div className="absolute inset-8 rounded-[1.5rem] bg-gradient-to-br from-primary/5 to-accent/5" />
      <div className="relative">
        <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-primary text-primary-foreground shadow-soft">
          <span className="absolute inset-0 rounded-[1.5rem] bg-primary/40 animate-pulse-ring" />
          <UploadCloud className="relative h-9 w-9" />
        </div>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight">Drop an image to compress</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
          Browse, drag and drop, or paste from your clipboard. PNG, JPEG, WEBP, and AVIF are supported up to 24 MB.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button type="button" onClick={() => inputRef.current?.click()}>
            <ImagePlus className="h-4 w-4" />
            Browse files
          </Button>
          <div className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm text-muted-foreground">
            <Clipboard className="h-4 w-4" />
            Press Ctrl/⌘ + V to paste
          </div>
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/avif"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFile(file);
          event.currentTarget.value = "";
        }}
      />
    </div>
  );
}
