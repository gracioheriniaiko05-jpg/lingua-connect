import React from 'react';
import { Languages, Users, Clock, ShieldCheck, MessageSquare, Laptop, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    name: 'Interprétation Consécutive',
    description: "Idéal pour les réunions d'affaires et les entretiens où la précision est primordiale.",
    icon: MessageSquare,
    color: 'from-blue-500 to-cyan-400',
    bg: 'bg-blue-500/10'
  },
  {
    name: 'Interprétation Simultanée',
    description: "Parfait pour les conférences et les événements de grande envergure avec un flux continu.",
    icon: Languages,
    color: 'from-indigo-500 to-purple-500',
    bg: 'bg-indigo-500/10'
  },
  {
    name: 'Interprétation à Distance',
    description: "Des services vidéo et téléphoniques flexibles accessibles depuis n'importe où.",
    icon: Laptop,
    color: 'from-purple-500 to-pink-500',
    bg: 'bg-purple-500/10'
  },
  {
    name: 'Disponibilité 24/7',
    description: "Notre équipe est prête à intervenir à tout moment pour vos besoins urgents.",
    icon: Clock,
    color: 'from-orange-500 to-red-500',
    bg: 'bg-orange-500/10'
  },
  {
    name: 'Experts Qualifiés',
    description: "Tous nos interprètes sont rigoureusement sélectionnés et certifiés dans leurs domaines.",
    icon: Users,
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-500/10'
  },
  {
    name: 'Confidentialité Totale',
    description: "Nous garantissons la protection stricte de toutes vos données et communications.",
    icon: ShieldCheck,
    color: 'from-slate-500 to-slate-700',
    bg: 'bg-slate-500/10'
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Services() {
  return (
    <div className="py-24 bg-[#f8fafc] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-violet-100/50 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold tracking-wider text-indigo-600 uppercase bg-indigo-50 rounded-full"
          >
            Nos Services
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-6"
          >
            Une expertise sans frontières
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl text-lg text-slate-600 lg:mx-auto"
          >
            Nous offrons des solutions sur mesure pour répondre à chaque défi linguistique, 
            quel que soit le support ou la complexité.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={feature.name}
              variants={itemVariants}
              className="group relative bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-indigo-100 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
              
              <div className="relative mb-8">
                <div className={`inline-flex items-center justify-center p-4 rounded-2xl ${feature.bg} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                  <feature.icon className={`h-8 w-8 text-transparent bg-clip-text bg-gradient-to-br ${feature.color}`} />
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-10`} />
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">
                {feature.name}
              </h3>
              <p className="text-slate-500 leading-relaxed mb-6">
                {feature.description}
              </p>
              
              <div className="flex items-center text-indigo-600 font-semibold text-sm cursor-pointer group/link">
                En savoir plus
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-20 p-8 rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-700 text-white text-center shadow-2xl shadow-indigo-200"
        >
          <h3 className="text-2xl font-bold mb-4">Besoin d'une solution personnalisée ?</h3>
          <p className="text-indigo-100 mb-8 max-w-xl mx-auto">
            Nos experts sont là pour vous conseiller et créer un pack de services adapté à vos besoins spécifiques.
          </p>
          <button className="px-8 py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors">
            Parler à un conseiller
          </button>
        </motion.div>
      </div>
    </div>
  );
}