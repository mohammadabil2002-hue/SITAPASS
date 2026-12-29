import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  Link2,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import type { InmateRecord } from '../data/lapasData';

interface InmateRegistrySectionProps {
  inmates: InmateRecord[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectInmate: (inmate: InmateRecord) => void;
  onAddNew: () => void;
  onEditInmate: (inmate: InmateRecord) => void;
  onDeleteInmate: (id: string) => void;
  onResetDefaults: () => void;
  isCustomized: boolean;
  sheetConnected: boolean;
  sheetSyncing: boolean;
  sheetError: string;
  sheetLastSyncedAt: Date | null;
  onOpenSheetModal: () => void;
  onSyncSheet: () => void;
}

type StatusFilter = 'ALL' | 'BISA' | 'TIDAK';

function normalizeRegQuery(text: string): string {
  return text.toLowerCase().replace(/^all\b/g, 'aii').trim();
}

export function InmateRegistrySection({
  inmates,
  searchQuery,
  onSearchChange,
  onSelectInmate,
  onAddNew,
  onEditInmate,
  onDeleteInmate,
  onResetDefaults,
  isCustomized,
  sheetConnected,
  sheetSyncing,
  sheetError,
  sheetLastSyncedAt,
  onOpenSheetModal,
  onSyncSheet,
}: InmateRegistrySectionProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [staffMode, setStaffMode] = useState(false);

  const filteredInmates = useMemo(() => {
    const rawQuery = searchQuery.toLowerCase().trim();
    const normalizedQuery = normalizeRegQuery(searchQuery);

    return inmates.filter((item) => {
      const matchesStatus =
        statusFilter === 'ALL'
          ? true
          : statusFilter === 'BISA'
            ? item.kunjungan === 'BISA DIKUNJUNGI'
            : item.kunjungan === 'TIDAK BISA DIKUNJUNGI';

      if (!matchesStatus) return false;
      if (!rawQuery) return true;

      const searchable = [
        item.noRegistrasi,
        item.nama,
        item.pasalPidana,
        item.statusTahanan,
        item.kunjungan,
        item.izinDari,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(rawQuery) || searchable.includes(normalizedQuery);
    });
  }, [inmates, searchQuery, statusFilter]);

  const counts = useMemo(() => {
    const bisa = inmates.filter((i) => i.kunjungan === 'BISA DIKUNJUNGI').length;
    const tidak = inmates.length - bisa;
    return { total: inmates.length, bisa, tidak };
  }, [inmates]);

  return (
    <section id="daftar-tahanan" className="py-12 lg:py-16 border-b border-slate-200 bg-[#F3F4F6]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#B89246]">
              01. Informasi Tahanan
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0D2448] [text-wrap:balance]">
              Daftar Tahanan & Status Kunjungan
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              Periksa nomor registrasi, nama tahanan, pasal pidana, status tahanan, keterangan
              kunjungan, dan asal instansi surat izin mengunjungi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setStaffMode((prev) => !prev)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                staffMode
                  ? 'bg-[#0D2448] text-white border-[#0D2448]'
                  : 'bg-white text-[#0D2448] border-slate-300 hover:bg-slate-50'
              }`}
            >
              {staffMode ? 'Tutup Mode Kelola Data' : 'Kelola Data (Petugas)'}
            </button>

            {staffMode && (
              <>
                <button
                  type="button"
                  onClick={onOpenSheetModal}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    sheetConnected
                      ? 'bg-[#F0FDF4] text-[#14532D] border-[#BBF7D0] hover:bg-[#DCFCE7]'
                      : 'bg-white text-[#0D2448] border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {sheetConnected ? 'Google Sheet Terhubung' : 'Hubungkan Google Sheet'}
                </button>

                {sheetConnected && (
                  <button
                    type="button"
                    onClick={onSyncSheet}
                    disabled={sheetSyncing}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-white text-[#0D2448] border border-slate-300 hover:bg-slate-50 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${sheetSyncing ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    Muat Ulang
                  </button>
                )}

                <button
                  type="button"
                  onClick={onAddNew}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#D4B06A] text-[#0D2448] hover:bg-[#C5A058] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Tambah Tahanan
                </button>
              </>
            )}

            {staffMode && isCustomized && !sheetConnected && (
              <button
                type="button"
                onClick={onResetDefaults}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset Contoh
              </button>
            )}
          </div>
        </div>

        {staffMode && sheetError && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs text-[#991B1B]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{sheetError}</span>
          </div>
        )}

        {staffMode && sheetConnected && !sheetError && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-2.5 text-xs text-[#14532D]">
            <span>
              Tabel tersinkronisasi dari Google Sheets
              {sheetLastSyncedAt
                ? ` (diperbarui pukul ${sheetLastSyncedAt.toLocaleTimeString('id-ID', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })})`
                : ''}
              . Edit langsung di Google Sheets lalu klik <strong>Muat Ulang</strong> untuk melihat perubahan.
            </span>
          </div>
        )}

        {/* Search & Filter Controls */}
        <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-xl">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari nama tahanan, no. registrasi (cth: AII 38/26), pasal, atau izin dari..."
              aria-label="Filter daftar tahanan"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0D2448] focus:ring-2 focus:ring-[#D4B06A]/40"
            />
          </div>

          <div
            role="group"
            aria-label="Filter status kunjungan"
            className="inline-flex items-center p-1 bg-slate-200/90 rounded-lg self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setStatusFilter('ALL')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                statusFilter === 'ALL'
                  ? 'bg-[#0D2448] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#0D2448]'
              }`}
            >
              Semua ({counts.total})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('BISA')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                statusFilter === 'BISA'
                  ? 'bg-white text-[#14532D] shadow-xs'
                  : 'text-slate-700 hover:text-[#0D2448]'
              }`}
            >
              Bisa Dikunjungi ({counts.bisa})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('TIDAK')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                statusFilter === 'TIDAK'
                  ? 'bg-white text-[#991B1B] shadow-xs'
                  : 'text-slate-700 hover:text-[#0D2448]'
              }`}
            >
              Belum Bisa ({counts.tidak})
            </button>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="mt-6 hidden md:block bg-white border border-slate-200 rounded-xl overflow-hidden">
          {filteredInmates.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#163266] bg-[#0D2448] text-xs font-semibold text-white">
                    <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                      No Registrasi
                    </th>
                    <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                      Nama Tahanan
                    </th>
                    <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                      Pasal Pidana
                    </th>
                    <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                      Status Tahanan
                    </th>
                    <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                      Keterangan Kunjungan
                    </th>
                    <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                      Surat Izin Dari
                    </th>
                    <th scope="col" className="py-3.5 px-4 text-right whitespace-nowrap">
                      Tindakan
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {filteredInmates.map((item) => {
                    const isVisitable = item.kunjungan === 'BISA DIKUNJUNGI';
                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-slate-50 transition-colors duration-100"
                      >
                        <td className="py-4 px-4 font-mono text-xs font-semibold text-[#0D2448] tabular-nums whitespace-nowrap">
                          {item.noRegistrasi}
                        </td>
                        <td className="py-4 px-4 font-semibold text-[#0F172A]">{item.nama}</td>
                        <td className="py-4 px-4 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                          {item.pasalPidana}
                        </td>
                        <td className="py-4 px-4 text-slate-700 font-medium">
                          {item.statusTahanan}
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md border ${
                              isVisitable
                                ? 'bg-[#F0FDF4] text-[#14532D] border-[#BBF7D0]'
                                : 'bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]'
                            }`}
                          >
                            {isVisitable ? (
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            )}
                            {item.kunjungan}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-slate-700 text-xs sm:text-sm max-w-[210px]">
                          {item.izinDari}
                        </td>
                        <td className="py-4 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onSelectInmate(item)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0D2448] bg-white border border-slate-200 hover:border-[#D4B06A] hover:bg-[#D4B06A]/15 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                              Detail
                            </button>

                            {staffMode && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => onEditInmate(item)}
                                  aria-label={`Ubah data ${item.nama}`}
                                  className="inline-flex items-center justify-center w-8 h-8 text-slate-600 hover:text-[#0D2448] border border-slate-200 rounded-md hover:bg-slate-100 cursor-pointer"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onDeleteInmate(item.id)}
                                  aria-label={`Hapus data ${item.nama}`}
                                  className="inline-flex items-center justify-center w-8 h-8 text-[#991B1B] border border-slate-200 rounded-md hover:bg-[#FEF2F2] cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center">
              <p className="text-base font-semibold text-[#0D2448]">
                Data tahanan tidak ditemukan
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Periksa kembali ejaan nama atau nomor registrasi yang Anda masukkan.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  setStatusFilter('ALL');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold text-[#0D2448] bg-[#D4B06A]/25 border border-[#D4B06A] rounded-lg hover:bg-[#D4B06A]/40 cursor-pointer"
              >
                Atur Ulang Pencarian
              </button>
            </div>
          )}
        </div>

        {/* Mobile Stacked Cards */}
        <div className="mt-6 space-y-3 md:hidden">
          {filteredInmates.length > 0 ? (
            filteredInmates.map((item) => {
              const isVisitable = item.kunjungan === 'BISA DIKUNJUNGI';
              return (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#0D2448] tabular-nums">
                        {item.noRegistrasi}
                      </p>
                      <h3 className="mt-0.5 text-base font-bold text-[#0F172A]">{item.nama}</h3>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded-md border shrink-0 ${
                        isVisitable
                          ? 'bg-[#F0FDF4] text-[#14532D] border-[#BBF7D0]'
                          : 'bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]'
                      }`}
                    >
                      {isVisitable ? (
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <XCircle className="w-3 h-3" aria-hidden="true" />
                      )}
                      {item.kunjungan}
                    </span>
                  </div>

                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-slate-200 text-xs">
                    <div>
                      <dt className="text-slate-500">Pasal Pidana</dt>
                      <dd className="mt-0.5 font-mono font-medium text-[#0F172A] tabular-nums">
                        {item.pasalPidana}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Status Tahanan</dt>
                      <dd className="mt-0.5 font-medium text-[#0F172A]">{item.statusTahanan}</dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-slate-500">Surat Izin Mengunjungi Dari</dt>
                      <dd className="mt-0.5 font-medium text-[#0F172A]">{item.izinDari}</dd>
                    </div>
                  </dl>

                  <div className="pt-2 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectInmate(item)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#0D2448] bg-[#F3F4F6] border border-slate-200 rounded-lg cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      Lihat Detail & Syarat Izin
                    </button>
                    {staffMode && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onEditInmate(item)}
                          aria-label={`Ubah data ${item.nama}`}
                          className="inline-flex items-center justify-center w-10 h-10 text-slate-600 border border-slate-200 rounded-lg cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteInmate(item.id)}
                          aria-label={`Hapus data ${item.nama}`}
                          className="inline-flex items-center justify-center w-10 h-10 text-[#991B1B] border border-slate-200 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
              <p className="text-sm font-semibold text-[#0D2448]">Data tahanan tidak ditemukan</p>
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  setStatusFilter('ALL');
                }}
                className="mt-3 px-4 py-2 text-xs font-semibold text-[#0D2448] bg-[#D4B06A]/25 border border-[#D4B06A] rounded-lg cursor-pointer"
              >
                Atur Ulang Pencarian
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
