import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, User, LogOut, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onLoginClick: () => void;
}

export default function Navbar({ onLoginClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-md border-b border-slate-200 py-3 shadow-sm' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          <div className="flex items-center gap-8">
            <div className="flex-shrink-0 flex items-center gap-2 group cursor-pointer">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:rotate-6 transition-transform">
                <Globe className="w-6 h-6" />
              </div>
              <span className={`text-2xl font-black tracking-tighter ${scrolled ? 'text-slate-900' : 'text-white'}`}>
                Linguist<span className="text-indigo-500">Pro</span>
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-1">
              {['Services', 'Tarifs', '\u00c0 propos'].map((item) => (
                <a 
                  key={item}
                  href="#" 
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    scrolled 
                      ? 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50' 
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {!user ? (
              <>
                <button
                  className={`text-sm font-semibold transition-colors ${
                    scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-slate-300 hover:text-white'
                  }`}
                  onClick={onLoginClick}
                >
                  S'inscrire
                </button>
                <button
                  onClick={onLoginClick}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
                >
                  Connexion
                </button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <div className={`flex items-center gap-3 px-3 py-1.5 rounded-xl border ${
                  scrolled ? 'bg-slate-50 border-slate-200' : 'bg-white/10 border-white/20'
                }`}>
                  <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white font-bold">
                    {user.name[0]}
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-xs font-bold leading-none ${scrolled ? 'text-slate-900' : 'text-white'}`}>
                      {user.name}
                    </span>
                    <span className="text-[10px] text-indigo-400 font-medium uppercase tracking-wider">
                      {user.role}
                    </span>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className={`p-2 rounded-lg transition-colors ${
                    scrolled ? 'text-slate-400 hover:text-red-500 hover:bg-red-50' : 'text-slate-400 hover:text-red-400 hover:bg-white/10'
                  }`}
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-xl transition-colors ${
                scrolled ? 'text-slate-600 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {['Services', 'Tarifs', '\u00c0 propos'].map((item) => (
                <a 
                  key={item}
                  href="#" 
                  className="block px-4 py-3 text-base font-bold text-slate-700 hover:bg-slate-50 rounded-xl transition-colors"
                >
                  {item}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-2">
                {!user ? (
                  <button
                    onClick={() => { setIsOpen(false); onLoginClick(); }}
                    className="w-full py-4 text-center font-bold text-white bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-100"
                  >
                    Commencer
                  </button>
                ) : (
                  <button
                    onClick={() => { setIsOpen(false); logout(); }}
                    className="w-full py-4 text-center font-bold text-red-600 bg-red-50 rounded-2xl"
                  >
                    D\u00e9connexion
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}