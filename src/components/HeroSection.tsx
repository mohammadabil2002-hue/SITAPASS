import {
  Calendar,
  Clock,
  FileCheck2,
  HelpCircle,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  totalInmates: number;
  visitableCount: number;
}

export function HeroSection({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  totalInmates,
  visitableCount,
}: HeroSectionProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  const serviceCards = [
    {
      href: '#daftar-tahanan',
      title: 'Informasi Tahanan',
      description: 'Informasi penerimaan tahanan.',
      icon: Users,
    },
    {
      href: '#jadwal-alamat',
      title: 'Jadwal Kunjungan',
      description: 'Panduan waktu pelayanan.',
      icon: Calendar,
    },
    {
      href: '#barang-kunjungan',
      title: 'Syarat Kunjungan',
      description: 'Persyaratan administrasi.',
      icon: FileCheck2,
    },
    {
      href: '#pusat-bantuan',
      title: 'Pusat Bantuan',
      description: 'Informasi dan pertanyaan.',
      icon: HelpCircle,
    },
  ];

  const operationalItems = [
    {
      title: 'Jam operasional pelayanan',
      detail: 'Selasa & Kamis · 10.00 – 15.00 WIB',
      icon: Clock,
      href: '#jadwal-alamat',
    },
    {
      title: 'Prosedur pendaftaran kunjungan',
      detail: 'Loket kunjungan dengan KTP asli & surat izin instansi penahan',
      icon: FileCheck2,
      href: '#prosedur',
    },
    {
      title: 'Ketentuan keamanan dan tata tertib',
      detail: 'Pemeriksaan barang titipan (maks. 3 kg plastik bening) & berpakaian sopan',
      icon: ShieldCheck,
      href: '#barang-kunjungan',
    },
  ];

  return (
    <>
      {/* Top Navy Search Banner matching SIPENA design */}
      <section id="top" className="bg-[#0D2448] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-12 sm:pb-14">
          <p className="text-xs sm:text-sm font-medium text-[#D4B06A]">
            Sistem Informasi Tahanan Lapas
          </p>

          <h1 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight [text-wrap:balance]">
            Selamat Datang di Informasi Layanan Kunjungan LPP Malang
          </h1>

          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            Akses informasi tahanan dan panduan pelayanan kunjungan dengan mudah.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-3">
            <div className="relative">
              <Search
                className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari nama atau kode pencarian..."
                aria-label="Cari nama tahanan atau kode registrasi"
                className="w-full pl-12 pr-4 py-3.5 text-sm sm:text-base bg-white text-[#0F172A] placeholder:text-slate-400 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#D4B06A]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 text-sm sm:text-base font-semibold text-[#0D2448] bg-[#D4B06A] hover:bg-[#C5A058] rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B06A]"
            >
              Cari Informasi Tahanan
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300">
            <span>
              Tercatat{' '}
              <strong className="font-mono font-semibold text-white tabular-nums">
                {totalInmates}
              </strong>{' '}
              data tahanan
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="font-mono font-semibold text-[#D4B06A] tabular-nums">
                {visitableCount}
              </strong>{' '}
              bisa dikunjungi
            </span>
            <span aria-hidden="true">·</span>
            <span>LPP Kelas IIA Malang</span>
          </div>
        </div>
      </section>

      {/* Layanan Informasi & Informasi Pelayanan on Abu Muda (#F3F4F6) */}
      <section className="bg-[#F3F4F6] border-b border-slate-200 py-10 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Layanan Informasi — 4 White Cards */}
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0D2448]">Layanan Informasi</h2>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {serviceCards.map((card) => {
                const Icon = card.icon;
                return (
                  <a
                    key={card.title}
                    href={card.href}
                    className="group bg-white border border-slate-200 hover:border-[#0D2448]/35 rounded-xl p-6 transition-colors duration-150 block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2448]"
                  >
                    <Icon
                      className="w-6 h-6 text-[#0D2448] group-hover:text-[#B89246] transition-colors"
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 text-base font-bold text-[#0D2448]">{card.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{card.description}</p>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Informasi Pelayanan — 3 Key Operational Highlights */}
          <div id="informasi-pelayanan">
            <h2 className="text-lg sm:text-xl font-bold text-[#0D2448]">Informasi Pelayanan</h2>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 bg-white border border-slate-200 rounded-xl divide-y md:divide-y-0 md:divide-x divide-slate-200">
              {operationalItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.title}
                    href={item.href}
                    className="p-5 flex items-start gap-3.5 hover:bg-slate-50 transition-colors first:rounded-t-xl md:first:rounded-l-xl md:first:rounded-tr-none last:rounded-b-xl md:last:rounded-r-xl md:last:rounded-bl-none"
                  >
                    <Icon className="w-5 h-5 text-[#B89246] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-bold text-[#0D2448]">{item.title}</h3>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
