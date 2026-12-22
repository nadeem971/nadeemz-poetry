import { useEffect } from 'react';
import { HeroSection } from '../components/HeroSection';
import { ThemeSwitcherBar } from '../components/ThemeSwitcherBar';
import { CollectionsSection } from '../components/CollectionsSection';
import { FeaturedPoemSection } from '../components/FeaturedPoemSection';
import { FragmentsSection } from '../components/FragmentsSection';
import { AboutSection } from '../components/AboutSection';
import { ContactSection } from '../components/ContactSection';
import { SITE_BRAND } from '../data/siteContent';

export function HomePage() {
  useEffect(() => {
    document.title = `${SITE_BRAND.name} — ${SITE_BRAND.tagline}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        `${SITE_BRAND.name} — A world of unwritten emotions. ${SITE_BRAND.secondaryTagline}`
      );
    }
  }, []);

  return (
    <main>
      <HeroSection />
      <ThemeSwitcherBar />
      <CollectionsSection />
      <FeaturedPoemSection />
      <FragmentsSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
