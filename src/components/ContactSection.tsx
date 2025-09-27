import React, { useEffect, useRef, useState } from 'react';

interface FormData {
  nom: string;
  telephone: string;
  email: string;
  besoins: string;
  message: string;
}

const ContactSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    nom: '',
    telephone: '',
    email: '',
    besoins: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      console.log('Formulaire soumis:', formData);
      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Reset form
      setFormData({
        nom: '',
        telephone: '',
        email: '',
        besoins: '',
        message: ''
      });

      // Hide success message after 5 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section ref={sectionRef} id="contact" className="min-h-screen relative flex items-center bg-gradient-to-br from-coral-50 to-cream py-20">
      {/* Heart-shaped vine background */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-10" viewBox="0 0 400 400">
          <path
            d="M200 350 C150 300 50 200 50 150 C50 100 100 50 150 50 C175 50 200 75 200 100 C200 75 225 50 250 50 C300 50 350 100 350 150 C350 200 250 300 200 350 Z"
            fill="none"
            stroke="#A8D5BA"
            strokeWidth="4"
            className={`transition-all duration-3000 ${isVisible ? 'stroke-dasharray-0' : 'stroke-dasharray-1500'}`}
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          <img
            src="https://d64gsuwffb70l.cloudfront.net/68d7aaadf94417394181352f_1758964461277_f586dadb.webp"
            alt="Stefanie tendant la main avec invitation chaleureuse"
            className="w-full rounded-2xl shadow-2xl"
            loading="lazy"
          />
          
          {/* Contact info bubbles */}
          <div className="absolute -bottom-6 -right-6 space-y-2">
            <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg flex items-center space-x-2">
              <span className="text-teal-600">📞</span>
              <span className="font-medium text-gray-800">(819) 247-1247</span>
            </div>
            <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg flex items-center space-x-2">
              <span className="text-coral-500">✉️</span>
              <span className="font-medium text-gray-800">stefanie@soins.maison</span>
            </div>
          </div>
        </div>

        <div className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Votre Chapitre <span className="text-teal-600">Commence</span>
          </h2>
          
          <p className="prose prose-lg text-gray-700 leading-relaxed">
            Contactez-moi pour votre rencontre d'évaluation gratuite – un pas vers ce havre sur mesure en Mauricie. 
            Ensemble, on met les liens du cœur au centre. Appelez, écrivez : transformons votre foyer en symphonie de bien-être. 
            <strong className="text-coral-600"> Vous le méritez.</strong>
          </p>

          {/* Success message */}
          {showSuccess && (
            <div className="bg-teal-100 border-l-4 border-teal-500 p-4 rounded-lg animate-fade-in">
              <div className="flex items-center">
                <span className="text-2xl mr-3">💚</span>
                <div>
                  <p className="font-semibold text-teal-800">Merci pour votre confiance !</p>
                  <p className="text-teal-700 text-sm">Je vous contacterai dans les plus brefs délais.</p>
                </div>
              </div>
            </div>
          )}

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
                  Nom complet *
                </label>
                <input
                  type="text"
                  id="nom"
                  name="nom"
                  value={formData.nom}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors"
                  placeholder="Votre nom"
                />
              </div>
              
              <div>
                <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 mb-1">
                  Téléphone *
                </label>
                <input
                  type="tel"
                  id="telephone"
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors"
                  placeholder="(819) 000-0000"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Courriel
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors"
                placeholder="votre@courriel.com"
              />
            </div>

            <div>
              <label htmlFor="besoins" className="block text-sm font-medium text-gray-700 mb-1">
                Besoins principaux
              </label>
              <select
                id="besoins"
                name="besoins"
                value={formData.besoins}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors"
              >
                <option value="">Sélectionnez vos besoins</option>
                <option value="hygiène">Aide à l'hygiène</option>
                <option value="mobilité">Aide à la mobilité</option>
                <option value="ménage">Ménage léger</option>
                <option value="compagnie">Compagnie</option>
                <option value="transport">Transport</option>
                <option value="multiple">Plusieurs services</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors resize-none"
                placeholder="Parlez-moi de votre situation et de vos attentes..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:bg-gray-400 transition-colors text-lg font-medium shadow-lg hover:shadow-xl disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Envoi en cours...
                </>
              ) : (
                'Commencer mon chapitre'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;