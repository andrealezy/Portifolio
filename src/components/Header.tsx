
import React from 'react';
import { Menu, X, Cpu, Globe } from 'lucide-react';
import { Language } from '../../translations';

interface HeaderProps {
  scrolled: boolean;
  lang: Language;
  setLang: (lang: Language) => void;
  t: any;
}

export const Header: React.FC<HeaderProps> = ({ scrolled, lang, setLang, t }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { name: t.projects, href: '#projects' },
    { name: t.skills, href: '#skills' },
    { name: t.about, href: '#about' },
    { name: t.contact, href: '#contact' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#050614]/90 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg">
            <Cpu size={24} className="text-white" />
          </div>
          <h1 className="font-tech text-xl font-black tracking-tighter">
            <span className="text-cyan-400">JUNIOR</span>{' '}
            <span className="text-purple-500">PROGRAMMER</span>
          </h1>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="font-tech text-sm font-semibold text-gray-400 hover:text-cyan-400 transition-colors tracking-widest"
            >
              {item.name}
            </a>
          ))}
          
          <button 
            onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
            className="flex items-center gap-2 font-tech text-[10px] font-bold border-2 border-cyan-500/30 bg-cyan-500/5 px-4 py-2 rounded-full hover:border-cyan-400 hover:bg-cyan-500/10 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all group"
            title={lang === 'pt' ? 'Switch to English' : 'Mudar para Português'}
          >
            <span className="text-base group-hover:scale-125 transition-transform duration-300">
              {lang === 'pt' ? '🇧🇷' : '🇺🇸'}
            </span>
            <span className="text-gray-300 group-hover:text-cyan-400">
              {lang === 'pt' ? 'PT-BR' : 'EN-US'}
            </span>
          </button>
        </nav>

        <div className="flex items-center gap-4 md:hidden">
           <button 
            onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
            className="text-gray-400 hover:text-cyan-400"
          >
            <Globe size={20} />
          </button>
          <button 
            className="text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#050614] border-b border-white/10 p-6 flex flex-col gap-6 animate-in slide-in-from-top-4 duration-200">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="font-tech text-lg font-bold text-gray-300 hover:text-cyan-400"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
