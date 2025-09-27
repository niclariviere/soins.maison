import React, { useEffect, useRef, useState } from 'react';

const TransformationSection: React.FC = () => {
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
    const nextSection = document.getElementById('services');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} id="transformation" className="min-h-screen relative flex items-center bg-gradient-to-br from-cream to-coral-50 py-20">
      {/* Floating hearts animation */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i * 0.5}s`
            }}
          >
            <svg className="w-4 h-4 text-coral-300 opacity-30" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className={`space-y-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Le Fil Invisible <span className="text-teal-600">Se Tisse</span>
          </h2>
          
          <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
            <p>
              Au fil des jours, mon approche s'installe : un contact humain authentique, qui ravive votre présence au monde. 
              Dame de compagnie pour les confidences autour d'un thé, ateliers sur mesure pour raviver les passions oubliées.
            </p>
            <p>
              Pas de hâte institutionnelle – du temps pour rire, pour partager un regard qui dit 
              <em className="text-coral-600 font-semibold"> "je suis là, vraiment"</em>.
            </p>
            <p className="text-teal-700 font-semibold text-xl">
              Votre bien-être fleurit, la quiétude s'installe, et la joie de vivre ? 
              Elle revient, comme un soleil après la pluie québécoise.
            </p>
          </div>

          {/* Interactive elements */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-white/70 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">☕</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Confidences autour d'un thé</h4>
                <p className="text-gray-600 text-sm">Moments de partage authentique</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 p-4 bg-white/70 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-coral-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🎨</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Ateliers sur mesure</h4>
                <p className="text-gray-600 text-sm">Raviver les passions oubliées</p>
              </div>
            </div>
          </div>

          <button
            onClick={scrollToNext}
            className="inline-flex items-center px-6 py-3 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition-colors font-medium shadow-lg"
          >
            Imaginez les jours à venir...
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          <img
            src="https://d64gsuwffb70l.cloudfront.net/68d7aaadf94417394181352f_1758964459740_6338d3a7.webp"
            alt="Scène intime de transformation avec Stefanie et aîné partageant un moment de joie"
            className="w-full rounded-2xl shadow-2xl"
            loading="lazy"
          />
          
          {/* Connecting vine SVG */}
          <svg className="absolute -bottom-8 -left-8 w-40 h-40 text-teal-400 opacity-40" viewBox="0 0 160 160">
            <path
              d="M20 140 Q60 120 80 80 Q100 40 140 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className={`transition-all duration-3000 ${isVisible ? 'stroke-dasharray-0' : 'stroke-dasharray-300'}`}
            />
            <circle cx="80" cy="80" r="4" fill="#F8C8DC" className="animate-pulse delay-2000" />
            <circle cx="100" cy="60" r="3" fill="#F8C8DC" className="animate-pulse delay-2500" />
            <circle cx="120" cy="40" r="2" fill="#F8C8DC" className="animate-pulse delay-3000" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default TransformationSection;