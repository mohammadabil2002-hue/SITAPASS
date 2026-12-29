import { useState } from 'react';
import { Landmark, Menu, X } from 'lucide-react';

interface TopBarProps {
  onOpenGoodsChecker: () => void;
}

export function TopBar({ onOpenGoodsChecker }: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#daftar-tahanan', label: 'Informasi Tahanan' },
    { href: '#jadwal-alamat', label: 'Jadwal Kunjungan' },
    { href: '#barang-kunjungan', label: 'Syarat Kunjungan' },
    { href: '#pusat-bantuan', label: 'Pusat Bantuan' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0D2448] border-b border-white/10 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B06A]"
        >
          <Landmark className="w-5 h-5 text-[#D4B06A] shrink-0" aria-hidden="true" />
          <span>SITAPAS LPP KELAS IIA MALANG</span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-200"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#D4B06A] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B06A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenGoodsChecker}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#0D2448] bg-[#D4B06A] hover:bg-[#C5A058] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B06A]"
          >
            Cek Bawaan
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0D2448] px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 rounded-md"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenGoodsChecker();
            }}
            className="w-full mt-2 px-4 py-2.5 text-sm font-semibold text-[#0D2448] bg-[#D4B06A] hover:bg-[#C5A058] rounded-lg text-center cursor-pointer"
          >
            Cek Bawaan
          </button>
        </div>
      )}
    </header>
  );
}
