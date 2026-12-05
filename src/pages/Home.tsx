import SEO from '@/components/ui/SEO';
import Hero from '@/components/sections/Hero';
import AboutPreview from '@/components/sections/AboutPreview';
import ServicesPreview from '@/components/sections/ServicesPreview';
import PortfolioPreview from '@/components/sections/PortfolioPreview';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import ContactCTA from '@/components/sections/ContactCTA';

export default function Home() {
  return (
    <>
      <SEO
        title="Home"
        description="QF Media is a professional media production company in Cambodia offering livestream production, videography, photography, studio rental, podcast & audio, and graphic design."
      />
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <PortfolioPreview />
      <WhyChooseUs />
      <ContactCTA />
    </>
  );
}
