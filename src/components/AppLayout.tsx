import React, { useEffect } from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import TransformationSection from './TransformationSection';
import ServicesSection from './ServicesSection';
import ContactSection from './ContactSection';
import Footer from './Footer';

const AppLayout: React.FC = () => {
  useEffect(() => {
    // Add Google Fonts
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600;700&family=Great+Vibes&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    // Set document title and meta
    document.title = 'Soins.Maison - Liens du Cœur à Domicile en Mauricie';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Soins à domicile chaleureux en Mauricie avec Stefanie Moreau. Services personnalisés pour aînés à Grand-Mère, Shawinigan et Trois-Rivières.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <TransformationSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
