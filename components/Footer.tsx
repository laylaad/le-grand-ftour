
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-luxuryBlack border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          <div className="text-center md:text-left mb-8 md:mb-0">
            <img src="./assets/input_file_1.png" alt="Logo" 
            className="h-60 w-auto mb-4 mx-auto md:mx-0 opacity-80" />
            <h2 className="text-xl font-serif tracking-ultra-widest text-luxuryGold mb-2">LE GRAND FTOUR</h2>
            <p className="text-luxuryTextGray/50 text-[10px] tracking-[0.4em] uppercase">Une Expérience Royale Exécutive</p>
          </div>
          
          <div className="flex space-x-12 mb-8 md:mb-0">
            {['INSTAGRAM', 'LINKEDIN', 'FACEBOOK'].map(social => (
              <a key={social} href="#" className="text-[10px] tracking-ultra-widest text-white/40 hover:text-luxuryGold transition-colors font-bold uppercase">
                {social}
              </a>
            ))}
          </div>

          <div className="text-center md:text-right">
            <p className="text-luxuryTextGray/40 text-[10px] tracking-widest uppercase mb-2">Service Conciergerie</p>
            <p className="text-white text-xs font-light tracking-widest">+212 (0) 524 444 888</p>
          </div>
        </div>

        <div className="h-[1px] w-full bg-white/5 mb-10"></div>

        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] tracking-ultra-widest text-luxuryTextGray/30 uppercase">
          <p className="mb-4 md:mb-0">© 2026 Le Grand Ftour. Tous droits réservés.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-luxuryGold transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-luxuryGold transition-colors">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
