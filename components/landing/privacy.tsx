import { LockKeyhole, ShieldCheck, WifiOff } from "lucide-react";

import { SectionHeading } from "@/components/landing/section-heading";

export function Privacy() {
  return (
    <section id="privacy" className="section-shell">
      <div className="grid items-center gap-10 rounded-[2rem] border bg-card/70 p-6 shadow-lift md:grid-cols-[0.9fr_1.1fr] md:p-10">
        <div>
          <SectionHeading eyebrow="Privacy" title="Your images never leave the browser">
            PixelShrink uses the Canvas API locally. There are no API routes, no backend uploads, and
            no hidden image storage.
          </SectionHeading>
        </div>
        <div className="grid gap-4">
          {[
            [WifiOff, "No network upload", "Files are decoded and encoded directly on your device."],
            [ShieldCheck, "Client-only history", "Recent compression records store only local stats in your browser."],
            [LockKeyhole, "Private by design", "You can compress sensitive screenshots, mockups, and documents with confidence."]
          ].map(([Icon, title, text]) => (
            <div key={String(title)} className="rounded-3xl border bg-background/70 p-5">
              <Icon className="h-5 w-5 text-success" />
              <h3 className="mt-3 font-semibold">{String(title)}</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{String(text)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
