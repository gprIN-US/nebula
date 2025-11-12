import Hero from "@/components/hero"
import Features from "@/components/features"
import HowItWorks from "@/components/how-it-works"
import Testimonials from "@/components/testimonials"
import Pricing from "@/components/pricing"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"
import ParallaxTransition from "@/components/parallax-transition"
import StatsCounter from "@/components/stats-counter"
import CTA from "@/components/cta"
import FAQ from "@/components/faq"
import ScrollProgress from "@/components/scroll-progress"
import Navbar from "@/components/navbar"

export default function Page() {
  return (
    <main className="relative min-h-screen">
      <ScrollProgress />

      <Navbar />

      <div className="relative z-10">
        <Hero />

        <ParallaxTransition variant="diagonal" />

        <Features />

        <StatsCounter />

        <ParallaxTransition variant="wave" />

        <HowItWorks />

        <ParallaxTransition variant="curtain" />

        <div id="demo-video">
          <Testimonials />
        </div>

        <Pricing />

        <CTA />

        <FAQ />

        <Footer />
        <ScrollToTop />
      </div>
    </main>
  )
}
