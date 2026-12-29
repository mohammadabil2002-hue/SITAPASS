import { useEffect, useMemo, useRef, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { InmateDetailModal } from './components/InmateDetailModal';
import { InmateRegistrySection } from './components/InmateRegistrySection';
import { ProceduresAndContactSection } from './components/ProceduresAndContactSection';
import { TopBar } from './components/TopBar';
import { VisitingGoodsSection } from './components/VisitingGoodsSection';
import { FACILITY_INFO, INITIAL_INMATES, type InmateRecord } from './data/lapasData';
import { DEFAULT_SHEET_URL, fetchInmatesFromSheet } from './utils/googleSheets';

export default function App() {
  const [inmates, setInmates] = useState<InmateRecord[]>(INITIAL_INMATES);
  const [inmateSearchQuery, setInmateSearchQuery] = useState('');
  const [selectedInmate, setSelectedInmate] = useState<InmateRecord | null>(null);

  const goodsSearchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!DEFAULT_SHEET_URL) return;

    let active = true;
    fetchInmatesFromSheet(DEFAULT_SHEET_URL)
      .then((records) => {
        if (active) {
          setInmates(records);
        }
      })
      .catch(() => {
        // Fallback silently to bundled data when sheet cannot be reached
      });

    return () => {
      active = false;
    };
  }, []);

  const visitableCount = useMemo(
    () => inmates.filter((item) => item.kunjungan === 'BISA DIKUNJUNGI').length,
    [inmates]
  );

  const handleOpenGoodsChecker = () => {
    const el = document.getElementById('barang-kunjungan');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        goodsSearchRef.current?.focus();
      }, 350);
    }
  };

  const handleHeroSearchSubmit = () => {
    const el = document.getElementById('daftar-tahanan');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F4F6] text-[#0F172A]">
      <TopBar onOpenGoodsChecker={handleOpenGoodsChecker} />

      <main className="flex-1">
        <HeroSection
          searchQuery={inmateSearchQuery}
          onSearchChange={setInmateSearchQuery}
          onSearchSubmit={handleHeroSearchSubmit}
          totalInmates={inmates.length}
          visitableCount={visitableCount}
        />

        <InmateRegistrySection
          inmates={inmates}
          searchQuery={inmateSearchQuery}
          onSearchChange={setInmateSearchQuery}
          onSelectInmate={(inmate) => setSelectedInmate(inmate)}
        />

        <VisitingGoodsSection searchInputRef={goodsSearchRef} />

        <ProceduresAndContactSection hotlineNumber="" />
      </main>

      <footer className="border-t border-white/10 bg-[#0D2448] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-300">
          <div>
            <p className="text-sm font-bold text-white">SITAPAS LPP KELAS IIA MALANG</p>
            <p className="mt-1">
              {FACILITY_INFO.name} — {FACILITY_INFO.address}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#daftar-tahanan" className="hover:text-[#D4B06A] hover:underline">
              Informasi Tahanan
            </a>
            <a href="#jadwal-alamat" className="hover:text-[#D4B06A] hover:underline">
              Jadwal Kunjungan
            </a>
            <a href="#barang-kunjungan" className="hover:text-[#D4B06A] hover:underline">
              Syarat Kunjungan
            </a>
            <a href="#pusat-bantuan" className="hover:text-[#D4B06A] hover:underline">
              Pusat Bantuan
            </a>
          </div>
        </div>
      </footer>

      <InmateDetailModal inmate={selectedInmate} onClose={() => setSelectedInmate(null)} />
    </div>
  );
}
