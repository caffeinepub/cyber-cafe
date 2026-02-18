import React from 'react';
import { SiteLayout } from './components/site/SiteLayout';
import { SiteHeader } from './components/site/SiteHeader';
import { SiteFooter } from './components/site/SiteFooter';
import { HeroSection } from './components/site/sections/HeroSection';
import { AboutSection } from './components/site/sections/AboutSection';
import { ServicesSection } from './components/site/sections/ServicesSection';
import { PricingSection } from './components/site/sections/PricingSection';
import { GallerySection } from './components/site/sections/GallerySection';
import { ContactSection } from './components/site/sections/ContactSection';

function App() {
  return (
    <SiteLayout>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PricingSection />
        <GallerySection />
        <ContactSection />
      </main>
      <SiteFooter />
    </SiteLayout>
  );
}

export default App;
