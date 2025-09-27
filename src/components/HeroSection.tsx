import React, { useEffect, useState } from 'react';

const HeroSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById('apropos');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="accueil" className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-cream to-teal-50 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-4 h-4 bg-teal-300 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-coral-300 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-teal-400 rounded-full opacity-40 animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className={`space-y-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
            L'Appel du <span className="text-teal-600">Foyer Oublié</span>
          </h1>
          
          <div className="prose prose-lg text-gray-700 leading-relaxed">
            <p>
              Imaginez : vous, dans votre maison chérie en Mauricie, entouré de souvenirs qui chuchotent des rires d'antan. 
              Mais les jours s'allongent, et les soins d'ailleurs – ces routines froides, ces regards pressés des institutions – 
              volent la chaleur de votre nid.
            </p>
            <p>
              Vous méritez plus qu'un service subventionné : un cocon où le cœur bat au rythme de la vie. 
              Et si votre foyer redevenait un havre de joie, tissé de liens vrais ?
            </p>
            <p className="text-teal-700 font-semibold text-xl">
              Bienvenue chez Soins.Maison.
            </p>
          </div>

          <button
            onClick={scrollToNext}
            className="inline-flex items-center px-8 py-4 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition-colors text-lg font-medium shadow-lg hover:shadow-xl"
          >
            Découvrez mon histoire
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>

        <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          <img
            src="https://d64gsuwffb70l.cloudfront.net/68d7aaadf94417394181352f_1758964458080_09afb964.webp"
            alt="Aîné dans foyer pluvieux québécois, vigne naissante"
            className="w-full rounded-2xl shadow-2xl"
            loading="eager"
          />
          
          {/* Decorative vine SVG */}
          <svg className="absolute -bottom-4 -left-4 w-24 h-24 text-teal-400 opacity-60" viewBox="0 0 100 100">
            <path
              d="M10 90 Q30 70 50 50 Q70 30 90 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="animate-pulse"
            />
            <circle cx="50" cy="50" r="4" fill="currentColor" className="animate-ping" />
          </svg>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button onClick={scrollToNext} className="text-teal-600 hover:text-teal-700">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default HeroSection;