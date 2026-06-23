import { SectionHeading } from "@/components/landing/section-heading";

const steps = [
  ["Add an image", "Drop, browse, or paste a PNG, JPEG, WEBP, or AVIF file."],
  ["Choose the output", "Pick a preset or adjust quality, dimensions, and format manually."],
  ["Download privately", "Compression happens in memory and your optimized file stays local."]
];

export function HowItWorks() {
  return (
    <section className="section-shell">
      <SectionHeading eyebrow="Workflow" title="Three steps, no server roundtrip">
        PixelShrink is designed for the moment when you need the image smaller now and you do not
        want another upload queue in the way.
      </SectionHeading>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {steps.map(([title, text], index) => (
          <div key={title} className="rounded-[1.75rem] border bg-card/70 p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              {index + 1}
            </div>
            <h3 className="mt-6 text-xl font-semibold">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
