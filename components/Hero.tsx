import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center bg-luxuryBlack pt-20 overflow-hidden">
      
      {/* Glow background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-luxuryGold/10 blur-[140px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        
        {/* GRID (image plus grande que texte) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-16 items-center">

          {/* TEXT */}
          <div className="animate-fade-in-up text-left order-2 lg:order-1">
            
            <h2 className="text-luxuryGold font-serif italic text-lg md:text-xl mb-4 tracking-widest opacity-90">
              Une Expérience Royale Exclusive
            </h2>

            <h1 className="text-5xl md:text-7xl xl:text-8xl font-serif text-white mb-8 tracking-ultra-widest uppercase leading-tight">
              Le Grand <br />
              <span className="text-luxuryGold">Ftour</span> 2026
            </h1>

            <p className="text-luxuryTextGray text-sm md:text-base max-w-lg leading-relaxed mb-12 tracking-wide font-light">
Le Grand Ftour est une expérience exclusive réunissant leaders et décideurs autour d’un ftour prestigieux, combinant reconnaissance, networking stratégique et célébration de l’excellence.            </p>

            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <a
                href="#register"
                className="inline-block px-12 py-5 bg-luxuryGold text-luxuryBlack font-bold text-xs tracking-ultra-widest uppercase hover:bg-luxuryGoldHover transition-all duration-500 shadow-xl shadow-luxuryGold/10 hover:shadow-luxuryGold/30"
              >
                Réserver ma place
              </a>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div
            className="animate-fade-in-up order-1 lg:order-2"
            style={{ animationDelay: '200ms' }}
          >
            <div className="relative w-full h-[450px] md:h-[600px] lg:h-[750px]">
              
              <img
                src="./assets/input_file_1.png"
                alt="Le Grand Ftour Expérience"
                className="absolute inset-0 w-full h-full object-cover drop-shadow-[0_0_80px_rgba(212,175,55,0.25)]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2074&auto=format&fit=crop';
                }}
              />

            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-6 animate-bounce opacity-40">
        <svg
          className="w-5 h-5 text-luxuryGold"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7-7-7" />
        </svg>
      </div>

    </section>
  );
};
