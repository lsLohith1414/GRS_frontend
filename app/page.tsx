import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"

export default function Page() {
  return (
    <div className="min-h-screen bg-[radial-gradient(oklch(0.88_0.005_240)_1px,transparent_1px)] [background-size:22px_22px]">
      <SiteHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
      </main>
    </div>
  )
}
