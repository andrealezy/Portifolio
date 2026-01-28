
import React, { useState, useEffect } from 'react';
import { Header } from './src/components/Header';
import { Hero } from './src/components/Hero';
import { Projects } from './src/components/Projects';
import { About } from './src/components/About';
import { Contact } from './src/components/Contact';
import { Footer } from './src/components/Footer';
import { Discord } from './src/components/Discord';
import { translations, Language } from './translations';
import { ToastContainer } from 'react-toastify';
import { NetworkBackground } from './src/components/networkbackground/NetworkBackground';


const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState<Language>('pt');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-[#050614] relative">
      <ToastContainer 
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <div className="fixed inset-0 bg-grid pointer-events-none opacity-20" />
      <div className="fixed -top-20 -left-20 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse-slow" />
      <div className="fixed -bottom-20 -right-20 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full animate-pulse-slow" />

      <Header scrolled={scrolled} lang={lang} setLang={setLang} t={t.nav} />

      <main className="relative z-10">
        <Hero t={t.hero} />
        <Projects t={t.projects} />
        <About t={t.about} />
        <Discord t={t.discord} />
        <Contact t={t.contact} />
        <NetworkBackground />
      </main>

      <Footer t={t.footer} />
    </div>
  );
};

export default App;
