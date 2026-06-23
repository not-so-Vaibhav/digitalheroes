"use client";

import { motion } from "framer-motion";
import { ArrowDown, Image as ImageIcon, Lock, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative isolate pt-28 sm:pt-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(96,165,250,0.28),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(37,99,235,0.16),transparent_30%)]" />
      <div className="container grid min-h-[720px] items-center gap-12 py-16 lg:grid-cols-[1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <div className="inline-flex items-center gap-2 rounded-full border bg-card/70 px-3 py-1 text-sm text-muted-foreground shadow-sm backdrop-blur">
            <Lock className="h-4 w-4 text-success" />
            100% client-side. No uploads. No accounts.
          </div>
          <h1 className="mt-7 max-w-4xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Compress images instantly.
            <span className="block text-primary">Keep every pixel private.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            PixelShrink turns heavyweight images into upload-ready assets right in your browser, with
            precise quality controls, previews, and zero server transfer.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#compressor">
                Start compressing <ArrowDown className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://digitalheroesco.com" target="_blank" rel="noreferrer">
                Built for Digital Heroes
              </a>
            </Button>
          </div>
          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 text-sm">
            {[
              ["24 MB", "max file size"],
              ["4", "image formats"],
              ["0", "server uploads"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border bg-card/60 p-4 backdrop-blur">
                <dt className="text-2xl font-semibold">{value}</dt>
                <dd className="mt-1 text-muted-foreground">{label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.12, duration: 0.6 }}
          className="relative"
          aria-hidden="true"
        >
          <div className="absolute -left-8 top-10 h-24 w-24 rounded-[2rem] bg-primary/10 blur-xl" />
          <div className="surface relative mx-auto max-w-xl rounded-[2rem] p-5">
            <div className="rounded-[1.5rem] border bg-background/70 p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-primary p-3 text-primary-foreground">
                    <ImageIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">hero-shot.png</p>
                    <p className="text-sm text-muted-foreground">3840 x 2160</p>
                  </div>
                </div>
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div className="mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                <PreviewTile label="Original" size="8.4 MB" muted />
                <div className="h-px w-12 bg-gradient-to-r from-transparent via-primary to-transparent" />
                <PreviewTile label="Compressed" size="1.6 MB" />
              </div>
              <div className="mt-8 rounded-2xl bg-muted p-2">
                <motion.div
                  className="h-3 rounded-full bg-gradient-to-r from-primary to-accent"
                  initial={{ width: "28%" }}
                  animate={{ width: ["28%", "72%", "84%"] }}
                  transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.3 }}
                />
              </div>
              <p className="mt-4 text-center text-sm font-medium text-success">81% smaller, still crisp</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PreviewTile({ label, size, muted = false }: { label: string; size: string; muted?: boolean }) {
  return (
    <div className="rounded-[1.5rem] border bg-card p-4 text-center shadow-sm">
      <div className={muted ? "h-28 rounded-2xl bg-muted" : "h-28 rounded-2xl bg-gradient-to-br from-primary to-accent"} />
      <p className="mt-4 text-sm text-muted-foreground">{label}</p>
      <p className="text-2xl font-semibold">{size}</p>
    </div>
  );
}
