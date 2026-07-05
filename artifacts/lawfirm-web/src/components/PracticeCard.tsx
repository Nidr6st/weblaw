import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';

interface PracticeCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay?: number;
}

export function PracticeCard({ title, description, icon, delay = 0 }: PracticeCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4, boxShadow: '0 20px 60px rgba(26,140,255,0.25)' }}
      transition={{ duration: 0.5, delay }}
      className="group relative rounded-2xl bg-card border border-white/8 transition-all duration-500 hover:border-blue-500/30 flex flex-col p-8 h-full"
    >
      <div className="w-14 h-14 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-500">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-slate-400 mb-8 flex-grow leading-relaxed">
        {description}
      </p>
      <Link href="/layanan" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-500 group-hover:text-blue-400 mt-auto">
        Pelajari Lebih <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
}
