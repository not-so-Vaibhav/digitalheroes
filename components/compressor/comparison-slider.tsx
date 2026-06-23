"use client";

/* eslint-disable @next/next/no-img-element */

import { Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";

export function ComparisonSlider({
  originalUrl,
  compressedUrl,
  alt
}: {
  originalUrl: string;
  compressedUrl: string;
  alt: string;
}) {
  const [position, setPosition] = useState(52);
  const [zoom, setZoom] = useState(1);

  const preview = (
    <div className="overflow-auto rounded-[1.5rem] border bg-muted">
      <div className="relative mx-auto aspect-video max-h-[70vh] min-h-[280px] w-full overflow-hidden">
        <img
          src={originalUrl}
          alt={`${alt} original`}
          className="absolute inset-0 h-full w-full object-contain"
          style={{ transform: `scale(${zoom})` }}
        />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img
            src={compressedUrl}
            alt={`${alt} compressed`}
            className="h-full w-full object-contain"
            style={{ transform: `scale(${zoom})` }}
          />
        </div>
        <div className="absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${position}%` }} />
        <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur">
          Compressed
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur">
          Original
        </span>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {preview}
      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
        <Slider value={[position]} min={0} max={100} step={1} onValueChange={([value]) => setPosition(value)} />
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" aria-label="Zoom out" onClick={() => setZoom((value) => Math.max(1, value - 0.25))}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" aria-label="Zoom in" onClick={() => setZoom((value) => Math.min(2.5, value + 0.25))}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open fullscreen preview">
                <Maximize2 className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="p-4">
              <DialogTitle className="sr-only">Fullscreen before and after preview</DialogTitle>
              {preview}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
