import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-card/40">
      <div className="container grid gap-8 py-10 md:grid-cols-[1fr_auto]">
        <div>
          <Link href="/" className="text-lg font-bold">
            Pixel<span className="text-primary">Shrink</span>
          </Link>
          <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">
            Privacy Notice: PixelShrink compresses images locally in your browser. It does not upload,
            store, or transmit your selected files.
          </p>
        </div>
        <div className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2 md:text-right">
          <p><span className="font-semibold text-foreground">Developer</span> Vaibhav Bariyar</p>
          <p><span className="font-semibold text-foreground">Email</span> vaibhavbariyar178@gmail.com</p>
          <a className="hover:text-foreground" href="https://github.com/not-so-Vaibhav" target="_blank" rel="noreferrer">GitHub</a>
          <a className="hover:text-foreground" href="https://www.linkedin.com/in/vaibhav-bariyar/" target="_blank" rel="noreferrer">LinkedIn</a>
          <Link className="hover:text-foreground" href="/" aria-label="Portfolio link placeholder">Portfolio</Link>
          <p>Copyright © {new Date().getFullYear()} PixelShrink</p>
        </div>
      </div>
    </footer>
  );
}
