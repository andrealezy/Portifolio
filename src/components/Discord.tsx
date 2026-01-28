
import React from 'react';
import { MessageSquare, ExternalLink } from 'lucide-react';

interface DiscordProps {
  t: {
    title: string;
    description: string;
    buttonText: string;
  };
}

export const Discord: React.FC<DiscordProps> = ({ t }) => {
  const discordInviteLink = "https://guardian-discord.redes-expert.com.br/";

  return (
    <section className="py-16 px-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-600/20 blur-[100px] rounded-full pointer-events-none" />
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="bg-[#0a0b1e]/40 border border-indigo-500/30 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-[0_0_30px_rgba(79,70,229,0.15)] flex flex-col md:flex-row items-center gap-8 md:gap-12 ">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full animate-pulse" />
            <div className="relative w-20 h-20 md:w-24 md:h-24 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transform -rotate-6">
              <MessageSquare size={40} className="text-white md:size-48" />
            </div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-tech text-2xl md:text-4xl font-black text-white mb-4 tracking-tight">
              {t.title}
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              {t.description}
            </p>
            <a 
              href={discordInviteLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#5865F2] hover:bg-[#4752C4] text-white font-tech font-bold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(88,101,242,0.4)] group"
            >
              {t.buttonText}
              <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
      
    </section>
  );
};
