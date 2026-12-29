import { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  Clock,
  Copy,
  HelpCircle,
  MapPin,
  PhoneCall,
  RotateCcw,
} from 'lucide-react';
import {
  FACILITY_INFO,
  FAMILY_PREP_CHECKLIST,
  HELP_CENTER_FAQS,
  INSPECTION_PROCEDURES,
} from '../data/lapasData';

interface ProceduresAndContactSectionProps {
  hotlineNumber: string;
}

const CHECKLIST_STORAGE_KEY = 'lpp_malang_family_checklist_v1';

function getTodayVisitStatus(): { isVisitDay: boolean; message: string } {
  const day = new Date().getDay();
  if (day === 2) {
    return {
      isVisitDay: true,
      message: 'Hari ini Selasa — Layanan kunjungan buka pukul 10.00 – 15.00 WIB.',
    };
  }
  if (day === 4) {
    return {
      isVisitDay: true,
      message: 'Hari ini Kamis — Layanan kunjungan buka pukul 10.00 – 15.00 WIB.',
    };
  }
  if (day === 0 || day === 1) {
    return {
      isVisitDay: false,
      message: 'Jadwal kunjungan terdekat: Selasa pukul 10.00 – 15.00 WIB.',
    };
  }
  if (day === 3) {
    return {
      isVisitDay: false,
      message: 'Jadwal kunjungan terdekat: Besok Kamis pukul 10.00 – 15.00 WIB.',
    };
  }
  return {
    isVisitDay: false,
    message: 'Jadwal kunjungan terdekat: Selasa depan pukul 10.00 – 15.00 WIB.',
  };
}

export function ProceduresAndContactSection({
  hotlineNumber,
}: ProceduresAndContactSectionProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [openFaqId, setOpenFaqId] = useState<string | null>(HELP_CENTER_FAQS[0]?.id ?? null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedHotline, setCopiedHotline] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage failures
    }
  }, [checkedIds]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${FACILITY_INFO.name}, ${FACILITY_INFO.address}`);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleCopyHotline = async () => {
    if (!hotlineNumber.trim()) return;
    try {
      await navigator.clipboard.writeText(hotlineNumber);
      setCopiedHotline(true);
      setTimeout(() => setCopiedHotline(false), 2000);
    } catch {
      setCopiedHotline(false);
    }
  };

  const visitStatus = getTodayVisitStatus();

  return (
    <>
      {/* Section 3: Prosedur Pendaftaran & Ketentuan Pemeriksaan */}
      <section id="prosedur" className="py-12 lg:py-16 border-b border-slate-200 bg-[#F3F4F6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#B89246]">
                03. Prosedur Pendaftaran & Tata Tertib
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0D2448] [text-wrap:balance]">
                Prosedur Pemeriksaan & Penitipan Barang
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl">
                Ikuti tahapan pendaftaran dan ketentuan keamanan di pos pemeriksaan agar kunjungan
                berjalan tertib.
              </p>

              <ol className="mt-6 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                {INSPECTION_PROCEDURES.map((proc) => (
                  <li key={proc.step} className="p-5 flex items-start gap-4">
                    <span className="font-mono text-sm font-bold text-[#B89246] tabular-nums pt-0.5 shrink-0">
                      {proc.step}.
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-[#0D2448]">{proc.title}</h3>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {proc.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200">
                  <div>
                    <h3 className="text-lg font-bold text-[#0D2448]">Daftar Periksa Keluarga</h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Tandai kelengkapan Anda sebelum menuju Lapas (
                      <span className="font-mono tabular-nums text-[#0D2448] font-semibold">
                        {checkedIds.length}/{FAMILY_PREP_CHECKLIST.length}
                      </span>{' '}
                      siap)
                    </p>
                  </div>
                  {checkedIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setCheckedIds([])}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0D2448] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      Ulangi
                    </button>
                  )}
                </div>

                <ul className="mt-4 space-y-2.5">
                  {FAMILY_PREP_CHECKLIST.map((item) => {
                    const checked = checkedIds.includes(item.id);
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => toggleCheck(item.id)}
                          aria-pressed={checked}
                          className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-start gap-3 cursor-pointer ${
                            checked
                              ? 'bg-[#0D2448]/[0.05] border-[#D4B06A] text-[#0D2448]'
                              : 'bg-[#F3F4F6] border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                              checked
                                ? 'bg-[#0D2448] border-[#0D2448] text-[#D4B06A]'
                                : 'bg-white border-slate-400'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" aria-hidden="true" />}
                          </span>
                          <span className="text-xs sm:text-sm leading-snug">{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Jadwal Kunjungan, Alamat & Hotline */}
      <section id="jadwal-alamat" className="py-12 lg:py-16 border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#B89246]">
              04. Jadwal & Lokasi Pelayanan
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0D2448] [text-wrap:balance]">
              Alamat, Jam Kunjungan & Hotline Registrasi
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Alamat */}
            <div className="bg-[#F3F4F6] border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0D2448]">
                  <MapPin className="w-4 h-4 text-[#B89246]" aria-hidden="true" />
                  Alamat Resmi
                </div>
                <h3 className="mt-3 text-base font-bold text-[#0D2448]">{FACILITY_INFO.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {FACILITY_INFO.address}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0D2448] bg-white border border-slate-300 hover:border-[#D4B06A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                      Alamat Disalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Salin Alamat
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Jam Kunjungan */}
            <div className="bg-[#F3F4F6] border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0D2448]">
                  <Clock className="w-4 h-4 text-[#B89246]" aria-hidden="true" />
                  Jam Kunjungan
                </div>

                <dl className="mt-4 bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 px-3.5">
                  {FACILITY_INFO.visitingDays.map((slot) => (
                    <div
                      key={slot.day}
                      className="py-3 flex items-center justify-between gap-4 text-sm"
                    >
                      <dt className="font-bold text-[#0D2448]">{slot.day}</dt>
                      <dd className="font-mono text-slate-700 tabular-nums">{slot.hours}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B89246]">
                    Jam Kunjungan Awal Bulan (Minggu Pertama)
                  </p>
                  <dl className="mt-2 bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 px-3.5">
                    <div className="py-2.5 flex items-center justify-between gap-4 text-sm">
                      <dt className="font-bold text-[#0D2448]">Sabtu</dt>
                      <dd className="font-mono text-slate-700 tabular-nums">10.00 – 15.00 WIB</dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4 text-sm">
                      <dt className="font-bold text-[#0D2448]">Minggu</dt>
                      <dd className="font-mono text-slate-700 tabular-nums">10.00 – 15.00 WIB</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <p
                  className={`text-xs font-semibold ${
                    visitStatus.isVisitDay ? 'text-[#14532D]' : 'text-slate-600'
                  }`}
                >
                  {visitStatus.message}
                </p>
              </div>
            </div>

            {/* Layanan Kunjungan & Hotline Registrasi */}
            <div className="bg-[#0D2448] text-white border border-[#163266] rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4B06A]">
                  <PhoneCall className="w-4 h-4 text-[#D4B06A]" aria-hidden="true" />
                  Layanan Kunjungan
                </div>

                <h3 className="mt-3 text-base font-bold text-white">Hotline Registrasi</h3>

                {hotlineNumber.trim() ? (
                  <p className="mt-2 font-mono text-lg font-bold text-[#D4B06A] tabular-nums">
                    {hotlineNumber}
                  </p>
                ) : (
                  <p className="mt-2 text-sm font-medium text-white">
                    {FACILITY_INFO.defaultHotlineLabel}
                  </p>
                )}

                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {FACILITY_INFO.defaultHotlineNote}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between gap-2">
                {hotlineNumber.trim() ? (
                  <button
                    type="button"
                    onClick={handleCopyHotline}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0D2448] bg-[#D4B06A] hover:bg-[#C5A058] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedHotline ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0D2448]" aria-hidden="true" />
                        Nomor Disalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Salin Nomor Hotline
                      </>
                    )}
                  </button>
                ) : (
                  <a
                    href="tel:089682007220"
                    className="text-xs font-semibold text-[#D4B06A] hover:underline underline-offset-4 font-mono tabular-nums"
                  >
                    Nomor Layanan. 089682007220
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Pusat Bantuan (FAQ Keluarga) */}
      <section id="pusat-bantuan" className="py-12 lg:py-16 bg-[#F3F4F6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3">
            <HelpCircle className="w-6 h-6 text-[#B89246] mt-1 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#B89246]">
                05. Pusat Bantuan
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0D2448]">
                Informasi & Pertanyaan Umum Keluarga
              </h2>
            </div>
          </div>

          <div className="mt-6 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {HELP_CENTER_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#0D2448]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#0D2448]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
