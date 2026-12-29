import { useMemo, useState } from 'react';
import { Ban, CheckCircle2, Info, Search, Shirt, Utensils, XCircle } from 'lucide-react';
import {
  ALLOWED_CLOTHING_ITEMS,
  ALLOWED_FOOD_ITEMS,
  CLOTHING_NOTE,
  FOOD_ADDITIONAL_RULE,
  GOODS_SEARCH_INDEX,
  PROHIBITED_ITEMS,
} from '../data/lapasData';

interface VisitingGoodsSectionProps {
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
}

const QUICK_TEST_TERMS = ['telur', 'madu', 'mie instan', 'durian', 'jilbab', 'minuman'];

export function VisitingGoodsSection({ searchInputRef }: VisitingGoodsSectionProps) {
  const [itemQuery, setItemQuery] = useState('');

  const matchedGoods = useMemo(() => {
    const q = itemQuery.toLowerCase().trim();
    if (!q) return [];
    return GOODS_SEARCH_INDEX.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.detail.toLowerCase().includes(q) ||
        entry.keywords.some((kw) => kw.includes(q) || q.includes(kw))
    );
  }, [itemQuery]);

  return (
    <section id="barang-kunjungan" className="py-12 lg:py-16 border-b border-slate-200 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-[#B89246]">
            02. Syarat Kunjungan & Ketentuan Barang Titipan
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0D2448] [text-wrap:balance]">
            Informasi Barang Kunjungan Diperbolehkan & Dilarang
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            Pastikan seluruh makanan, pakaian, dan benda yang Anda bawa memenuhi aturan kemasan serta
            batas berat maksimal agar lolos pemeriksaan petugas di pos.
          </p>
        </div>

        {/* Interactive Item Checker */}
        <div className="mt-7 bg-[#F3F4F6] border border-slate-200 rounded-xl p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-[#0D2448]">
                Cek Barang Bawaan Sebelum Berangkat
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Ketik nama makanan atau barang (contoh: telur, madu, kue bolu, mie instan, durian,
                jilbab) untuk melihat status izin dan cara pengemasannya.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_TEST_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setItemQuery(term)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    itemQuery.toLowerCase() === term
                      ? 'bg-[#0D2448] text-white border-[#0D2448]'
                      : 'bg-white text-[#0D2448] border-slate-200 hover:border-[#D4B06A]'
                  }`}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={itemQuery}
              onChange={(e) => setItemQuery(e.target.value)}
              placeholder="Ketik nama barang yang ingin dititipkan..."
              aria-label="Cek status barang titipan kunjungan"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0D2448] focus:ring-2 focus:ring-[#D4B06A]/40"
            />
          </div>

          {itemQuery.trim() !== '' && (
            <div className="mt-4 pt-4 border-t border-slate-200">
              {matchedGoods.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {matchedGoods.map((entry) => {
                    const allowed = entry.status === 'DIPERBOLEHKAN';
                    return (
                      <div
                        key={entry.title}
                        className={`p-4 rounded-lg border bg-white ${
                          allowed ? 'border-[#BBF7D0]' : 'border-[#FECACA]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-bold text-[#0F172A]">{entry.title}</p>
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0 ${
                              allowed ? 'text-[#14532D]' : 'text-[#991B1B]'
                            }`}
                          >
                            {allowed ? (
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            {entry.status}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                          {entry.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-slate-600">
                  Barang <strong className="text-[#0F172A]">“{itemQuery}”</strong> tidak tercatat
                  secara spesifik pada daftar ringkas. Pastikan tidak berkuah keruh, bukan minuman,
                  bukan hasil fermentasi, dan konfirmasikan langsung kepada petugas di pos
                  pemeriksaan.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Section A & B */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* A. Barang Diperbolehkan */}
          <div className="lg:col-span-7 bg-[#F3F4F6] border border-slate-200 rounded-xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-200">
              <CheckCircle2 className="w-5 h-5 text-[#14532D] shrink-0" aria-hidden="true" />
              <h3 className="text-lg sm:text-xl font-bold text-[#0D2448]">
                A. Barang Titipan yang Diperbolehkan
              </h3>
            </div>

            {/* 1. Kategori Makanan */}
            <div className="mt-6 bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center gap-2">
                <Utensils className="w-4 h-4 text-[#B89246]" aria-hidden="true" />
                <h4 className="text-base font-bold text-[#0D2448]">1. Kategori Makanan</h4>
              </div>

              <ul className="mt-3 divide-y divide-slate-100">
                {ALLOWED_FOOD_ITEMS.map((item) => (
                  <li
                    key={item.id}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 text-sm"
                  >
                    <span className="text-slate-700 leading-relaxed">{item.text}</span>
                    {item.limit && (
                      <span className="text-xs font-mono font-medium text-[#14532D] shrink-0">
                        {item.limit}
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-4 p-3.5 rounded-lg bg-[#D4B06A]/15 border border-[#D4B06A]/50 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#0D2448] mt-0.5 shrink-0" aria-hidden="true" />
                <div className="text-xs sm:text-sm text-[#0D2448] leading-relaxed">
                  <strong>Ketentuan tambahan:</strong> {FOOD_ADDITIONAL_RULE}
                </div>
              </div>
            </div>

            {/* 2. Kategori Pakaian dan Benda */}
            <div className="mt-5 bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center gap-2">
                <Shirt className="w-4 h-4 text-[#B89246]" aria-hidden="true" />
                <h4 className="text-base font-bold text-[#0D2448]">
                  2. Kategori Pakaian dan Benda
                </h4>
              </div>

              <ul className="mt-3 divide-y divide-slate-100">
                {ALLOWED_CLOTHING_ITEMS.map((item) => (
                  <li
                    key={item.id}
                    className="py-2.5 flex items-baseline justify-between gap-4 text-sm"
                  >
                    <span className="text-slate-700">{item.text}</span>
                    {item.limit && (
                      <span className="font-mono text-xs font-semibold text-[#0D2448] tabular-nums shrink-0">
                        {item.limit}
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-xs text-slate-500 leading-relaxed">{CLOTHING_NOTE}</p>
            </div>
          </div>

          {/* B. Barang Tidak Diperbolehkan */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-200">
              <Ban className="w-5 h-5 text-[#991B1B] shrink-0" aria-hidden="true" />
              <h3 className="text-lg sm:text-xl font-bold text-[#0D2448]">
                B. Barang yang Tidak Diperbolehkan
              </h3>
            </div>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              Barang di bawah ini dilarang masuk sebagai barang titipan. Jika terlanjur dibawa,
              barang wajib dititipkan di loker penitipan sebelum masuk area kunjungan.
            </p>

            <ul className="mt-4 divide-y divide-slate-100">
              {PROHIBITED_ITEMS.map((item) => (
                <li key={item.id} className="py-3.5">
                  <div className="flex items-start gap-2.5">
                    <XCircle
                      className="w-4 h-4 text-[#991B1B] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A] leading-snug">
                        {item.text}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{item.reason}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
