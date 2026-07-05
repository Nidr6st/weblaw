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
  const parts = name.replace(/Dr\.\s/g, '').split(' ');
  const firstInitial = parts[0]?.[0] || '';
  const lastInitial = parts[parts.length - 1]?.[0] || '';
  const initials = `${firstInitial}${lastInitial}`.toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group glass glass-hover rounded-3xl overflow-hidden transition-all duration-300"
    >
      {/* Square 1:1 photo */}
      <div className="w-full aspect-square overflow-hidden">
        {photoSrc ? (
          <img
            src={photoSrc}
            alt={name}
            className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ background: 'rgba(124,58,237,0.1)' }}>
            <span
              className="text-4xl font-black tracking-widest"
              style={{ color: 'rgba(167,139,250,0.6)' }}
            >
              {initials}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-5">
        <span
          className="inline-block text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full mb-3"
          style={{
            background: 'rgba(167,139,250,0.1)',
            border: '1px solid rgba(167,139,250,0.2)',
            color: 'rgba(196,181,253,0.9)',
          }}
        >
          {practiceArea}
        </span>
        <h3 className="text-[15px] font-bold text-white leading-snug mb-0.5">{name}</h3>
        <p className="text-sm font-medium" style={{ color: 'rgba(167,139,250,0.7)' }}>{title}</p>
      </div>
    </motion.div>
  );
}
