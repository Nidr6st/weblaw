import React from 'react';
import { Link } from 'wouter';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#070b10] text-slate-400 py-20 border-t border-white/8 relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
              <span className="text-white font-bold tracking-wider text-sm">FJ</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              Fiat Justitia
            </span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            Keadilan adalah Fondasi Kami, Kemenangan adalah Komitmen Kami. Mendampingi klien sejak 1998 dengan integritas tanpa kompromi.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-6">Tautan Cepat</h3>
          <ul className="space-y-4">
            <li><Link href="/" className="text-sm hover:text-white transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Beranda</Link></li>
            <li><Link href="/tentang" className="text-sm hover:text-white transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Tentang Kami</Link></li>
            <li><Link href="/layanan" className="text-sm hover:text-white transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Bidang Praktik</Link></li>
            <li><Link href="/tim" className="text-sm hover:text-white transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Tim Kami</Link></li>
          </ul>
        </div>

        {/* Practice Areas */}
        <div>
          <h3 className="text-white font-semibold mb-6">Bidang Praktik</h3>
          <ul className="space-y-4">
            <li><Link href="/layanan" className="text-sm hover:text-white transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Hukum Pidana</Link></li>
            <li><Link href="/layanan" className="text-sm hover:text-white transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Hukum Perdata</Link></li>
            <li><Link href="/layanan" className="text-sm hover:text-white transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Hukum Korporasi</Link></li>
            <li><Link href="/layanan" className="text-sm hover:text-white transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Hukum Properti</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-6">Kontak</h3>
          <ul className="space-y-4">
            <li className="flex gap-3 text-sm">
              <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
              <span>Gedung Fiat Justitia Lt. 25<br />Jl. Jend. Sudirman Kav. 52-53<br />Jakarta Selatan 12190</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-blue-500" />
              <span>+62 21 5150 8888</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-blue-500" />
              <span>info@fiatjustitia.co.id</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500">
          &copy; {new Date().getFullYear()} Fiat Justitia. Hak Cipta Dilindungi Undang-Undang.
        </p>
        <div className="flex gap-6">
          <Link href="#" className="text-sm text-slate-500 hover:text-white transition-colors">Privasi</Link>
          <Link href="#" className="text-sm text-slate-500 hover:text-white transition-colors">Syarat & Ketentuan</Link>
        </div>
      </div>
    </footer>
  );
}
