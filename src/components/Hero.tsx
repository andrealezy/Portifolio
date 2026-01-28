
import React from 'react';
import { IMAGENS } from '../assets/Imagens'
interface HeroProps {
  t: any;
}

export const Hero: React.FC<HeroProps> = ({ t }) => {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left fade-left">
          <h2 className="font-tech text-5xl md:text-7xl font-black leading-tight mb-6">
            {t.title}<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-600">
              {t.future}
            </span> {t.subtitle}
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 font-medium mb-8">
            {t.description}
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-tech font-bold rounded-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all uppercase">
              {t.btnProjects}
            </button>
            {/* <button className="px-8 py-4 border border-white/20 text-white font-tech font-bold rounded-lg hover:bg-white/5 transition-all uppercase bg-blue-600">
              {t.btnCV}
            </button> */}
          </div>
        </div>

        <div className="flex-1 relative">
          <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] mx-auto fade-right">
            <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-[80px] animate-pulse" />
            
            <div className="relative z-10 w-full h-full hexagon-clip p-[2px] bg-gradient-to-br from-cyan-400 via-purple-500 to-emerald-400">
              <div className="w-full h-full hexagon-clip bg-[#050614] overflow-hidden">
                <img 
                  src={IMAGENS.AVATAR} 
                  alt="Developer Portrait"
                  className="w-full h-full rotate object-cover grayscale hover:grayscale-0 transition-all duration-700 opacity-70"
                />
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-purple-600 rounded-lg p-3 rotate-12 glow-purple giro-suave">
               <div className="w-full h-full border-2 border-white/40 rounded-sm " />
            </div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-cyan-500 rounded-full p-4 -rotate-12 glow-cyan">
               <div className="w-full h-full border-2 border-white/40 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
