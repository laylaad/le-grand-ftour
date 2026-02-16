
import React, { useState } from 'react';
import { FadeIn } from './FadeIn';

export const Registration: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    position: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <section id="register" className="py-24 md:py-40 bg-luxuryBlack relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-luxuryGold/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-luxuryGold/5 rounded-full blur-3xl"></div>

      <div className="max-w-2xl mx-auto px-6 relative z-10">
        <FadeIn className="text-center mb-16">
          <h2 className="text-luxuryGold tracking-[0.3em] uppercase text-xs font-bold mb-4">Demande d'Accès</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white mb-6">Réservez Votre Invitation</h3>
          <p className="text-luxuryTextGray font-light">
            En raison de la nature exclusive de cet événement, l'accès se fait uniquement sur invitation. 
            Veuillez soumettre vos coordonnées pour examen par notre comité.
          </p>
        </FadeIn>

        {isSubmitted ? (
          <FadeIn className="bg-luxuryGray p-12 border border-luxuryGold/30 text-center">
            <div className="w-16 h-16 bg-luxuryGold rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-luxuryBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
            </div>
            <h4 className="text-2xl font-serif text-white mb-4">Candidature Reçue</h4>
            <p className="text-luxuryTextGray mb-8">
              Merci de votre intérêt pour Le Grand Ftour 2026. Notre équipe de conciergerie 
              étudiera votre demande et vous contactera sous 48 heures.
            </p>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="text-luxuryGold tracking-widest text-xs font-bold uppercase hover:text-white transition-colors"
            >
              Retour au site
            </button>
          </FadeIn>
        ) : (
          <FadeIn className="bg-luxuryGray p-8 md:p-12 border border-white/5 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="group">
                <label className="block text-[10px] tracking-ultra-widest text-luxuryGold uppercase mb-2 font-bold transition-all group-focus-within:text-white">
                  Nom Complet
                </label>
                <input
                  type="text"
                  required
                  placeholder="ex. Alexander Vance"
                  className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-luxuryGold transition-all duration-300 font-light"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="group">
                <label className="block text-[10px] tracking-ultra-widest text-luxuryGold uppercase mb-2 font-bold transition-all group-focus-within:text-white">
                  Email Professionnel
                </label>
                <input
                  type="email"
                  required
                  placeholder="nom@entreprise.com"
                  className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-luxuryGold transition-all duration-300 font-light"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group">
                  <label className="block text-[10px] tracking-ultra-widest text-luxuryGold uppercase mb-2 font-bold transition-all group-focus-within:text-white">
                    Entreprise
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nom de la société"
                    className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-luxuryGold transition-all duration-300 font-light"
                    value={formData.company}
                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
                <div className="group">
                  <label className="block text-[10px] tracking-ultra-widest text-luxuryGold uppercase mb-2 font-bold transition-all group-focus-within:text-white">
                    Poste
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ex. Directeur Général"
                    className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-luxuryGold transition-all duration-300 font-light"
                    value={formData.position}
                    onChange={e => setFormData({ ...formData, position: e.target.value })}
                  />
                </div>
              </div>

              <div className="pt-8">
                <button
                  type="submit"
                  className="w-full py-5 bg-luxuryGold text-luxuryBlack font-bold text-sm tracking-ultra-widest uppercase hover:bg-luxuryGoldHover transition-all duration-300 shadow-xl shadow-luxuryGold/10"
                >
                  Envoyer ma demande d'invitation
                </button>
                <p className="text-[10px] text-center text-luxuryTextGray/40 mt-6 tracking-widest italic">
                  Politique de confidentialité : Vos données sont traitées avec le plus haut niveau de confidentialité.
                </p>
              </div>
            </form>
          </FadeIn>
        )}
      </div>
    </section>
  );
};
