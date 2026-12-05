import Hero from '@/components/Hero';
import MetricsBar from '@/components/MetricsBar';
import ServicesGrid from '@/components/ServicesGrid';
import FeaturedProjects from '@/components/FeaturedProjects';
import EquipmentShowcase from '@/components/EquipmentShowcase';
import CoverageMapSection from '@/components/CoverageMapSection';
import Testimonials from '@/components/Testimonials';
import QuoteCTA from '@/components/QuoteCTA';

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <MetricsBar />
      <ServicesGrid />
      <FeaturedProjects />
      <EquipmentShowcase />
      <Testimonials />
      <CoverageMapSection />
      <QuoteCTA />
    </main>
  );
}
