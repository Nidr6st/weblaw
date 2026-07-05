import React from 'react';
import { Layout } from '@/components/Layout';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Scale, Building2 } from 'lucide-react';
import { PracticeCard } from '@/components/PracticeCard';

export default function Home() {
  const stats = [
    { value: "500+", label: "Kasus Diselesaikan" },
    { value: "25+", label: "Tahun Pengalaman" },
    { value: "98%", label: "Tingkat Keberhasilan" },
    { value: "50+", label: "Pengacara Ahli" },
  ];

  const practices = [
    { title: "Hukum Pidana", desc: "Pembelaan dan pendampingan hukum komprehensif untuk berbagai kasus pidana umum dan khusus.", icon: <Shield className="w-7 h-7" /> },
    { title: "Hukum Perdata", desc: "Penyelesaian sengketa perdata, wanprestasi, dan gugatan dengan pendekatan strategis.", icon: <Scale className="w-7 h-7" /> },
    { title: "Hukum Korporasi", desc: "Konsultasi merger, akuisisi, kepatuhan regulasi, dan litigasi korporasi berskala besar.", icon: <Building2 className="w-7 h-7" /> },
  ];

  const headlineText = "Keadilan adalah Fondasi Kami, Kemenangan adalah Komitmen Kami.";
  const headlineWords = headlineText.split(" ");

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden bg-[#0d1117]">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(26,140,255,0.2) 0%, transparent 60%)' }} />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-6">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                Firma Hukum Terkemuka Indonesia
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-8">
                {headlineWords.map((word, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.15 }}
                    className={`inline-block mr-3 ${
                      word === 'Keadilan' || word === 'Fondasi' || word === 'Kemenangan'
                        ? 'bg-gradient-to-br from-white via-blue-100 to-blue-400 bg-clip-text text-transparent'
                        : 'text-white'
                    }`}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>
              <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-10 max-w-2xl">
                Selama lebih dari 25 tahun, Fiat Justitia telah mendampingi klien terpilih dalam menghadapi tantangan hukum yang paling kompleks di Indonesia dengan keteguhan, keahlian, dan integritas tanpa kompromi.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/kontak" className="inline-flex justify-center items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white px-8 py-4 rounded-xl font-bold shadow-[0_4px_20px_rgba(26,140,255,0.3)] hover:shadow-[0_6px_25px_rgba(26,140,255,0.4)] hover:-translate-y-1 transition-all duration-300">
                  Konsultasi Gratis <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/layanan" className="inline-flex justify-center items-center gap-2 bg-transparent text-white px-8 py-4 rounded-xl font-bold border border-white/20 hover:border-white/40 hover:bg-white/5 transition-colors">
                  Lihat Layanan Kami
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-card relative -mt-10 mx-6 rounded-3xl z-20 shadow-xl overflow-hidden border border-white/8">
        <div className="max-w-7xl mx-auto px-8 py-12 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`text-center ${idx % 2 !== 0 ? 'border-l border-white/10 md:border-none' : 'border-none'} ${idx > 1 ? 'md:border-l md:border-white/10' : ''}`}
              >
                <div className="text-3xl md:text-5xl font-extrabold text-blue-500 mb-2">{stat.value}</div>
                <div className="text-slate-300 text-sm md:text-base font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="mb-4 inline-flex items-center justify-center gap-2"
            >
              <span className="text-blue-500 font-bold tracking-widest text-sm uppercase">— NILAI KAMI —</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="text-3xl md:text-5xl font-bold bg-gradient-to-br from-white via-blue-100 to-blue-400 bg-clip-text text-transparent mb-6"
            >
              Mengapa Memilih Kami
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="text-lg text-slate-400"
            >
              Dedikasi kami adalah memberikan hasil maksimal melalui pendekatan hukum yang strategis dan inovatif.
            </motion.p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: "Integritas Tanpa Kompromi", desc: "Kami menjunjung tinggi etika profesi dan kerahasiaan klien sebagai prioritas absolut dalam setiap penugasan." },
              { title: "Keahlian Terdepan", desc: "Tim pengacara kami terdiri dari para ahli yang diakui dengan spesialisasi mendalam di bidangnya masing-masing." },
              { title: "Dedikasi Penuh", desc: "Kami tidak sekadar menangani kasus; kami menjadi mitra strategis yang melindungi kepentingan jangka panjang Anda." }
            ].map((value, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="text-center p-8 rounded-2xl bg-card border border-white/8 hover:border-blue-500/30 transition-colors"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-center justify-center text-2xl font-bold mb-6">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-slate-400 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Practice Areas */}
      <section className="py-24 md:py-32 bg-[#0d1117] border-y border-white/8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                className="mb-4 inline-flex items-center gap-2"
              >
                <span className="text-blue-500 font-bold tracking-widest text-sm uppercase">— LAYANAN —</span>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                className="text-3xl md:text-5xl font-bold bg-gradient-to-br from-white via-blue-100 to-blue-400 bg-clip-text text-transparent mb-6"
              >
                Bidang Keahlian Kami
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                className="text-lg text-slate-400"
              >
                Solusi hukum terpadu untuk individu dan korporasi.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Link href="/layanan" className="inline-flex items-center gap-2 text-blue-500 font-semibold hover:text-blue-400 transition-colors">
                Lihat Semua Layanan <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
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
