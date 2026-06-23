"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { PresetSelector } from "@/components/compressor/preset-selector";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { OUTPUT_FORMATS, PRESETS } from "@/constants/compression";
import type { CompressionPresetId, CompressionSettings, SupportedFormat } from "@/types/image";

const renameSchema = z.object({
  fileName: z
    .string()
    .min(1, "Choose a filename.")
    .max(72, "Keep filenames under 72 characters.")
    .regex(/^[a-zA-Z0-9][a-zA-Z0-9-_ ]*$/, "Use letters, numbers, spaces, hyphens, or underscores.")
});

export function CompressionPanel({
  settings,
  isProcessing,
  onSettingsChange,
  onCompress,
  onReset
}: {
  settings: CompressionSettings;
  isProcessing: boolean;
  onSettingsChange: (settings: CompressionSettings) => void;
  onCompress: () => void;
  onReset: () => void;
}) {
  const form = useForm<z.infer<typeof renameSchema>>({
    resolver: zodResolver(renameSchema),
    defaultValues: { fileName: settings.fileName },
    mode: "onChange"
  });

  useEffect(() => {
    form.setValue("fileName", settings.fileName);
  }, [form, settings.fileName]);

  function updatePreset(preset: CompressionPresetId) {
    const presetSettings = PRESETS[preset].settings;
    onSettingsChange({ ...settings, preset, ...presetSettings });
  }

  return (
    <div className="space-y-6 rounded-[1.5rem] border bg-background/60 p-5">
      <div>
        <p className="font-semibold">Presets</p>
        <div className="mt-3">
          <PresetSelector value={settings.preset} onChange={updatePreset} />
        </div>
      </div>

      <Control label="Quality" value={`${settings.quality}%`}>
        <Slider
          value={[settings.quality]}
          min={30}
          max={100}
          step={1}
          onValueChange={([quality]) => onSettingsChange({ ...settings, quality, preset: "balanced" })}
        />
      </Control>

      <Control label="Compression scale" value={`${settings.scale}%`}>
        <Slider
          value={[settings.scale]}
          min={25}
          max={100}
          step={1}
          onValueChange={([scale]) => onSettingsChange({ ...settings, scale, preset: "balanced" })}
        />
      </Control>

      <div>
        <label className="text-sm font-medium" htmlFor="format">Output format</label>
        <select
          id="format"
          value={settings.format}
          onChange={(event) => onSettingsChange({ ...settings, format: event.target.value as SupportedFormat })}
          className="focus-ring mt-2 h-11 w-full rounded-2xl border bg-card px-3 text-sm"
        >
          {OUTPUT_FORMATS.map((format) => (
            <option key={format.value} value={format.value}>{format.label}</option>
          ))}
        </select>
      </div>

      <form
        onSubmit={form.handleSubmit((values) => {
          onSettingsChange({ ...settings, fileName: values.fileName });
          onCompress();
        })}
        className="space-y-2"
      >
        <label className="text-sm font-medium" htmlFor="fileName">Download filename</label>
        <input
          id="fileName"
          className="focus-ring h-11 w-full rounded-2xl border bg-card px-3 text-sm"
          {...form.register("fileName", {
            onChange: (event) => onSettingsChange({ ...settings, fileName: event.target.value })
          })}
        />
        {form.formState.errors.fileName ? (
          <p className="text-xs text-destructive">{form.formState.errors.fileName.message}</p>
        ) : null}
        <div className="grid gap-3 pt-3 sm:grid-cols-2">
          <Button type="submit" disabled={isProcessing || !form.formState.isValid}>
            {isProcessing ? "Compressing..." : "Compress again"}
          </Button>
          <Button type="button" variant="outline" onClick={onReset}>
            Reset controls
          </Button>
        </div>
      </form>
    </div>
  );
}

function Control({ label, value, children }: { label: string; value: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-medium">{label}</p>
        <p className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">{value}</p>
      </div>
      {children}
    </div>
  );
}
