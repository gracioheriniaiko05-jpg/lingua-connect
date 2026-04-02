import React, { useState } from 'react';
import { 
  Users, 
  Calendar, 
  MessageSquare, 
  BarChart3, 
  Bell, 
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  ExternalLink
} from 'lucide-react';
import { Booking } from '../../types';
import { toast } from 'sonner';

// Mock data
const INITIAL_BOOKINGS: Booking[] = [
  {
    id: '1',
    clientId: 'c1',
    clientName: 'Jean Dupont',
    interpreterId: 'i1',
    interpreterName: 'Alice Johnson',
    date: '2024-05-20T10:00:00',
    duration: '2h',
    status: 'pending',
    language: 'Anglais <> Français',
  },
  {
    id: '2',
    clientId: 'c2',
    clientName: 'Sarah Smith',
    interpreterId: 'i2',
    interpreterName: 'Marc Weber',
    date: '2024-05-21T14:30:00',
    duration: '1h30',
    status: 'confirmed',
    language: 'Allemand <> Français',
  },
  {
    id: '3',
    clientId: 'c3',
    clientName: 'Pierre Morel',
    interpreterId: 'i3',
    interpreterName: 'Elena Garcia',
    date: '2024-05-18T09:00:00',
    duration: '4h',
    status: 'completed',
    language: 'Anglais <> Français',
  }
];

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [activeTab, setActiveTab] = useState<'bookings' | 'interpreters' | 'stats'>('bookings');

  const handleStatusChange = (id: string, newStatus: Booking['status']) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
    toast.success(`Réservation mise à jour: ${newStatus}`);
  };

  const stats = [
    { label: 'Total Réservations', value: '156', icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Interprètes Actifs', value: '12', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-100' },
    { label: 'Revenu Mensuel', value: '4,520 €', icon: BarChart3, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Taux de Satisfaction', value: '98%', icon: CheckCircle2, color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tableau de Bord Admin</h1>
          <p className="text-slate-500 text-sm">Gérez vos interprètes et les demandes clients.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
            <Bell className="w-4 h-4" />
            <span>Notifications (3)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="border-b border-slate-100 p-4 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex bg-white p-1 rounded-lg border border-slate-200">
            <button 
              onClick={() => setActiveTab('bookings')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'bookings' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Réservations
            </button>
            <button 
              onClick={() => setActiveTab('interpreters')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'interpreters' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Interprètes
            </button>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Rechercher..." 
              className="pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-64"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 text-slate-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Client</th>
                <th className="px-6 py-4 font-semibold">Interprète</th>
                <th className="px-6 py-4 font-semibold">Date & Langue</th>
                <th className="px-6 py-4 font-semibold">Statut</th>
                <th className="px-6 py-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-900">{booking.clientName}</span>
                      <span className="text-xs text-slate-500">ID: {booking.clientId}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 font-medium">
                    {booking.interpreterName}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm text-slate-900">{new Date(booking.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                      <span className="text-xs text-indigo-600 font-medium">{booking.language}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      booking.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                      'bg-slate-100 text-slate-800'
                    }`}>
                      {booking.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {booking.status === 'pending' && (
                        <>
                          <button 
                            onClick={() => handleStatusChange(booking.id, 'confirmed')}
                            className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="Confirmer"
                          >
                            <CheckCircle2 className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleStatusChange(booking.id, 'cancelled')}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Annuler"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        </>
                      )}
                      <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}