
import React, { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-luxuryBlack/95 backdrop-blur-md py-4 border-b border-luxuryGold/20' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center group">
          {/* Affichage du logo image uniquement */}
          <img 
            src="./assets/logo.png" 
            alt="Le Grand Ftour Logo" 
            className="h-60 md:h-20 w-auto object-contain transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              // Fallback vers l'image d'entrée si logo.png n'est pas trouvé
              const target = e.target as HTMLImageElement;
              if (!target.src.includes('input_file_1.png')) {
                target.src = './assets/input_file_1.png';
              }
            }}
          />
        </a>
        
        <div className="hidden md:flex items-center space-x-12">
          <a href="#offers" className="text-[10px] tracking-ultra-widest text-white/70 hover:text-luxuryGold transition-colors duration-300 font-bold uppercase">Nos Offres</a>
          <a href="#venue" className="text-[10px] tracking-ultra-widest text-white/70 hover:text-luxuryGold transition-colors duration-300 font-bold uppercase">Contact</a>
          <a
            href="#register"
            className="px-8 py-2.5 bg-luxuryGold text-luxuryBlack text-[10px] tracking-ultra-widest hover:bg-luxuryGoldHover transition-all duration-300 font-bold shadow-lg shadow-luxuryGold/10 hover:shadow-luxuryGold/30 uppercase"
          >
            Inscription
          </a>
        </div>

        {/* Menu Mobile */}
        <button className="md:hidden text-luxuryGold">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </nav>
  );
};
