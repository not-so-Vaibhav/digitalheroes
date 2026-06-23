import { SectionHeading } from "@/components/landing/section-heading";

const testimonials = [
  {
    quote: "PixelShrink feels like the compression tool I always wanted inside my browser. Fast, calm, and private.",
    name: "Maya Srinivasan",
    role: "Product Designer, Northstar Labs"
  },
  {
    quote: "The before-after preview and filename controls saved our launch checklist from becoming messy.",
    name: "Ethan Cole",
    role: "Frontend Lead, Atlas Works"
  },
  {
    quote: "I use it for client screenshots because there is no upload step. That trust detail matters.",
    name: "Nora Williams",
    role: "Founder, Signal Desk"
  }
];

export function Testimonials() {
  return (
    <section className="section-shell">
      <SectionHeading eyebrow="Testimonials" title="Loved by people who care about the details">
        Fictional teams, realistic workflows: lighter images, fewer privacy questions, cleaner handoffs.
      </SectionHeading>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {testimonials.map((item) => (
          <figure key={item.name} className="rounded-[1.75rem] border bg-card/70 p-6 shadow-sm">
            <blockquote className="text-sm leading-7 text-muted-foreground">&ldquo;{item.quote}&rdquo;</blockquote>
            <figcaption className="mt-6">
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-muted-foreground">{item.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
