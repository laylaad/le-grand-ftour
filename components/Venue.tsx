
import React from 'react';
import { FadeIn } from './FadeIn';

export const Venue: React.FC = () => {
  return (
    <section id="venue" className="py-24 md:py-40 bg-luxuryGray relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5">
            <FadeIn>
              <h2 className="text-luxuryGold tracking-[0.3em] uppercase text-xs font-bold mb-4">Le Lieu</h2>
              <h3 className="text-4xl md:text-6xl font-serif text-white mb-8 leading-tight">
                Palais Royal <br />
                <span className="italic">Hall de Conférence</span>
              </h3>
              <p className="text-luxuryTextGray text-lg font-light leading-relaxed mb-10">
                Chef-d'œuvre de l'architecture néo-mauresque, le Hall de Conférence du Palais Royal offre une atmosphère inégalée de majesté et de confort moderne.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <svg className="w-6 h-6 text-luxuryGold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  <div>
                    <h5 className="text-white font-medium mb-1">Adresse</h5>
                    <p className="text-luxuryTextGray text-sm">Avenue des Palais Royaux, Marrakech 40000, Maroc</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <svg className="w-6 h-6 text-luxuryGold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  <div>
                    <h5 className="text-white font-medium mb-1">Contact</h5>
                    <p className="text-luxuryTextGray text-sm">concierge@legrandftour.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 h-[1px] w-full bg-gradient-to-r from-luxuryGold/50 to-transparent"></div>
            </FadeIn>
          </div>

          <div className="lg:col-span-7 h-[400px] md:h-[600px] relative">
            <FadeIn delay={300} className="h-full">
              <div className="w-full h-full rounded-sm border border-luxuryGold/20 overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108704.10875960098!2d-8.077894236024194!3d31.63416001090333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafee8d9611ef9f%3A0xe5b5f374d8e883!2sMarrakesh!5e0!3m2!1sen!2sma!4v1715000000000!5m2!1sen!2sma" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};
