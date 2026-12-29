import { useEffect } from 'react';
import { CheckCircle2, FileText, X, XCircle } from 'lucide-react';
import { FACILITY_INFO, type InmateRecord } from '../data/lapasData';

interface InmateDetailModalProps {
  inmate: InmateRecord | null;
  onClose: () => void;
}

export function InmateDetailModal({ inmate, onClose }: InmateDetailModalProps) {
  useEffect(() => {
    if (!inmate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inmate, onClose]);

  if (!inmate) return null;

  const isVisitable = inmate.kunjungan === 'BISA DIKUNJUNGI';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D2448]/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-white/10 flex items-start justify-between gap-4 bg-[#0D2448] text-white">
          <div>
            <p className="font-mono text-xs font-medium text-[#D4B06A] tabular-nums">
              NO. REGISTRASI {inmate.noRegistrasi}
            </p>
            <h3 id="detail-modal-title" className="mt-1 text-xl font-bold text-white">
              {inmate.nama}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail tahanan"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div
            className={`p-4 rounded-lg border flex items-start gap-3 ${
              isVisitable
                ? 'bg-[#F0FDF4] border-[#BBF7D0]'
                : 'bg-[#FEF2F2] border-[#FECACA]'
            }`}
          >
            {isVisitable ? (
              <CheckCircle2 className="w-5 h-5 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="w-5 h-5 text-[#991B1B] mt-0.5 shrink-0" aria-hidden="true" />
            )}
            <div>
              <p
                className={`text-sm font-semibold ${
                  isVisitable ? 'text-[#14532D]' : 'text-[#991B1B]'
                }`}
              >
                {inmate.kunjungan}
              </p>
              <p className="mt-1 text-xs text-slate-700 leading-relaxed">
                {inmate.keteranganTambahan ||
                  (isVisitable
                    ? 'Keluarga dapat mengunjungi pada hari Selasa atau Kamis pukul 10.00–15.00 WIB dengan membawa KTP asli dan surat izin kunjungan.'
                    : 'Kunjungan belum dapat dilakukan. Silakan konfirmasi ke loket registrasi atau instansi penahan.')}
              </p>
            </div>
          </div>

          <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Pasal Pidana</dt>
              <dd className="font-mono font-medium text-[#0F172A] tabular-nums text-right">
                {inmate.pasalPidana}
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Status Tahanan</dt>
              <dd className="font-medium text-[#0F172A] text-right">{inmate.statusTahanan}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Surat Izin Mengunjungi Dari</dt>
              <dd className="font-semibold text-[#0D2448] text-right">{inmate.izinDari}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Jadwal Kunjungan</dt>
              <dd className="font-mono text-xs text-[#0F172A] tabular-nums text-right">
                Selasa & Kamis · 10.00–15.00 WIB
              </dd>
            </div>
          </dl>

          <div className="p-4 rounded-lg bg-[#F3F4F6] border border-slate-200 flex items-start gap-2.5">
            <FileText className="w-4 h-4 text-[#0D2448] mt-0.5 shrink-0" aria-hidden="true" />
            <div className="text-xs text-slate-700 leading-relaxed">
              <strong className="text-[#0D2448]">Dokumen wajib di loket:</strong> Tunjukkan{' '}
              <strong>KTP asli</strong> pengunjung dan <strong>Surat Izin Kunjungan</strong> dari{' '}
              <strong>{inmate.izinDari}</strong> di {FACILITY_INFO.shortName}.
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-[#F3F4F6] flex items-center justify-end gap-3">
          <a
            href="#barang-kunjungan"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[#0D2448] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
          >
            Lihat Aturan Barang Titipan
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[#0D2448] bg-[#D4B06A] hover:bg-[#C5A058] rounded-lg transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
