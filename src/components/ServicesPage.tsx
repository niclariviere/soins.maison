import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';

const ServicesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('tous');

  const services = [
    {
      category: 'hygiène',
      icon: '🛁',
      title: 'Aide à l\'hygiène personnelle',
      description: 'Toilette partielle ou complète, bain apaisant, soins des cheveux et des ongles',
      details: ['Respect de l\'intimité', 'Produits doux et naturels', 'Adaptation aux préférences']
    },
    {
      category: 'mobilité',
      icon: '🚶‍♀️',
      title: 'Aide à la mobilité',
      description: 'Accompagnement pour les déplacements, exercices de maintien',
      details: ['Prévention des chutes', 'Exercices adaptés', 'Utilisation d\'équipements spécialisés']
    },
    {
      category: 'ménage',
      icon: '🏠',
      title: 'Entretien ménager léger',
      description: 'Maintien d\'un environnement propre et sécuritaire',
      details: ['Nettoyage des surfaces', 'Organisation des espaces', 'Entretien des vêtements']
    },
    {
      category: 'compagnie',
      icon: '☕',
      title: 'Compagnie et soutien',
      description: 'Présence bienveillante, conversations, activités partagées',
      details: ['Écoute active', 'Jeux et loisirs', 'Sorties accompagnées']
    },
    {
      category: 'transport',
      icon: '🚗',
      title: 'Transport et accompagnement',
      description: 'Déplacements sécurisés pour rendez-vous médicaux et activités',
      details: ['Véhicule adapté', 'Porto-lift disponible', 'Accompagnement personnalisé']
    },
    {
      category: 'nutrition',
      icon: '🍽️',
      title: 'Aide nutritionnelle',
      description: 'Préparation de repas équilibrés et collations santé',
      details: ['Respect des régimes spéciaux', 'Produits frais locaux', 'Plaisir de manger ensemble']
    }
  ];

  const categories = [
    { id: 'tous', label: 'Tous les services' },
    { id: 'hygiène', label: 'Hygiène' },
    { id: 'mobilité', label: 'Mobilité' },
    { id: 'ménage', label: 'Entretien' },
    { id: 'compagnie', label: 'Compagnie' },
    { id: 'transport', label: 'Transport' },
    { id: 'nutrition', label: 'Nutrition' }
  ];

  const filteredServices = activeCategory === 'tous' 
    ? services 
    : services.filter(service => service.category === activeCategory);

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      
      <main className="pt-20">
        {/* Hero section */}
        <section className="bg-gradient-to-br from-teal-50 to-coral-50 py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
              Nos <span className="text-teal-600">Services</span>
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Des soins personnalisés qui respectent votre rythme et vos préférences, 
              dans le confort de votre foyer en Mauricie.
            </p>
          </div>
        </section>

        {/* Filter buttons */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-3 rounded-full font-medium transition-all ${
                    activeCategory === category.id
                      ? 'bg-teal-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-teal-100'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Services grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <span className="text-3xl">{service.icon}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 text-center">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-2">
                      {service.details.map((detail, i) => (
                        <li key={i} className="flex items-center text-sm text-gray-700">
                          <span className="w-2 h-2 bg-coral-400 rounded-full mr-3"></span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="px-6 pb-6">
                    <button className="w-full bg-coral-500 text-white py-3 rounded-lg hover:bg-coral-600 transition-colors font-medium">
                      En savoir plus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA section */}
        <section className="bg-gradient-to-r from-teal-600 to-coral-500 py-16 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Prêt à commencer votre parcours ?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Contactez-moi pour une évaluation gratuite et personnalisée
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:8192471247"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-teal-600 rounded-full hover:bg-gray-100 transition-colors font-medium"
              >
                <span className="mr-2">📞</span>
                (819) 247-1247
              </a>
              <a
                href="mailto:stefanie@soins.maison"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white hover:text-teal-600 transition-colors font-medium"
              >
                <span className="mr-2">✉️</span>
                stefanie@soins.maison
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ServicesPage;