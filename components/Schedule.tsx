
import React from 'react';
import { FadeIn } from './FadeIn';
import { ScheduleItem } from '../types';

const SCHEDULE: ScheduleItem[] = [
  { time: '18:00', event: 'Réception VIP', description: 'Networking au champagne et arrivées sur tapis rouge dans les jardins du palais.' },
  { time: '19:00', event: 'Discours d\'Ouverture', description: 'Mots de bienvenue par le Commissaire Royal à l\'Excellence.' },
  { time: '20:00', event: 'Dîner Exécutif', description: 'Une expérience gastronomique en 5 services fusionnant haute cuisine et traditions.' },
  { time: '21:30', event: 'Performance Exclusive', description: 'Un concert classique privé par la Symphonie de Lumière.' },
  { time: '22:30', event: 'Salon de Réseautage', description: 'Café de prestige et discours stratégiques sous les étoiles.' },
];

export const Schedule: React.FC = () => {
  return (
    <section id="schedule" className="py-24 md:py-40 bg-luxuryBlack">
      <div className="max-w-4xl mx-auto px-6">
        <FadeIn className="text-center mb-24">
          <h2 className="text-luxuryGold tracking-[0.3em] uppercase text-xs font-bold mb-4">L'Itinéraire</h2>
          <h3 className="text-4xl md:text-6xl font-serif text-white">Programme de la Soirée</h3>
        </FadeIn>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-luxuryGold/20 transform md:-translate-x-1/2"></div>

          <div className="space-y-20">
            {SCHEDULE.map((item, idx) => (
              <FadeIn key={item.time} delay={idx * 100}>
                <div className={`flex flex-col md:flex-row items-start md:items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${idx % 2 === 0 ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                    <span className="text-luxuryGold font-serif text-2xl block mb-2">{item.time}</span>
                    <h4 className="text-white text-xl font-serif mb-3 tracking-wide">{item.event}</h4>
                    <p className="text-luxuryTextGray text-sm leading-relaxed max-w-sm ml-0 md:ml-auto mr-0 md:mr-auto">
                      {item.description}
                    </p>
                  </div>
                  
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-luxuryBlack border-2 border-luxuryGold rounded-full transform -translate-x-1/2 z-10 hidden md:block">
                    <div className="w-1.5 h-1.5 bg-luxuryGold rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
                  </div>

                  <div className="w-full md:w-1/2 hidden md:block"></div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
