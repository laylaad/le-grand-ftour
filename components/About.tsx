
import React from 'react';
import { FadeIn } from './FadeIn';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-48 bg-luxuryBlack overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-start">
          <FadeIn className="sticky top-32">
            <h2 className="text-luxuryGold tracking-[0.3em] uppercase text-[10px] font-bold mb-6">Notre Héritage</h2>
            <h3 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-8">
              Une Symphonie <br />
              <span className="text-luxuryGold italic">d'Excellence</span>
            </h3>
            <div className="w-24 h-[1px] bg-luxuryGold/30"></div>
          </FadeIn>
          
          <FadeIn delay={200} className="pt-4 md:pt-16">
                <div className="space-y-10 max-w-2xl">

        {/* Title */}
        <h3 className="text-luxuryGold text-sm tracking-[0.3em] uppercase font-semibold">
          À propos de l’événement
        </h3>

        {/* Main Intro */}
        <p className="text-white text-2xl md:text-3xl leading-relaxed font-serif italic font-light">
          Le Grand Ftour est une expérience d’exception célébrant l’esprit du Ramadan à travers un rassemblement prestigieux de leaders, entrepreneurs et décideurs économiques.
        </p>

        {/* Paragraph Content */}
        <div className="space-y-6 text-luxuryTextGray text-base md:text-lg leading-relaxed font-light">

          <p>
            Bien au-delà d’un simple ftour, cet événement incarne les valeurs de 
            <span className="text-luxuryGold font-medium"> leadership</span>, 
            <span className="text-luxuryGold font-medium"> innovation</span> et 
            <span className="text-luxuryGold font-medium"> excellence</span>, 
            en offrant une plateforme unique d’échanges stratégiques, de reconnaissance professionnelle et de networking de haut niveau.
          </p>

          <p>
            Chaque détail — de la gastronomie soigneusement sélectionnée à la grandeur architecturale du lieu — est pensé pour créer une atmosphère élégante et inspirante, propice aux connexions de qualité, aux opportunités durables et aux collaborations à forte valeur ajoutée.
          </p>

        </div>

      </div>

          </FadeIn>
        </div>
      </div>
    </section>
  );
};
