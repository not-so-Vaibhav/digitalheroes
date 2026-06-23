"use client";

import { PRESETS } from "@/constants/compression";
import type { CompressionPresetId } from "@/types/image";
import { cn } from "@/lib/utils";

export function PresetSelector({
  value,
  onChange
}: {
  value: CompressionPresetId;
  onChange: (preset: CompressionPresetId) => void;
}) {
  return (
    <div className="grid gap-2">
      {Object.entries(PRESETS).map(([id, preset]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id as CompressionPresetId)}
          className={cn(
            "focus-ring rounded-2xl border p-4 text-left transition hover:border-primary/40",
            value === id ? "border-primary bg-primary/5" : "bg-background/60"
          )}
        >
          <span className="font-semibold">{preset.label}</span>
          <span className="mt-1 block text-sm leading-5 text-muted-foreground">{preset.description}</span>
        </button>
      ))}
    </div>
  );
}
