import Hero from '@/components/Hero';
import BrandIntro from '@/components/BrandIntro';
import SignatureServices from '@/components/SignatureServices';
import ProcessSection from '@/components/ProcessSection';
import FeaturedProjects from '@/components/FeaturedProjects';
import WhyChooseUs from '@/components/WhyChooseUs';
import ClientExperience from '@/components/ClientExperience';
import CTASection from '@/components/CTASection';

export default function Home() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <SignatureServices />
      <ProcessSection />
      <FeaturedProjects />
      <WhyChooseUs />
      <ClientExperience />
      <CTASection />
      {/* Footer — pending */}
    </>
  );
}
