import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    nom: '', telephone: '', email: '', besoins: '', message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      console.log('Contact form:', formData);
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({ nom: '', telephone: '', email: '', besoins: '', message: '' });
      setTimeout(() => setShowSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main className="pt-20">
        <section className="bg-gradient-to-br from-teal-50 to-coral-50 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
                  Contactez <span className="text-teal-600">Stefanie</span>
                </h1>
                <p className="text-xl text-gray-700 leading-relaxed">
                  Prenons le temps d'échanger sur vos besoins. Une évaluation gratuite vous attend.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="bg-white p-6 rounded-2xl shadow-lg">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Informations de contact</h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                          <span className="text-xl">📞</span>
                        </div>
                        <div>
                          <p className="font-semibold">Téléphone</p>
                          <a href="tel:8192471247" className="text-teal-600 hover:underline">(819) 247-1247</a>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-coral-100 rounded-full flex items-center justify-center">
                          <span className="text-xl">✉️</span>
                        </div>
                        <div>
                          <p className="font-semibold">Courriel</p>
                          <a href="mailto:stefanie@soins.maison" className="text-coral-600 hover:underline">stefanie@soins.maison</a>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                          <span className="text-xl">📍</span>
                        </div>
                        <div>
                          <p className="font-semibold">Régions desservies</p>
                          <p className="text-gray-600">Mauricie • Grand-Mère • Shawinigan • Trois-Rivières</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  {showSuccess && (
                    <div className="bg-teal-100 border-l-4 border-teal-500 p-4 rounded-lg mb-6">
                      <p className="font-semibold text-teal-800">Merci ! Je vous contacterai bientôt.</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
                        type="text" name="nom" value={formData.nom} onChange={handleChange}
                        placeholder="Nom complet *" required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                      />
                      <input
                        type="tel" name="telephone" value={formData.telephone} onChange={handleChange}
                        placeholder="Téléphone *" required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                    <input
                      type="email" name="email" value={formData.email} onChange={handleChange}
                      placeholder="Courriel"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    />
                    <select
                      name="besoins" value={formData.besoins} onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="">Besoins principaux</option>
                      <option value="hygiène">Aide à l'hygiène</option>
                      <option value="mobilité">Aide à la mobilité</option>
                      <option value="compagnie">Compagnie</option>
                      <option value="multiple">Plusieurs services</option>
                    </select>
                    <textarea
                      name="message" value={formData.message} onChange={handleChange}
                      placeholder="Votre message..." rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    />
                    <button
                      type="submit" disabled={isSubmitting}
                      className="w-full px-8 py-4 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:bg-gray-400 transition-colors font-medium"
                    >
                      {isSubmitting ? 'Envoi...' : 'Envoyer le message'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;