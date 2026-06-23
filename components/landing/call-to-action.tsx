import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <section className="container pb-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-primary p-8 text-primary-foreground shadow-soft sm:p-12">
        <div className="absolute right-8 top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
        <div className="relative max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Ready</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Compress your next image before the upload dialog finishes blinking.
          </h2>
          <p className="mt-4 text-white/80">
            Private, fast, and built to feel like a professional tool instead of a throwaway utility.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="secondary" size="lg">
              <a href="#compressor">Open compressor</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
              <a href="https://digitalheroesco.com" target="_blank" rel="noreferrer">
                Built for Digital Heroes <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
