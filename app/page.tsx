// app/page.tsx
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import About from '@/components/About';
import Services from '@/components/Services';

// Import data files to determine which components to render
import { heroData } from '@/data/heroData';
import { aboutData } from '@/data/aboutData';
import { servicesData } from '@/data/servicesData';

export default function HomePage() {
  const sections = [];
  if (heroData?.title) {
    sections.push('hero');
  }
  if (aboutData?.title) {
    sections.push('about');
  }
  if (servicesData?.title) {
    sections.push('services');
  }

  return (
    <div className="bg-gray-950">
      <Navbar sections={sections} />
      {heroData?.title && <Hero />}
      {aboutData?.title && <About />}
      {servicesData?.title && <Services />}
    </div>
  );
}
