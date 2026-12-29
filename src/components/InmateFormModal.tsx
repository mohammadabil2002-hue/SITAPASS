import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { InmateRecord, VisitationStatus } from '../data/lapasData';

interface InmateFormModalProps {
  isOpen: boolean;
  editingInmate: InmateRecord | null;
  hotlineNumber: string;
  onSaveInmate: (data: Omit<InmateRecord, 'id'>, existingId?: string) => void;
  onUpdateHotline: (value: string) => void;
  onClose: () => void;
}

export function InmateFormModal({
  isOpen,
  editingInmate,
  hotlineNumber,
  onSaveInmate,
  onUpdateHotline,
  onClose,
}: InmateFormModalProps) {
  const [noRegistrasi, setNoRegistrasi] = useState('');
  const [nama, setNama] = useState('');
  const [pasalPidana, setPasalPidana] = useState('');
  const [statusTahanan, setStatusTahanan] = useState('');
  const [kunjungan, setKunjungan] = useState<VisitationStatus>('BISA DIKUNJUNGI');
  const [izinDari, setIzinDari] = useState('');
  const [keteranganTambahan, setKeteranganTambahan] = useState('');
  const [hotlineDraft, setHotlineDraft] = useState(hotlineNumber);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingInmate) {
      setNoRegistrasi(editingInmate.noRegistrasi);
      setNama(editingInmate.nama);
      setPasalPidana(editingInmate.pasalPidana);
      setStatusTahanan(editingInmate.statusTahanan);
      setKunjungan(editingInmate.kunjungan);
      setIzinDari(editingInmate.izinDari);
      setKeteranganTambahan(editingInmate.keteranganTambahan || '');
    } else {
      setNoRegistrasi('');
      setNama('');
      setPasalPidana('');
      setStatusTahanan('');
      setKunjungan('BISA DIKUNJUNGI');
      setIzinDari('');
      setKeteranganTambahan('');
    }
    setHotlineDraft(hotlineNumber);
    setError('');
  }, [isOpen, editingInmate, hotlineNumber]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noRegistrasi.trim() || !nama.trim() || !pasalPidana.trim() || !statusTahanan.trim() || !izinDari.trim()) {
      setError('Mohon lengkapi No. Registrasi, Nama, Pasal Pidana, Status Tahanan, dan Surat Izin Dari.');
      return;
    }

    onSaveInmate(
      {
        noRegistrasi: noRegistrasi.trim().toUpperCase(),
        nama: nama.trim().toUpperCase(),
        pasalPidana: pasalPidana.trim().toUpperCase(),
        statusTahanan: statusTahanan.trim().toUpperCase(),
        kunjungan,
        izinDari: izinDari.trim(),
        keteranganTambahan: keteranganTambahan.trim() || undefined,
      },
      editingInmate?.id
    );
    onUpdateHotline(hotlineDraft.trim());
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D2448]/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#0D2448] text-white">
          <h3 id="form-modal-title" className="text-lg font-bold text-white">
            {editingInmate ? 'Ubah Data Tahanan' : 'Tambah Data Tahanan Baru'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          {error && (
            <p className="p-3 text-xs font-medium text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg">
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="reg-input" className="block text-xs font-medium text-slate-700 mb-1">
                No. Registrasi *
              </label>
              <input
                id="reg-input"
                type="text"
                value={noRegistrasi}
                onChange={(e) => setNoRegistrasi(e.target.value)}
                placeholder="Contoh: AII 48/26"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0D2448]"
              />
            </div>

            <div>
              <label htmlFor="nama-input" className="block text-xs font-medium text-slate-700 mb-1">
                Nama Tahanan *
              </label>
              <input
                id="nama-input"
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Nama lengkap tahanan"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0D2448]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="pasal-input" className="block text-xs font-medium text-slate-700 mb-1">
                Pasal Pidana *
              </label>
              <input
                id="pasal-input"
                type="text"
                value={pasalPidana}
                onChange={(e) => setPasalPidana(e.target.value)}
                placeholder="Contoh: PENGGELAPAN / 492"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0D2448]"
              />
            </div>

            <div>
              <label htmlFor="status-input" className="block text-xs font-medium text-slate-700 mb-1">
                Status Tahanan *
              </label>
              <input
                id="status-input"
                type="text"
                value={statusTahanan}
                onChange={(e) => setStatusTahanan(e.target.value)}
                placeholder="Contoh: PLEDOI / TUNTUTAN 3 TH 6 BLN"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0D2448]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="kunjungan-select"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Keterangan Kunjungan *
              </label>
              <select
                id="kunjungan-select"
                value={kunjungan}
                onChange={(e) => setKunjungan(e.target.value as VisitationStatus)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#0D2448]"
              >
                <option value="BISA DIKUNJUNGI">BISA DIKUNJUNGI</option>
                <option value="TIDAK BISA DIKUNJUNGI">TIDAK BISA DIKUNJUNGI</option>
              </select>
            </div>

            <div>
              <label htmlFor="izin-input" className="block text-xs font-medium text-slate-700 mb-1">
                Surat Izin Mengunjungi Dari *
              </label>
              <input
                id="izin-input"
                type="text"
                value={izinDari}
                onChange={(e) => setIzinDari(e.target.value)}
                placeholder="Contoh: Kejaksaan Negeri Malang"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0D2448]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="catatan-input" className="block text-xs font-medium text-slate-700 mb-1">
              Keterangan Tambahan untuk Keluarga
            </label>
            <textarea
              id="catatan-input"
              rows={2}
              value={keteranganTambahan}
              onChange={(e) => setKeteranganTambahan(e.target.value)}
              placeholder="Informasi tambahan mengenai syarat surat izin atau status kunjungan..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0D2448]"
            />
          </div>

          <div className="pt-3 border-t border-slate-200">
            <label htmlFor="hotline-input" className="block text-xs font-medium text-slate-700 mb-1">
              Nomor Hotline Registrasi (Opsional)
            </label>
            <input
              id="hotline-input"
              type="text"
              value={hotlineDraft}
              onChange={(e) => setHotlineDraft(e.target.value)}
              placeholder="Contoh: 0812-xxxx-xxxx"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0D2448]"
            />
          </div>

          <div className="pt-3 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold text-[#0D2448] bg-[#D4B06A] hover:bg-[#C5A058] rounded-lg cursor-pointer"
            >
              {editingInmate ? 'Simpan Perubahan' : 'Simpan Data'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
