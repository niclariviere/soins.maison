import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="md:col-span-2">
            <h3 
              className="text-3xl font-serif mb-4 text-teal-300 cursor-pointer"
              onClick={scrollToTop}
              style={{ fontFamily: 'Great Vibes, cursive' }}
            >
              Soins.Maison
            </h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Des soins à domicile qui touchent l'âme, centrés sur les liens du cœur. 
              Stefanie Moreau, votre gardienne bienveillante en Mauricie.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-teal-300">📞</span>
                <a href="tel:8192471247" className="hover:text-teal-300 transition-colors">
                  (819) 247-1247
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-coral-300">Nos Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-white transition-colors cursor-pointer">Aide à l'hygiène</li>
              <li className="hover:text-white transition-colors cursor-pointer">Mobilité et transport</li>
              <li className="hover:text-white transition-colors cursor-pointer">Ménage léger</li>
              <li className="hover:text-white transition-colors cursor-pointer">Compagnie</li>
              <li className="hover:text-white transition-colors cursor-pointer">Ateliers sur mesure</li>
            </ul>
          </div>

          {/* Contact and regions */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-coral-300">Nous Joindre</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center space-x-2">
                <span className="text-coral-300">✉️</span>
                <a 
                  href="mailto:stefanie@soins.maison" 
                  className="hover:text-white transition-colors"
                >
                  stefanie@soins.maison
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-coral-300">🌐</span>
                <span>www.soins.maison</span>
              </div>
              <div className="mt-4">
                <h5 className="font-medium text-white mb-2">Régions desservies :</h5>
                <ul className="text-sm space-y-1">
                  <li>• Grand-Mère</li>
                  <li>• Shawinigan</li>
                  <li>• Trois-Rivières</li>
                  <li>• Mauricie</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Soins.Maison - Liens du Cœur. Tous droits réservés.
          </p>
          
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button 
              onClick={scrollToTop}
              className="text-gray-400 hover:text-teal-300 transition-colors text-sm"
            >
              Retour en haut
            </button>
            <span className="text-gray-400 text-sm">Confidentialité</span>
            <span className="text-gray-400 text-sm">Conditions</span>
          </div>
        </div>

        {/* Decorative element */}
        <div className="flex justify-center mt-8">
          <svg className="w-16 h-8 text-teal-400 opacity-30" viewBox="0 0 64 32">
            <path
              d="M8 24 Q16 16 24 20 Q32 24 40 16 Q48 8 56 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="32" cy="18" r="2" fill="currentColor" />
          </svg>
        </div>
      </div>
    </footer>
  );
};

export default Footer;