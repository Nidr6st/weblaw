import React, { useState } from 'react';
import { Layout } from '@/components/Layout';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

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
            <span className="text-blue-500 font-bold tracking-widest text-sm uppercase">— HUBUNGI KAMI —</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="text-4xl md:text-6xl font-extrabold bg-gradient-to-br from-white via-blue-100 to-blue-400 bg-clip-text text-transparent mb-6"
          >
            Jadwalkan Konsultasi
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto"
          >
            Diskusikan kebutuhan hukum Anda secara rahasia dengan tim advokat kami.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-12"
            >
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-br from-white via-blue-100 to-blue-400 bg-clip-text text-transparent mb-6">Informasi Kontak</h2>
                <p className="text-slate-400 leading-relaxed">
                  Tim kami siap memberikan asistensi hukum terbaik untuk Anda. Silakan hubungi kami melalui formulir, email, atau telepon.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex gap-4 p-6 rounded-2xl bg-card border border-white/8 hover:border-blue-500/30 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Kantor Utama</h3>
                    <p className="text-slate-400">Gedung Fiat Justitia Lt. 25<br />Jl. Jend. Sudirman Kav. 52-53<br />Jakarta Selatan 12190</p>
                  </div>
                </div>

                <div className="flex gap-4 p-6 rounded-2xl bg-card border border-white/8 hover:border-blue-500/30 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Telepon</h3>
                    <p className="text-slate-400">+62 21 5150 8888</p>
                  </div>
                </div>

                <div className="flex gap-4 p-6 rounded-2xl bg-card border border-white/8 hover:border-blue-500/30 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Email</h3>
                    <p className="text-slate-400">info@fiatjustitia.co.id</p>
                  </div>
                </div>

                <div className="flex gap-4 p-6 rounded-2xl bg-card border border-white/8 hover:border-blue-500/30 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Jam Operasional</h3>
                    <p className="text-slate-400">Senin–Jumat: 08.00–17.00 WIB</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="bg-card rounded-3xl p-8 md:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.4)] border border-white/10 relative">
                <div className="absolute inset-0 pointer-events-none rounded-3xl" style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1)' }} />
                
                <h3 className="text-2xl font-bold text-white mb-8">Kirim Pesan</h3>
                
                {submitted ? (
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl shadow-[0_4px_20px_rgba(26,140,255,0.3)]">✓</div>
                    <h4 className="text-xl font-bold text-white mb-2">Pesan Terkirim</h4>
                    <p className="text-slate-300">Terima kasih telah menghubungi Fiat Justitia. Tim kami akan segera merespons pesan Anda.</p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-blue-400 font-semibold text-sm hover:text-blue-300 hover:underline"
                    >
                      Kirim pesan lain
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-slate-300 mb-1.5">Nama Lengkap</label>
                      <input 
                        required
                        type="text" 
                        id="name" 
                        className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 outline-none transition-all"
                        placeholder="Masukkan nama lengkap Anda"
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-slate-300 mb-1.5">Email</label>
                        <input 
                          required
                          type="email" 
                          id="email" 
                          className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 outline-none transition-all"
                          placeholder="alamat@email.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-slate-300 mb-1.5">Nomor Telepon</label>
                        <input 
                          required
                          type="tel" 
                          id="phone" 
                          className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 outline-none transition-all"
                          placeholder="0812-xxxx-xxxx"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="service" className="block text-sm font-semibold text-slate-300 mb-1.5">Bidang Hukum</label>
                      <select 
                        id="service" 
                        className="w-full px-4 py-3 bg-[#131a26] rounded-xl border border-white/10 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 outline-none transition-all"
                      >
                        <option value="">Pilih bidang hukum yang sesuai</option>
                        <option value="pidana">Hukum Pidana</option>
                        <option value="perdata">Hukum Perdata</option>
                        <option value="korporasi">Hukum Korporasi</option>
                        <option value="ketenagakerjaan">Hukum Ketenagakerjaan</option>
                        <option value="properti">Hukum Properti</option>
                        <option value="keluarga">Hukum Keluarga</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-slate-300 mb-1.5">Pesan Singkat</label>
                      <textarea 
                        required
                        id="message" 
                        rows={4}
                        className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 outline-none transition-all resize-none"
                        placeholder="Jelaskan secara singkat perihal kebutuhan hukum Anda..."
                      ></textarea>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold py-4 rounded-xl shadow-[0_4px_20px_rgba(26,140,255,0.3)] hover:shadow-[0_6px_25px_rgba(26,140,255,0.4)] hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:hover:translate-y-0"
                    >
                      {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[400px] w-full bg-[#0d1117] border-t border-white/8 relative z-10">
        <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay pointer-events-none" />
        <iframe 
          src="https://maps.google.com/maps?q=Jl.+Jend.+Sudirman+Jakarta&output=embed" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(85%)' }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Lokasi Kantor Fiat Justitia"
        ></iframe>
      </section>
    </Layout>
  );
}
