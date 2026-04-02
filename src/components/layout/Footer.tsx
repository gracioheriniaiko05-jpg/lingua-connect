import React from 'react';
import { Globe, Mail, Phone, MapPin, Share2, MessageCircle, User, MessageSquare } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-8 group cursor-pointer">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:rotate-6 transition-transform">
                <Globe className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">
                Linguist<span className="text-indigo-500">Pro</span>
              </span>
            </div>
            <p className="text-base leading-relaxed mb-8 max-w-sm">
              L'excellence de l'interpr\u00e9tation professionnelle \u00e0 votre port\u00e9e. 
              Nous connectons le monde par la parole, avec pr\u00e9cision et int\u00e9grit\u00e9.
            </p>
            <div className="flex gap-4">
              {[Globe, Share2, MessageCircle, MessageSquare].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-900 border border-slate-800 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Services</h4>
            <ul className="space-y-4 text-sm font-medium">
              {['Conf\u00e9rences', 'M\u00e9dical', 'Juridique', 'Business', 'Distance (VRI)'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-indigo-400 transition-colors flex items-center group">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/40 mr-2 group-hover:bg-indigo-500 transition-colors" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Entreprise</h4>
            <ul className="space-y-4 text-sm font-medium">
              {['\u00c0 propos', 'Notre \u00e9quipe', 'Carri\u00e8res', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-indigo-400 transition-colors flex items-center group">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/40 mr-2 group-hover:bg-indigo-500 transition-colors" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Contactez-nous</h4>
            <div className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800">
              <ul className="space-y-6 text-sm">
                <li className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">Email</span>
                    <span className="text-white font-medium">hello@linguistpro.com</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">T\u00e9l\u00e9phone</span>
                    <span className="text-white font-medium">+33 1 23 45 67 89</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">Si\u00e8ge</span>
                    <span className="text-white font-medium">Paris, France</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
          <p>\u00a9 2024 LinguistPro Inc. Tous droits r\u00e9serv\u00e9s.</p>
          <div className="flex gap-8 font-medium">
            <a href="#" className="hover:text-indigo-400 transition-colors">Mentions l\u00e9gales</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Confidentialit\u00e9</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}