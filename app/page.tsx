import { CallSection } from "@/components/call-section";
import { FindProvidersSection } from "@/components/find-providers-section";
import { HeroSection } from "@/components/hero-section";
import { MobileNavBar } from "@/components/mobile-header";
import { ProviderLogos } from "@/components/provider-logos";
import { TrustBanner } from "@/components/trust-banner";
import { SiteHeader } from "@/components/site-header";
import { WhyChooseSection } from "@/components/why-choose-section";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="bg-background lg:hidden">
        <TrustBanner />
      </div>
      <MobileNavBar />
      <main>
        <HeroSection />
        <ProviderLogos />
        <WhyChooseSection />
        <FindProvidersSection />
        <CallSection />
      </main>
    </div>
  );
}
