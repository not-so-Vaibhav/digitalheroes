import { Gauge, ImageDown, Keyboard, ScanSearch, SlidersHorizontal, WandSparkles } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/landing/section-heading";

const features = [
  { icon: ImageDown, title: "Drag, browse, or paste", text: "Drop images onto the app, pick a file, or paste directly from your clipboard." },
  { icon: SlidersHorizontal, title: "Precise controls", text: "Tune quality, dimensions, output format, and presets without losing aspect ratio." },
  { icon: ScanSearch, title: "Before and after", text: "Inspect compressed results with a comparison slider, zoom, and fullscreen preview." },
  { icon: Gauge, title: "Instant savings", text: "See size reduction, upload time saved, dimensions, format, and metadata at a glance." },
  { icon: Keyboard, title: "Power-user shortcuts", text: "Reset, download, undo, and recompress quickly with accessible keyboard flows." },
  { icon: WandSparkles, title: "Polished output", text: "Rename files, copy images to the clipboard, and keep recent compressions locally." }
];

export function Features() {
  return (
    <section id="features" className="section-shell">
      <SectionHeading eyebrow="Features" title="Everything image compression should feel like">
        A focused toolset for developers, designers, founders, and anyone who needs smaller images
        without surrendering their files.
      </SectionHeading>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="rounded-3xl">
            <CardContent className="p-6">
              <feature.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
