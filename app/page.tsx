import Hero from '@/components/landing/Hero';
import FeatureCards from '@/components/landing/FeatureCards';
import CTA from '@/components/landing/CTA';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f1117]">
      <Hero />
      <FeatureCards />
      <CTA />
    </main>
  );
}
