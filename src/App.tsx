import React, { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/home/Hero';
import Services from './components/home/Services';
import ClientDashboard from './components/dashboard/ClientDashboard';
import AdminDashboard from './components/dashboard/AdminDashboard';
import AuthModal from './components/auth/AuthModal';
import { AuthProvider, useAuth } from './context/AuthContext';

function AppContent() {
  const { user, loading } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-500/20 rounded-full"></div>
          <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      <Navbar onLoginClick={() => setIsAuthModalOpen(true)} />
      
      <main className="flex-grow">
        {!user ? (
          <>
            <Hero onGetStarted={() => setIsAuthModalOpen(true)} />
            <Services />
          </>
        ) : user.role === 'admin' ? (
          <div className="pt-16">
            <AdminDashboard />
          </div>
        ) : (
          <div className="pt-16">
            <ClientDashboard />
          </div>
        )}
      </main>

      <Footer />
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
      <Toaster position="top-center" richColors expand={false} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}