import React from 'react';
import { motion } from 'framer-motion';

interface TeamCardProps {
  name: string;
  title: string;
  practiceArea: string;
  photoSrc?: string;
  delay?: number;
}

export function TeamCard({ name, title, practiceArea, photoSrc, delay = 0 }: TeamCardProps) {
  // Extract initials
  const parts = name.replace(/Dr\.\s/g, '').split(' ');
  const firstInitial = parts[0]?.[0] || '';
  const lastInitial = parts[parts.length - 1]?.[0] || '';
  const initials = `${firstInitial}${lastInitial}`.toUpperCase();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4, boxShadow: '0 20px 60px rgba(26,140,255,0.25)' }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-card border border-white/8 rounded-2xl shadow-sm hover:border-blue-500/30 transition-all duration-300 group overflow-hidden flex flex-col"
    >
      {photoSrc ? (
        <div className="w-full aspect-[4/5] overflow-hidden">
          <img 
            src={photoSrc} 
            alt={name} 
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      ) : (
        <div className="w-full aspect-[4/5] flex items-center justify-center bg-white/5">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white flex items-center justify-center text-3xl font-bold shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
            {initials}
          </div>
        </div>
      )}
      
      <div className="flex flex-col flex-grow items-center text-center p-6">
        <span className="inline-block px-3 py-1 bg-blue-500/15 text-blue-300 border border-blue-500/30 text-xs font-semibold rounded-full mb-4">
          {practiceArea}
        </span>
        <h3 className="text-lg font-bold text-white mb-1">{name}</h3>
        <p className="text-blue-300 text-sm mb-6">{title}</p>
        
        <button className="mt-auto w-full py-2.5 rounded-xl border border-white/10 text-slate-300 font-medium text-sm hover:border-blue-500 hover:text-blue-400 hover:bg-blue-500/10 transition-colors">
          Lihat Profil
        </button>
      </div>
    </motion.div>
  );
}
