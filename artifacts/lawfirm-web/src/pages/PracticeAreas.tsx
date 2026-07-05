import React from 'react';
import { Layout } from '@/components/Layout';
import { PracticeCard } from '@/components/PracticeCard';
import { Shield, Scale, Building2, Users, HomeIcon, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PracticeAreas() {
  const practices = [
    { 
      title: "Hukum Pidana", 
      desc: "Pembelaan dan pendampingan hukum komprehensif untuk berbagai kasus pidana umum, tindak pidana korupsi, dan pidana khusus lainnya dari tingkat penyidikan hingga kasasi.", 
      icon: <Shield className="w-7 h-7" /> 
    },
    { 
      title: "Hukum Perdata", 
      desc: "Penyelesaian sengketa perdata, wanprestasi, perbuatan melawan hukum, dan sengketa komersial dengan pendekatan mediasi strategis maupun litigasi di pengadilan.", 
      icon: <Scale className="w-7 h-7" /> 
    },
    { 
      title: "Hukum Korporasi", 
      desc: "Konsultasi hukum harian, merger & akuisisi, kepatuhan regulasi, tata kelola perusahaan yang baik (GCG), dan penyelesaian perselisihan antar pemegang saham.", 
      icon: <Building2 className="w-7 h-7" /> 
    },
    { 
      title: "Hukum Ketenagakerjaan", 
      desc: "Pembuatan kontrak kerja, peraturan perusahaan, pendampingan PHK, penyelesaian perselisihan hubungan industrial (PHI), dan negosiasi serikat pekerja.", 
      icon: <Users className="w-7 h-7" /> 
    },
    { 
      title: "Hukum Properti", 
      desc: "Uji tuntas hukum (legal due diligence) aset properti, sengketa kepemilikan tanah, perizinan pembangunan, dan pendampingan transaksi real estate komersial.", 
      icon: <HomeIcon className="w-7 h-7" /> 
    },
    { 
      title: "Hukum Keluarga", 
      desc: "Penanganan kasus perceraian, hak asuh anak, pembagian harta gono-gini, waris, dan adopsi anak dengan pendekatan empati dan perlindungan privasi maksimal.", 
      icon: <Heart className="w-7 h-7" /> 
    }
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
            <span className="text-blue-500 font-bold tracking-widest text-sm uppercase">— BIDANG KEAHLIAN —</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="text-4xl md:text-6xl font-extrabold bg-gradient-to-br from-white via-blue-100 to-blue-400 bg-clip-text text-transparent mb-6"
          >
            Layanan Praktik
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto"
          >
            Keahlian hukum komprehensif untuk melindungi kepentingan Anda dalam berbagai aspek legal.
          </motion.p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practices.map((practice, idx) => (
              <PracticeCard 
                key={idx}
                title={practice.title}
                description={practice.desc}
                icon={practice.icon}
                delay={idx * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
