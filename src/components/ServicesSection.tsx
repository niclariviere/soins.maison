import React, { useEffect, useRef, useState } from 'react';

const ServicesSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const services = [
    {
      icon: '🛁',
      title: 'Toilette partielle ou bain apaisant',
      description: 'Hygiène douce et respectueuse dans le confort de votre foyer'
    },
    {
      icon: '🚶‍♀️',
      title: 'Programme de marche et mobilité',
      description: 'Accompagnement pour maintenir votre autonomie physique'
    },
    {
      icon: '🏠',
      title: 'Petits ménages et organisation',
      description: 'Maintenir un espace qui respire la paix et la sérénité'
    },
    {
      icon: '🍽️',
      title: 'Collations nourrissantes',
      description: 'Préparation de repas légers et nutritifs'
    },
    {
      icon: '🚗',
      title: 'Aide aux déplacements',
      description: 'Transport sécurisé avec porto-lift si nécessaire'
    },
    {
      icon: '💝',
      title: 'Compagnie bienveillante',
      description: 'Présence chaleureuse qui encourage la joie de vivre'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setActiveService((prev) => (prev + 1) % services.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isVisible, services.length]);

  const scrollToNext = () => {
    const nextSection = document.getElementById('contact');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} id="services" className="min-h-screen relative flex items-center bg-gradient-to-br from-teal-50 to-cream py-20">
      {/* Blooming vine background */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute top-0 left-0 w-full h-full opacity-10" viewBox="0 0 800 600">
          <path
            d="M0 300 Q200 250 400 300 Q600 350 800 300"
            fill="none"
            stroke="#A8D5BA"
            strokeWidth="4"
            className={`transition-all duration-2000 ${isVisible ? 'stroke-dasharray-0' : 'stroke-dasharray-1000'}`}
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          <img
            src="https://d64gsuwffb70l.cloudfront.net/68d7aaadf94417394181352f_1758964460484_966f85b5.webp"
            alt="Aîné joyeux et actif dans son havre domestique avec Stefanie en soutien"
            className="w-full rounded-2xl shadow-2xl"
            loading="lazy"
          />
          
          {/* Full bloom vine decoration */}
          <svg className="absolute -top-10 -right-10 w-48 h-48 text-teal-400 opacity-30" viewBox="0 0 200 200">
            <path
              d="M50 150 Q100 100 150 50"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />
            {[...Array(8)].map((_, i) => (
              <circle
                key={i}
                cx={50 + i * 12.5}
                cy={150 - i * 12.5}
                r="3"
                fill="#F8C8DC"
                className="animate-pulse"
                style={{ animationDelay: `${i * 200}ms` }}
              />
            ))}
          </svg>
        </div>

        <div className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Le Havre <span className="text-coral-500">Retrouvé</span>
          </h2>
          
          <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
            <p>
              Dans ce cocon à domicile, sans subventions qui brident la tendresse, vous choisissez la compassion qui excède les standards. 
              Un lien du cœur qui guérit l'âme.
            </p>
            <p className="text-teal-700 font-semibold">
              Plus de solitude – juste une présence qui encourage la joie d'ici et maintenant. 
              Vous, héros de votre histoire, entouré d'une gardienne qui voit en vous une vie précieuse.
            </p>
          </div>

          {/* Animated service cards */}
          <div className="space-y-3">
            {services.map((service, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg transition-all duration-500 cursor-pointer ${
                  index === activeService
                    ? 'bg-teal-100 border-2 border-teal-300 shadow-lg transform scale-105'
                    : 'bg-white/70 border-2 border-transparent hover:bg-teal-50'
                }`}
                onClick={() => setActiveService(index)}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    index === activeService ? 'bg-teal-200' : 'bg-gray-100'
                  }`}>
                    <span className="text-2xl">{service.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{service.title}</h4>
                    <p className="text-gray-600 text-sm">{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={scrollToNext}
            className="inline-flex items-center px-8 py-4 bg-coral-500 text-white rounded-full hover:bg-coral-600 transition-colors text-lg font-medium shadow-lg hover:shadow-xl"
          >
            Prêt à écrire la suite ?
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;