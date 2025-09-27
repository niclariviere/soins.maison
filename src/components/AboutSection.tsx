import React, { useEffect, useRef, useState } from 'react';

const AboutSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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

  const scrollToNext = () => {
    const nextSection = document.getElementById('transformation');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} id="apropos" className="min-h-screen relative flex items-center bg-gradient-to-br from-teal-50 to-cream py-20">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-10 w-8 h-8 bg-coral-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/3 left-16 w-5 h-5 bg-teal-300 rounded-full opacity-40 animate-bounce delay-500"></div>
      </div>

      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          <img
            src="https://d64gsuwffb70l.cloudfront.net/68d7aaadf94417394181352f_1758964458900_7b9ece68.webp"
            alt="Portrait aquarelle de Stefanie Moreau, gardienne du cœur"
            className="w-full rounded-2xl shadow-2xl"
            loading="lazy"
          />
          
          {/* Decorative vine growing around image */}
          <svg className="absolute -top-6 -right-6 w-32 h-32 text-teal-400 opacity-50" viewBox="0 0 120 120">
            <path
              d="M20 100 Q40 80 60 60 Q80 40 100 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={`transition-all duration-2000 ${isVisible ? 'stroke-dasharray-0' : 'stroke-dasharray-200'}`}
            />
            <circle cx="60" cy="60" r="3" fill="#F8C8DC" className="animate-pulse delay-1000" />
            <circle cx="80" cy="40" r="2" fill="#F8C8DC" className="animate-pulse delay-1500" />
          </svg>
        </div>

        <div className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            La Gardienne du <span className="text-coral-500">Cœur S'Éveille</span>
          </h2>
          
          <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
            <p>
              Moi, <strong className="text-teal-700">Stefanie Moreau</strong>, préposée aux bénéficiaires diplômée depuis plus de 10 ans. 
              Ce n'est pas un métier, c'est ma mission de vie, née d'un adieu tendre à un être cher de ma famille.
            </p>
            <p>
              Porteuse d'un élan authentique, j'offre des soins qui touchent l'âme : hygiène douce comme un câlin, 
              aide à la mobilité comme une main tendue, un brin de ménage pour que votre espace respire la paix.
            </p>
            <p className="text-coral-600 font-semibold">
              Pas de protocoles froids – juste du cœur, pur et simple, adapté à Grand-Mère, Shawinigan et Trois-Rivières.
            </p>
          </div>

          {/* Service bubbles */}
          <div className="flex flex-wrap gap-4 mt-8">
            {[
              { icon: '🛁', label: 'Hygiène douce' },
              { icon: '🚶‍♀️', label: 'Mobilité' },
              { icon: '🏠', label: 'Ménage léger' },
              { icon: '☕', label: 'Compagnie' }
            ].map(({ icon, label }, index) => (
              <div
                key={label}
                className={`flex items-center space-x-2 bg-teal-100 px-4 py-2 rounded-full text-teal-700 transition-all duration-500 delay-${index * 200}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <span className="text-xl">{icon}</span>
                <span className="font-medium">{label}</span>
              </div>
            ))}
          </div>

          <button
            onClick={scrollToNext}
            className="inline-flex items-center px-6 py-3 bg-coral-500 text-white rounded-full hover:bg-coral-600 transition-colors font-medium shadow-lg"
          >
            Et si on tissait ensemble...
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;