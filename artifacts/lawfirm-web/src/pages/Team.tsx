import React from 'react';
import { Layout } from '@/components/Layout';
import { TeamCard } from '@/components/TeamCard';
import { motion } from 'framer-motion';

import asepPhoto from '@assets/Asep_Zaenal_Mutaqin_1783276994656.jpg';
import ashilaPhoto from '@assets/Ashila_Nurul_Zakia_1783276994704.jpg';
import erikaPhoto from '@assets/Erika_Cahya_Ningrum_1783276994722.jpg';
import nauraPhoto from '@assets/Naura_Khalisya_Bilqis_1783276994743.jpg';
import nurPhoto from '@assets/Nur_Khumairah_1783276994766.jpg';
import nurulImanPhoto from '@assets/Nurul_Iman_Nisrina_Ambar_1783276994793.jpg';
import nurulInayahPhoto from '@assets/Nurul_Inayah_Abdul_1783276994818.jpg';

export default function Team() {
  const team = [
    { name: "Asep Zaenal Mutaqin", title: "Managing Partner", practiceArea: "Hukum Korporasi", photo: asepPhoto },
    { name: "Nurul Iman Nisrina Ambar", title: "Senior Partner", practiceArea: "Hukum Korporasi", photo: nurulImanPhoto },
    { name: "Nur Khumairah", title: "Partner", practiceArea: "Hukum Ketenagakerjaan", photo: nurPhoto },
    { name: "Nurul Inayah Abdul", title: "Associate Partner", practiceArea: "Hukum Properti", photo: nurulInayahPhoto },
    { name: "Ashila Nurul Zakia", title: "Senior Associate", practiceArea: "Hukum Perdata", photo: ashilaPhoto },
    { name: "Erika Cahya Ningrum", title: "Associate", practiceArea: "Hukum Keluarga", photo: erikaPhoto },
    { name: "Naura Khalisya Bilqis", title: "Junior Associate", practiceArea: "Hukum Pidana", photo: nauraPhoto },
  ];

  return (
    <Layout>
      {/* Header */}
      <section className="bg-card py-24 relative overflow-hidden border-b border-white/8">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(26,140,255,0.1) 0%, transparent 60%)' }} />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="mb-4 inline-flex items-center justify-center gap-2"
          >
            <span className="text-blue-500 font-bold tracking-widest text-sm uppercase">— TIM KAMI —</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="text-4xl md:text-6xl font-extrabold bg-gradient-to-br from-white via-blue-100 to-blue-400 bg-clip-text text-transparent mb-6"
          >
            Tim Advokat Kami
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto"
          >
            Para ahli hukum berdedikasi tinggi dengan rekam jejak penyelesaian kasus yang tak tertandingi.
          </motion.p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <TeamCard 
                key={idx}
                name={member.name}
                title={member.title}
                practiceArea={member.practiceArea}
                photoSrc={member.photo}
                delay={idx * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
