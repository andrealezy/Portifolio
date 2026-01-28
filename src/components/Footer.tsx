
import React from 'react';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

interface FooterProps {
  t: any;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="py-12 border-t border-white/5 relative z-10 bg-[#050614]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-right w-screen">
            <p className="font-tech text-xs tracking-widest text-gray-500 mb-2 uppercase">
              &copy; {currentYear} JUNIOR PROGRAMMER | {t.rights}
            </p>
            <div className="flex items-center justify-center md:justify-end gap-2 text-sm text-gray-400">
              <Mail size={16} className="text-purple-500" />
              <a href="mailto:info@codefuture.com" className="hover:text-white transition-colors">
                contato@redes-expert.com.br
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
