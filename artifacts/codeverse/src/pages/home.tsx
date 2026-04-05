import { LanguageProvider } from "@/context/language";
import { Header } from "@/components/ui/header";
import { Hero } from "@/components/sections/hero";
import { WordScroll } from "@/components/sections/word-scroll";
import { Features } from "@/components/sections/features";
import { Showcase } from "@/components/sections/showcase";
import { Stats } from "@/components/sections/stats";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";
import { CursorGlow } from "@/components/ui/cursor-glow";

export default function Home() {
  return (
    <LanguageProvider>
      <div className="bg-white min-h-screen text-foreground selection:bg-primary/30 selection:text-primary">
        <CursorGlow />
        <Header />
        <main className="pt-14">
          <Hero />
          <WordScroll />
          <Features />
          <Showcase />
          <Stats />
          <HowItWorks />
          <Testimonials />
          <CTA />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
