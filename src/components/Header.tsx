import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['accueil', 'apropos', 'transformation', 'services', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div 
          className="text-2xl md:text-3xl font-serif text-teal-600 cursor-pointer"
          onClick={() => scrollToSection('accueil')}
          style={{ fontFamily: 'Great Vibes, cursive' }}
        >
          Soins.Maison
        </div>
        
        <ul className="hidden md:flex space-x-8">
          {[
            { id: 'accueil', label: 'Accueil' },
            { id: 'apropos', label: 'À Propos' },
            { id: 'services', label: 'Services' },
            { id: 'contact', label: 'Contact' }
          ].map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => scrollToSection(id)}
                className={`text-gray-700 hover:text-teal-600 transition-colors font-medium ${
                  activeSection === id ? 'text-teal-600 border-b-2 border-teal-600' : ''
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="md:hidden">
          <button className="text-gray-700 hover:text-teal-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;