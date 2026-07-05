import React from 'react';
import { Layout } from '@/components/Layout';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const milestones = [
    { year: "1998", title: "Pendirian Firma", desc: "Didirikan di Jakarta dengan fokus awal pada litigasi perdata." },
    { year: "2005", title: "Ekspansi Korporasi", desc: "Memenangkan sengketa korporasi berskala nasional pertama dan membuka divisi Hukum Korporasi." },
    { year: "2012", title: "Perluasan Jangkauan", desc: "Membuka kantor cabang di 5 kota besar di Indonesia untuk melayani klien nasional." },
    { year: "2020", title: "Transformasi Digital", desc: "Mengadopsi legal-tech terdepan untuk efisiensi penanganan kasus dan manajemen klien." },
    { year: "2024", title: "50+ Advokat Ahli", desc: "Berkembang menjadi firma hukum papan atas dengan lebih dari 50 pengacara bersertifikasi." },
  ];

  const missions = [
    "Memberikan representasi hukum yang tangguh, cerdas, dan bermartabat.",
    "Melindungi hak dan kepentingan klien melalui analisis hukum yang presisi.",
    "Mengedepankan penyelesaian masalah yang efisien tanpa mengorbankan kualitas.",
    "Berkontribusi pada perkembangan penegakan hukum yang adil di Indonesia."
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
            <span className="text-blue-500 font-bold tracking-widest text-sm uppercase">— TENTANG KAMI —</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="text-4xl md:text-6xl font-extrabold bg-gradient-to-br from-white via-blue-100 to-blue-400 bg-clip-text text-transparent mb-6"
          >
            Mengenal Fiat Justitia
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto"
          >
            Sejarah, visi, dan nilai-nilai yang mendasari Fiat Justitia.
          </motion.p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-4 inline-flex items-center gap-2">
                <span className="text-blue-500 font-bold tracking-widest text-sm uppercase">— VISI & MISI —</span>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-br from-white via-blue-100 to-blue-400 bg-clip-text text-transparent mb-6">Visi Kami</h2>
              <p className="text-2xl text-white font-medium leading-relaxed mb-12 border-l-4 border-blue-500 pl-6">
                "Menjadi firma hukum terkemuka yang memberikan solusi hukum terbaik dengan standar internasional."
              </p>
              
              <h2 className="text-3xl font-bold bg-gradient-to-br from-white via-blue-100 to-blue-400 bg-clip-text text-transparent mb-6">Misi Kami</h2>
              <ul className="space-y-4">
                {missions.map((mission, idx) => (
                  <li key={idx} className="flex gap-4 p-4 rounded-xl bg-card border border-white/5">
                    <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0" />
                    <span className="text-slate-300 leading-relaxed">{mission}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(26,140,255,0.15)] bg-card border border-white/10 aspect-square"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-blue-600/10 flex flex-col items-center justify-center text-white p-12 text-center border border-white/5 m-4 rounded-2xl">
                 <span className="text-7xl font-extrabold mb-4 text-blue-500/50">1998</span>
                 <p className="text-xl font-medium text-slate-200">Berdiri kuat membela keadilan selama lebih dari dua dekade.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-[#0d1117] border-t border-white/8">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="mb-4 inline-flex items-center justify-center gap-2"
            >
              <span className="text-blue-500 font-bold tracking-widest text-sm uppercase">— SEJARAH KAMI —</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="text-3xl md:text-5xl font-bold bg-gradient-to-br from-white via-blue-100 to-blue-400 bg-clip-text text-transparent mb-6"
            >
              Perjalanan Kami
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="text-lg text-slate-400"
            >
              Tonggak sejarah penting dalam pertumbuhan Fiat Justitia.
            </motion.p>
          </div>

          <div className="relative border-l-2 border-blue-500/30 pl-8 ml-4 md:pl-0 md:ml-0 md:border-none space-y-12">
            {/* Desktop Center Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-500/30 -translate-x-1/2" />
            
            {milestones.map((milestone, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative md:w-1/2 ${idx % 2 === 0 ? 'md:pr-12 md:mr-auto md:text-right' : 'md:pl-12 md:ml-auto'}`}
              >
                {/* Timeline Dot */}
                <div className={`absolute top-0 w-5 h-5 rounded-full bg-blue-500 ring-4 ring-blue-500/20 shadow-sm -left-[41px] md:left-auto md:top-6 ${idx % 2 === 0 ? 'md:-right-[10px]' : 'md:-left-[10px]'}`} />
                
                <div className="bg-card border border-white/8 p-6 rounded-2xl hover:border-blue-500/30 transition-colors">
                  <span className="inline-block py-1 px-3 rounded-full bg-blue-500/15 text-blue-300 font-bold text-sm mb-3">
                    {milestone.year}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">{milestone.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{milestone.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
