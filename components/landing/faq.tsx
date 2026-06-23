import { SectionHeading } from "@/components/landing/section-heading";

const faqs = [
  ["Are my images uploaded?", "No. PixelShrink does all decoding, resizing, and encoding in your browser with the Canvas API."],
  ["Which image formats are supported?", "PNG, JPEG, WEBP, and AVIF are accepted. Output support depends on your browser encoder."],
  ["Does PixelShrink preserve aspect ratio?", "Yes. Scaling always keeps the original proportions and never distorts the image."],
  ["Can I use it on mobile?", "Yes. The upload zone, controls, previews, dialogs, and actions are touch-friendly and responsive."],
  ["Where are recent compressions stored?", "Only lightweight stats are kept in local storage on your device. Image files are not persisted."]
];

export function FAQ() {
  return (
    <section id="faq" className="section-shell">
      <SectionHeading eyebrow="FAQ" title="Questions, answered plainly">
        A privacy-first compression app should be transparent about what it does and what it never does.
      </SectionHeading>
      <div className="mx-auto mt-10 max-w-3xl divide-y rounded-[1.75rem] border bg-card/70">
        {faqs.map(([question, answer]) => (
          <details key={question} className="group p-6">
            <summary className="cursor-pointer list-none font-semibold outline-none focus-visible:text-primary">
              {question}
              <span className="float-right text-primary transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
