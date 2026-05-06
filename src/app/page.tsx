import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { MockupSection } from '@/components/mockup-section';
import { HowItWorks } from '@/components/how-it-works';
import { FeaturesSection } from '@/components/features-section';
import { PricingSection } from '@/components/pricing-section';
import { FAQSection } from '@/components/faq-section';
import { CTASection } from '@/components/cta-section';
import { Footer } from '@/components/footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <MockupSection />
        <HowItWorks />
        <FeaturesSection />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
