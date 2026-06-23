import { CheckCircle2 } from "lucide-react";

import { SectionHeading } from "@/components/landing/section-heading";

const benefits = [
  "Ship lighter landing pages and portfolio assets.",
  "Prepare files for forms, CMS tools, and app stores.",
  "Avoid uploading sensitive work-in-progress images.",
  "Keep a local record of recent compression wins.",
  "Control final filenames and image formats.",
  "Use it comfortably on mobile, tablet, and desktop."
];

export function Benefits() {
  return (
    <section className="section-shell">
      <SectionHeading eyebrow="Benefits" title="Built for the last mile before publishing">
        PixelShrink removes the friction between a polished image and a production-ready asset.
      </SectionHeading>
      <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
        {benefits.map((benefit) => (
          <div key={benefit} className="flex items-start gap-3 rounded-2xl border bg-card/70 p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
            <p className="text-sm font-medium">{benefit}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
