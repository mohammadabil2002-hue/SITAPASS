import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Link2,
  Loader2,
  Unlink,
  X,
} from 'lucide-react';
import type { InmateRecord } from '../data/lapasData';
import { buildCsvTemplate } from '../utils/googleSheets';

interface GoogleSheetModalProps {
  isOpen: boolean;
  currentUrl: string;
  envUrlConfigured: boolean;
  isSyncing: boolean;
  lastSyncedAt: Date | null;
  syncError: string;
  inmatesForTemplate: InmateRecord[];
  onConnect: (url: string) => Promise<boolean>;
  onDisconnect: () => void;
  onClose: () => void;
}

export function GoogleSheetModal({
  isOpen,
  currentUrl,
  envUrlConfigured,
  isSyncing,
  lastSyncedAt,
  syncError,
  inmatesForTemplate,
  onConnect,
  onDisconnect,
  onClose,
}: GoogleSheetModalProps) {
  const [urlDraft, setUrlDraft] = useState(currentUrl);
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setUrlDraft(currentUrl);
    setLocalError('');
  }, [isOpen, currentUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    if (!urlDraft.trim()) {
      setLocalError('Tempelkan tautan Google Sheets terlebih dahulu.');
      return;
    }
    const ok = await onConnect(urlDraft.trim());
    if (ok) {
      onClose();
    }
  };

  const handleDownloadTemplate = () => {
    const csv = buildCsvTemplate(inmatesForTemplate);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'template-data-tahanan-lpp-malang.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const displayedError = localError || syncError;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D2448]/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#0D2448] text-white">
          <div className="flex items-center gap-2.5">
            <Link2 className="w-4 h-4 text-[#D4B06A]" aria-hidden="true" />
            <h3 id="sheet-modal-title" className="text-lg font-bold text-white">
              Hubungkan Google Sheets
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengaturan Google Sheets"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto">
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0D2448]">
              Cara Menghubungkan (3 Langkah)
            </p>
            <ol className="text-xs sm:text-sm text-slate-700 space-y-1.5 list-decimal list-inside">
              <li>
                Unduh template di bawah lalu impor ke Google Sheets (atau buat kolom:{' '}
                <span className="font-mono text-[11px] bg-white px-1.5 py-0.5 rounded border border-slate-200">
                  noRegistrasi, nama, pasalPidana, statusTahanan, kunjungan, izinDari, keteranganTambahan
                </span>
                ).
              </li>
              <li>
                Di Google Sheets, buka{' '}
                <strong className="text-[#0D2448]">File → Share → Publish to web</strong>, pilih
                sheet data tahanan dan ubah format ke{' '}
                <strong className="text-[#0D2448]">Comma-separated values (.csv)</strong>, lalu
                klik <strong className="text-[#0D2448]">Publish</strong>.
              </li>
              <li>
                Salin tautan yang muncul, lalu tempelkan pada kolom di bawah ini.
              </li>
            </ol>

            <div className="pt-1 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0D2448] bg-white border border-slate-300 rounded-md hover:bg-slate-100 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Unduh Template CSV
              </button>
              <a
                href="https://sheets.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-100"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                Buka Google Sheets
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label
                htmlFor="google-sheet-url-input"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Tautan CSV Google Sheets
              </label>
              <input
                id="google-sheet-url-input"
                type="url"
                value={urlDraft}
                onChange={(e) => setUrlDraft(e.target.value)}
                placeholder="https://docs.google.com/spreadsheets/d/e/.../pub?output=csv"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0D2448] focus:ring-2 focus:ring-[#D4B06A]/40"
              />
            </div>

            {currentUrl && lastSyncedAt && !displayedError && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] bg-[#F0FDF4] border border-[#BBF7D0] px-3 py-2 rounded-lg w-full">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Terhubung & terakhir disinkronkan pukul{' '}
                {lastSyncedAt.toLocaleTimeString('id-ID', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            )}

            {displayedError && (
              <p className="p-3 text-xs font-medium text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg">
                {displayedError}
              </p>
            )}

            <p className="text-[11px] leading-relaxed text-slate-500">
              Catatan: Tautan yang disimpan di sini aktif pada browser ini. Agar{' '}
              <strong className="text-slate-700">semua pengunjung di Vercel</strong> otomatis
              terhubung ke Google Sheet yang sama, tambahkan Environment Variable{' '}
              <span className="font-mono text-[#0D2448] bg-slate-100 px-1 py-0.5 rounded">
                VITE_GOOGLE_SHEET_CSV_URL
              </span>{' '}
              di pengaturan Vercel dengan tautan CSV tersebut.
              {envUrlConfigured && (
                <span className="block mt-1 text-[#14532D] font-medium">
                  Environment variable VITE_GOOGLE_SHEET_CSV_URL sudah terdeteksi aktif.
                </span>
              )}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
              {currentUrl ? (
                <button
                  type="button"
                  onClick={() => {
                    onDisconnect();
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#991B1B] bg-white border border-[#FECACA] hover:bg-[#FEF2F2] rounded-lg cursor-pointer"
                >
                  <Unlink className="w-3.5 h-3.5" aria-hidden="true" />
                  Putuskan Koneksi
                </button>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSyncing}
                  className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-[#0D2448] bg-[#D4B06A] hover:bg-[#C5A058] disabled:opacity-60 rounded-lg cursor-pointer"
                >
                  {isSyncing && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />}
                  {isSyncing ? 'Menarik Data...' : 'Hubungkan & Tarik Data'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
