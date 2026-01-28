
import React from 'react';
import { Lightbulb } from 'lucide-react';
import { IMAGENS } from '../assets/Imagens';

interface AboutProps {
  t: any;
}

export const About: React.FC<AboutProps> = ({ t }) => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row gap-16 items-center lg:items-start">
          
          <div className="w-full md:w-1/2 lg:w-2/5 flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-cyan-500/30 blur-[60px] group-hover:bg-cyan-500/50 transition-all duration-500" />
              <div className="relative z-10 w-72 h-80 md:w-80 md:h-[400px] hexagon-clip p-[3px] bg-gradient-to-tr from-cyan-400 to-purple-600">
                <div className="w-full h-full hexagon-clip bg-[#050614] overflow-hidden">
                   <img 
                    src={IMAGENS.AVATAR}
                    alt="Developer Profile"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100 opacity-80"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 lg:w-3/5 text-center md:text-left">
            <h3 className="font-tech text-4xl md:text-5xl font-black mb-8 tracking-tighter">
              {t.title}
            </h3>
            
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed backdrop-blur-[5px]">
              <p>
                {t.p1.split(t.role).map((part: string, i: number, arr: any) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && <span className="text-cyan-400 font-semibold">{t.role}</span>}
                  </React.Fragment>
                ))}
              </p>
              <p>
                {t.p2}
              </p>
            </div>

            <div className="mt-12 flex items-center justify-center md:justify-start">
              <div className="p-4 bg-white/5 rounded-full border border-white/10 glow-cyan animate-pulse">
                <Lightbulb size={32} className="text-cyan-400" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
