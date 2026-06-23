import { ImageCompressor } from "@/components/compressor/image-compressor";
import { Benefits } from "@/components/landing/benefits";
import { CallToAction } from "@/components/landing/call-to-action";
import { FAQ } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Navbar } from "@/components/landing/navbar";
import { Privacy } from "@/components/landing/privacy";
import { Testimonials } from "@/components/landing/testimonials";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />
      <Hero />
      <ImageCompressor />
      <Features />
      <HowItWorks />
      <Privacy />
      <Benefits />
      <Testimonials />
      <FAQ />
      <CallToAction />
      <Footer />
    </main>
  );
}
