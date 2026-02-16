
import React, { useState, useEffect } from 'react';
import { CountdownTime } from '../types';
import { FadeIn } from './FadeIn';

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2026-03-20T18:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-luxuryGray py-20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center">
          <h3 className="text-luxuryGold tracking-[0.4em] uppercase text-[10px] font-bold mb-8">
            L'Expérience commence dans
          </h3>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-20">
            {[
              { label: 'Jours', value: timeLeft.days },
              { label: 'Heures', value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.minutes },
              { label: 'Secondes', value: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <span className="text-4xl md:text-7xl font-serif text-white tabular-nums tracking-tighter">
                  {String(item.value).padStart(2, '0')}
                </span>
                <span className="text-[10px] text-luxuryGold/60 tracking-[0.3em] uppercase mt-4 font-bold">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
