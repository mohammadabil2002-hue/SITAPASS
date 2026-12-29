import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GoogleSheetModal } from './components/GoogleSheetModal';
import { HeroSection } from './components/HeroSection';
import { InmateDetailModal } from './components/InmateDetailModal';
import { InmateFormModal } from './components/InmateFormModal';
import { InmateRegistrySection } from './components/InmateRegistrySection';
import { ProceduresAndContactSection } from './components/ProceduresAndContactSection';
import { TopBar } from './components/TopBar';
import { VisitingGoodsSection } from './components/VisitingGoodsSection';
import { FACILITY_INFO, INITIAL_INMATES, type InmateRecord } from './data/lapasData';
import { DEFAULT_SHEET_URL, fetchInmatesFromSheet } from './utils/googleSheets';

const INMATES_STORAGE_KEY = 'lpp_malang_inmates_v1';
const HOTLINE_STORAGE_KEY = 'lpp_malang_hotline_v1';
const SHEET_URL_STORAGE_KEY = 'lpp_malang_sheet_url_v1';

export default function App() {
  const [inmates, setInmates] = useState<InmateRecord[]>(() => {
    try {
      const saved = localStorage.getItem(INMATES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as InmateRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to defaults
    }
    return INITIAL_INMATES;
  });

  const [hotlineNumber, setHotlineNumber] = useState<string>(() => {
    try {
      return localStorage.getItem(HOTLINE_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [isCustomized, setIsCustomized] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(INMATES_STORAGE_KEY));
    } catch {
      return false;
    }
  });

  const [inmateSearchQuery, setInmateSearchQuery] = useState('');
  const [selectedInmate, setSelectedInmate] = useState<InmateRecord | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingInmate, setEditingInmate] = useState<InmateRecord | null>(null);

  const [sheetUrl, setSheetUrl] = useState<string>(() => {
    try {
      const savedUrl = localStorage.getItem(SHEET_URL_STORAGE_KEY);
      if (savedUrl !== null && savedUrl.trim()) return savedUrl.trim();
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_SHEET_URL;
  });
  const [sheetModalOpen, setSheetModalOpen] = useState(false);
  const [sheetSyncing, setSheetSyncing] = useState(false);
  const [sheetError, setSheetError] = useState('');
  const [sheetLastSyncedAt, setSheetLastSyncedAt] = useState<Date | null>(null);

  const goodsSearchRef = useRef<HTMLInputElement | null>(null);

  const syncFromSheet = useCallback(async (targetUrl: string): Promise<boolean> => {
    const cleanUrl = targetUrl.trim();
    if (!cleanUrl) return false;

    setSheetSyncing(true);
    setSheetError('');
    try {
      const records = await fetchInmatesFromSheet(cleanUrl);
      setInmates(records);
      setSheetLastSyncedAt(new Date());
      return true;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Gagal memuat data dari Google Sheets.';
      setSheetError(message);
      return false;
    } finally {
      setSheetSyncing(false);
    }
  }, []);

  useEffect(() => {
    if (sheetUrl) {
      void syncFromSheet(sheetUrl);
    }
  }, [sheetUrl, syncFromSheet]);

  useEffect(() => {
    try {
      if (isCustomized) {
        localStorage.setItem(INMATES_STORAGE_KEY, JSON.stringify(inmates));
      }
    } catch {
      // Ignore storage errors
    }
  }, [inmates, isCustomized]);

  useEffect(() => {
    try {
      localStorage.setItem(HOTLINE_STORAGE_KEY, hotlineNumber);
    } catch {
      // Ignore storage errors
    }
  }, [hotlineNumber]);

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

  const handleSaveInmate = (data: Omit<InmateRecord, 'id'>, existingId?: string) => {
    setIsCustomized(true);
    if (existingId) {
      setInmates((prev) =>
        prev.map((item) => (item.id === existingId ? { ...data, id: existingId } : item))
      );
    } else {
      const newRecord: InmateRecord = {
        ...data,
        id: `inmate-${Date.now()}`,
      };
      setInmates((prev) => [newRecord, ...prev]);
    }
  };

  const handleDeleteInmate = (id: string) => {
    setIsCustomized(true);
    setInmates((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetDefaults = () => {
    try {
      localStorage.removeItem(INMATES_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setIsCustomized(false);
    setInmates(INITIAL_INMATES);
  };

  const handleConnectSheet = async (url: string): Promise<boolean> => {
    const trimmed = url.trim();
    const ok = await syncFromSheet(trimmed);
    if (!ok) return false;

    setSheetUrl(trimmed);
    setIsCustomized(false);
    try {
      localStorage.setItem(SHEET_URL_STORAGE_KEY, trimmed);
      localStorage.removeItem(INMATES_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    return true;
  };

  const handleDisconnectSheet = () => {
    setSheetUrl('');
    setSheetError('');
    setSheetLastSyncedAt(null);
    try {
      localStorage.removeItem(SHEET_URL_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    handleResetDefaults();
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
          onAddNew={() => {
            setEditingInmate(null);
            setFormOpen(true);
          }}
          onEditInmate={(inmate) => {
            setEditingInmate(inmate);
            setFormOpen(true);
          }}
          onDeleteInmate={handleDeleteInmate}
          onResetDefaults={handleResetDefaults}
          isCustomized={isCustomized}
          sheetConnected={Boolean(sheetUrl)}
          sheetSyncing={sheetSyncing}
          sheetError={sheetError}
          sheetLastSyncedAt={sheetLastSyncedAt}
          onOpenSheetModal={() => setSheetModalOpen(true)}
          onSyncSheet={() => void syncFromSheet(sheetUrl)}
        />

        <VisitingGoodsSection searchInputRef={goodsSearchRef} />

        <ProceduresAndContactSection hotlineNumber={hotlineNumber} />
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

      <InmateFormModal
        isOpen={formOpen}
        editingInmate={editingInmate}
        hotlineNumber={hotlineNumber}
        onSaveInmate={handleSaveInmate}
        onUpdateHotline={setHotlineNumber}
        onClose={() => setFormOpen(false)}
      />

      <GoogleSheetModal
        isOpen={sheetModalOpen}
        currentUrl={sheetUrl}
        envUrlConfigured={Boolean(DEFAULT_SHEET_URL)}
        isSyncing={sheetSyncing}
        lastSyncedAt={sheetLastSyncedAt}
        syncError={sheetError}
        inmatesForTemplate={inmates}
        onConnect={handleConnectSheet}
        onDisconnect={handleDisconnectSheet}
        onClose={() => setSheetModalOpen(false)}
      />
    </div>
  );
}
