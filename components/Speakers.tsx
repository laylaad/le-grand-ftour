
import React from 'react';
import { FadeIn } from './FadeIn';
import { Speaker } from '../types';

const SPEAKERS: Speaker[] = [
  {
    id: '1',
    name: 'Dr. Elena Vance',
    title: 'Stratège Économique Mondiale',
    bio: 'Pionnière en macroéconomie durable et conseillère auprès des conseils d\'administration du Fortune 500.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    title: 'CEO, Nexus Innovations',
    bio: 'Leader visionnaire dans les technologies de pointe et l\'ingénierie aérospatiale.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Sarah Al-Mansour',
    title: 'Directrice du Patrimoine Culturel',
    bio: 'Architecte de renom faisant le pont entre la préservation historique et le design moderne.',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Jean-Pierre Dubois',
    title: 'Investisseur Capital-Risque',
    bio: 'Investisseur axé sur l\'impact social transformateur à travers la technologie.',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop'
  }
];

export const Speakers: React.FC = () => {
  return (
    <section id="speakers" className="py-24 md:py-40 bg-luxuryGray">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-24">
          <h2 className="text-luxuryGold tracking-[0.4em] uppercase text-[10px] font-bold mb-4">Les Intervenants</h2>
          <h3 className="text-4xl md:text-6xl font-serif text-white italic">Conférenciers Distingués</h3>
          <div className="mt-8 flex justify-center">
            <div className="h-[1px] w-20 bg-luxuryGold/40"></div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {SPEAKERS.map((speaker, idx) => (
            <FadeIn key={speaker.id} delay={idx * 150}>
              <div className="group text-center flex flex-col items-center">
                <div className="relative mb-10 w-full max-w-[280px]">
                  <div className="aspect-square rounded-sm overflow-hidden border border-white/5 transition-all duration-700 group-hover:border-luxuryGold/50 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(212,175,55,0.3)]">
                    <img
                      src={speaker.imageUrl}
                      alt={speaker.name}
                      className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                    />
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-12 h-12 border-l border-b border-luxuryGold/30 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                </div>
                
                <h4 className="text-white text-xl font-serif mb-2 tracking-wide group-hover:text-luxuryGold transition-colors">
                  {speaker.name}
                </h4>
                <p className="text-luxuryGold text-[10px] tracking-widest uppercase mb-4 font-bold opacity-80">
                  {speaker.title}
                </p>
                <p className="text-luxuryTextGray text-xs leading-relaxed px-6 opacity-60 group-hover:opacity-100 transition-opacity font-light">
                  {speaker.bio}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
