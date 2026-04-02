import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  Star, 
  Calendar, 
  Plus, 
  Clock, 
  MessageSquare,
  Globe,
  CheckCircle2
} from 'lucide-react';
import { Interpreter, Booking } from '../../types';
import { toast } from 'sonner';

// Mock Interpreters
const INTERPRETERS: Interpreter[] = [
  {
    id: 'i1',
    name: 'Alice Johnson',
    languages: ['Anglais', 'Français'],
    specialties: ['Médical', 'Légal'],
    rating: 4.9,
    available: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&h=128&q=80',
  },
  {
    id: 'i2',
    name: 'Marc Weber',
    languages: ['Allemand', 'Français'],
    specialties: ['Technique', 'Affaires'],
    rating: 4.7,
    available: true,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&h=128&q=80',
  },
  {
    id: 'i3',
    name: 'Elena Garcia',
    languages: ['Espagnol', 'Anglais'],
    specialties: ['Conférence', 'Légal'],
    rating: 4.8,
    available: false,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&h=128&q=80',
  }
];

export default function ClientDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('Tous');

  const filteredInterpreters = INTERPRETERS.filter(i => {
    const matchesSearch = i.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLang = selectedLanguage === 'Tous' || i.languages.includes(selectedLanguage);
    return matchesSearch && matchesLang;
  });

  const handleBook = (name: string) => {
    toast.success(`Demande de réservation envoyée pour ${name}. Un admin vous contactera.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Bienvenue !</h1>
        <p className="text-slate-500">Trouvez l'interprète idéal pour vos besoins.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Rechercher un interprète par nom ou spécialité..." 
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <select 
            className="bg-white border border-slate-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
          >
            <option>Tous</option>
            <option>Anglais</option>
            <option>Allemand</option>
            <option>Français</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100">
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Nouvelle Demande</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredInterpreters.map((interpreter) => (
          <div key={interpreter.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all p-6 group">
            <div className="flex items-start justify-between mb-4">
              <div className="relative">
                <img 
                  src={interpreter.avatar} 
                  alt={interpreter.name} 
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-indigo-50"
                />
                {interpreter.available && (
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                )}
              </div>
              <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-1 rounded-lg text-sm font-bold">
                <Star className="w-4 h-4 fill-amber-600" />
                {interpreter.rating}
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
              {interpreter.name}
            </h3>
            
            <div className="mt-3 flex flex-wrap gap-2">
              {interpreter.languages.map(lang => (
                <span key={lang} className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-md">
                  {lang}
                </span>
              ))}
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Globe className="w-4 h-4" />
                <span>{interpreter.specialties.join(', ')}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Clock className="w-4 h-4" />
                <span>Dispo. immédiate</span>
              </div>
            </div>

            <button 
              onClick={() => handleBook(interpreter.name)}
              disabled={!interpreter.available}
              className={`w-full mt-6 py-2.5 rounded-xl font-semibold transition-all ${
                interpreter.available 
                ? 'bg-slate-900 text-white hover:bg-indigo-600' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {interpreter.available ? 'Réserver cet interprète' : 'Indisponible'}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Mes Réservations Récentes</h2>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 text-center text-slate-500">
            <Calendar className="w-12 h-12 mx-auto mb-4 text-slate-300" />
            <p>Vous n'avez pas encore de réservations passées.</p>
            <button className="mt-4 text-indigo-600 font-medium hover:underline">
              Commencer maintenant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}