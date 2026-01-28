
import React, { useRef } from 'react';
import { Phone, MapPin, Mail, MessageCircle, Linkedin, Instagram, Github, Send } from 'lucide-react';
import emailjs from '@emailjs/browser'
import { toast } from 'react-toastify';


interface ContactProps {
  t: any;
}

export const Contact: React.FC<ContactProps> = ({ t }) => {
  const form = useRef<HTMLFormElement>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const idToastLoading = toast.loading('Enviando mensagem...');


    emailjs
      .sendForm(
        'service_dn6j1rh',
        'template_uqcwpvi',
        form.current,
        { publicKey: 'GGzBJ6xAux7VPNQKS' }
      )
      .then(
        () => {
          toast.dismiss(idToastLoading);
          toast.success('Mensagem Enviada com Sucesso');
          event.target.reset();
        },
        (error) => {
          toast.dismiss(idToastLoading);
          console.log(error);
          toast.error('Erro ao enviar. Tente novamente');
          
        },
      );
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <h3 className="font-tech text-3xl md:text-5xl font-black mb-4 tracking-tighter">
            {t.title}
          </h3>
          <div className="w-24 h-1 bg-purple-500 mx-auto rounded-full" />
        </div>

        <div className="bg-[#0a0b1e]/60 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md flex flex-col lg:flex-row shadow-2xl">

          {/* Info Column */}
          <div className="lg:w-2/5 bg-gradient-to-b from-purple-900/40 to-cyan-900/40 p-8 md:p-12">
            <h4 className="font-tech text-2xl font-bold mb-4 text-cyan-400">
              {t.title}
            </h4>
            <p className="text-gray-400 mb-10 leading-relaxed">
              {t.subtitle}
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-5 group">
                <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="block text-xs font-tech tracking-widest text-gray-500 uppercase">{t.labels.phone}</span>
                  <span className="text-gray-200 font-medium">{t.values.phone}</span>
                </div>
              </div>

              <div className="flex items-center gap-5 group">
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="block text-xs font-tech tracking-widest text-gray-500 uppercase">{t.labels.location}</span>
                  <span className="text-gray-200 font-medium">{t.values.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-5 group">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="block text-xs font-tech tracking-widest text-gray-500 uppercase">{t.labels.email}</span>
                  <span className="text-gray-200 font-medium text-sm break-all">{t.values.email}</span>
                </div>
              </div>

              <div className="flex items-center gap-5 group">
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-400 group-hover:bg-green-500 group-hover:text-white transition-all duration-300">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <span className="block text-xs font-tech tracking-widest text-gray-500 uppercase">{t.labels.whatsapp}</span>
                  <span className="text-gray-200 font-medium">{t.values.whatsapp}</span>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <p className="font-tech text-xs tracking-widest text-gray-500 uppercase mb-6">{t.labels.follow}</p>
              <div className="flex gap-4">
                <a href="https://github.com/andrealezy" className="p-3 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                  <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/andrealezy-de-oliveira-rufino-622b41298/" className="p-3 bg-white/5 rounded-lg text-gray-400 hover:text-[#0077b5] hover:bg-white/10 transition-all">
                  <Linkedin size={20} />
                </a>
                <a href="https://www.instagram.com/alezysolution/" target='_blank' className="p-3 bg-white/5 rounded-lg text-gray-400 hover:text-[#e4405f] hover:bg-white/10 transition-all">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:w-3/5 p-8 md:p-12 bg-[#0a0b1e]/40">
            <h4 className="font-tech text-2xl font-bold mb-8 text-white uppercase">
              {t.infoTitle}
            </h4>

            <form ref={form} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-tech tracking-widest text-gray-500 uppercase ml-1">{t.labels.name}</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-gray-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-tech tracking-widest text-gray-500 uppercase ml-1">{t.labels.email}</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-gray-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-tech tracking-widest text-gray-500 uppercase ml-1">{t.labels.subject}</label>
                <input
                  type="text"
                  name="subject"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-gray-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-tech tracking-widest text-gray-500 uppercase ml-1">{t.labels.message}</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-gray-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-10 py-4 bg-gradient-to-r from-cyan-500 via-purple-600 to-cyan-500 bg-[length:200%_100%] hover:bg-[100%_0] transition-all duration-500 text-white font-tech font-bold rounded-xl flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(6,182,212,0.3)] group"
              >
                {t.labels.send}
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </div>

    </section>
  );
};
