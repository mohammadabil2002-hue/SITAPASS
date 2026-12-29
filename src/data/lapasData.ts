export type VisitationStatus = 'BISA DIKUNJUNGI' | 'TIDAK BISA DIKUNJUNGI';

export interface InmateRecord {
  id: string;
  noRegistrasi: string;
  nama: string;
  pasalPidana: string;
  statusTahanan: string;
  kunjungan: VisitationStatus;
  izinDari: string;
  keteranganTambahan?: string;
}

export interface GoodsItem {
  id: string;
  text: string;
  limit?: string;
}

export interface GoodsLookupEntry {
  keywords: string[];
  title: string;
  status: 'DIPERBOLEHKAN' | 'TIDAK DIPERBOLEHKAN';
  category: string;
  detail: string;
}

export const FACILITY_INFO = {
  name: 'Lembaga Pemasyarakatan Perempuan Kelas IIA Malang',
  shortName: 'LPP Kelas IIA Malang',
  address: 'Jl. Kebonsari, Kebonsari, Kec. Sukun, Kota Malang, Jawa Timur 65149',
  visitingDays: [
    { day: 'Selasa', hours: '10.00 – 15.00 WIB' },
    { day: 'Kamis', hours: '10.00 – 15.00 WIB' },
  ],
  defaultHotlineLabel: 'Loket Layanan Kunjungan & Registrasi LPP Kelas IIA Malang',
  defaultHotlineNote:
    'Pendaftaran kunjungan dan konfirmasi nomor registrasi tahanan baru dilayani di Loket Kunjungan setiap hari Selasa & Kamis pukul 10.00–15.00 WIB.',
};

export const INITIAL_INMATES: InmateRecord[] = [
  {
    id: 'aii-38-26',
    noRegistrasi: 'AII 38/26',
    nama: 'NELLY TRILIAWATI',
    pasalPidana: 'TIPIKOR / 02',
    statusTahanan: 'PLEDOI',
    kunjungan: 'BISA DIKUNJUNGI',
    izinDari: 'Pengadilan Tipikor / Kejaksaan Negeri',
    keteranganTambahan:
      'Keluarga wajib membawa KTP asli serta surat izin kunjungan resmi dari instansi penahan yang bersangkutan.',
  },
  {
    id: 'aii-42-26',
    noRegistrasi: 'AII 42/26',
    nama: 'KHOIRUL HANI’IN',
    pasalPidana: 'PENGGELAPAN / 492',
    statusTahanan: 'TUNTUTAN 3 TH 6 BLN',
    kunjungan: 'BISA DIKUNJUNGI',
    izinDari: 'Kejaksaan Negeri / Pengadilan Negeri',
    keteranganTambahan:
      'Kunjungan dilayani pada hari Selasa atau Kamis pukul 10.00–15.00 WIB dengan menunjukkan KTP asli dan surat izin kunjungan.',
  },
  {
    id: 'aii-45-26',
    noRegistrasi: 'AII 45/26',
    nama: 'SITI RAHMAWATI',
    pasalPidana: 'PENIPUAN / 378',
    statusTahanan: 'TAHANAN BARU (MAPENALING)',
    kunjungan: 'BISA DIKUNJUNGI',
    izinDari: 'Menunggu Surat Izin Penyidik / Kejaksaan',
    keteranganTambahan:
      'Masih menjalani masa pengenalan lingkungan (Mapenaling) dan menunggu penerbitan surat izin kunjungan dari instansi penahan.',
  },
  {
    id: 'aii-47-26',
    noRegistrasi: 'AII 47/26',
    nama: 'DEWI ANGGRAINI',
    pasalPidana: 'NARKOTIKA / 112',
    statusTahanan: 'PENYIDIKAN POLRESTA',
    kunjungan: 'BISA DIKUNJUNGI',
    izinDari: 'Kepolisian (Polresta Malang Kota)',
    keteranganTambahan:
      'Wajib melampirkan surat izin mengunjungi yang diterbitkan oleh penyidik Kepolisian serta identitas KTP asli pengunjung.',
  },
];

export const ALLOWED_FOOD_ITEMS: GoodsItem[] = [
  {
    id: 'food-1',
    text: 'Camilan yang dibungkus plastik bening (termasuk camilan basah dan buah-buahan).',
    limit: 'Plastik bening',
  },
  {
    id: 'food-2',
    text: 'Madu harus kemasan botol dan masih tersegel.',
    limit: 'Botol tersegel',
  },
  {
    id: 'food-3',
    text: 'Kue basah dan makanan yang dibungkus daun diperbolehkan dengan kemasan plastik bening.',
    limit: 'Plastik bening',
  },
  {
    id: 'food-4',
    text: 'Telur rebus/asin sudah dikupas dan dibelah, dikemas plastik bening.',
    limit: 'Maksimal 1 kg',
  },
  {
    id: 'food-5',
    text: 'Kue bolu, lapis/brownies dipotong kecil-kecil, dikemas plastik bening.',
    limit: 'Potong kecil · plastik bening',
  },
  {
    id: 'food-6',
    text: 'Buah-buahan dikupas dan dipotong-potong, kemudian dikemas ke dalam plastik bening.',
    limit: 'Dikupas & dipotong',
  },
  {
    id: 'food-7',
    text: 'Vitamin, susu bubuk, permen dalam kemasan tersegel dan biskuit kaleng.',
    limit: 'Kemasan tersegel',
  },
];

export const FOOD_ADDITIONAL_RULE =
  'Barang bawaan keseluruhan yang dititipkan maksimal 3 kg dengan ketentuan yang berlaku.';

export const ALLOWED_CLOTHING_ITEMS: GoodsItem[] = [
  {
    id: 'cloth-1',
    text: 'Pakaian dalam',
    limit: 'Maksimal 3 pcs',
  },
  {
    id: 'cloth-2',
    text: 'Kaos kaki baru',
    limit: 'Maksimal 2 pasang',
  },
  {
    id: 'cloth-3',
    text: 'Jilbab / kerudung',
    limit: 'Maksimal 2 pcs',
  },
  {
    id: 'cloth-4',
    text: 'Handuk dan sarung',
    limit: 'Maksimal 1 pcs',
  },
  {
    id: 'cloth-5',
    text: 'Handuk ukuran sedang',
    limit: '1 pcs',
  },
  {
    id: 'cloth-6',
    text: 'Baju muslimah / atasan',
    limit: 'Maksimal 1 pcs',
  },
  {
    id: 'cloth-7',
    text: 'Sepatu / sandal',
    limit: 'Maksimal 1 pasang',
  },
  {
    id: 'cloth-8',
    text: 'Kacamata baca',
    limit: 'Maksimal 1 pcs',
  },
  {
    id: 'cloth-9',
    text: "Al-Qur'an, kitab",
    limit: 'Ukuran standar 1 pcs',
  },
  {
    id: 'cloth-10',
    text: 'Obat-obatan sesuai resep dokter',
    limit: 'Jumlah terbatas',
  },
];

export const CLOTHING_NOTE =
  'Seluruh barang pakaian, perlengkapan ibadah, dan obat-obatan wajib melalui pemeriksaan petugas di pos pemeriksaan serta mengikuti ketentuan batas jumlah yang berlaku.';

export const PROHIBITED_ITEMS: { id: string; text: string; reason: string }[] = [
  {
    id: 'ban-1',
    text: 'Segala makanan berkuah (berkuah keruh/gelap).',
    reason: 'Tidak lolos pemeriksaan visual keamanan',
  },
  {
    id: 'ban-2',
    text: 'Segala jenis minuman dalam bentuk apa pun.',
    reason: 'Termasuk air mineral, teh, kopi, sirup, dan kemasan botol/gelas',
  },
  {
    id: 'ban-3',
    text: 'Segala bentuk jelly / pudding / agar-agar.',
    reason: 'Berpotensi menyembunyikan benda terlarang',
  },
  {
    id: 'ban-4',
    text: 'Kecap, petis, saus, dan mayonaise dalam kemasan terpisah.',
    reason: 'Bumbu cair/pasta terpisah tidak diizinkan',
  },
  {
    id: 'ban-5',
    text: 'Kepiting / cumi / kerang / lobster.',
    reason: 'Makanan laut bercangkang/bertulang keras dilarang',
  },
  {
    id: 'ban-6',
    text: 'Tape / makanan fermentasi lainnya, mie instan, dan kacang kulit.',
    reason: 'Produk fermentasi, mie instan, serta kulit kacang dilarang',
  },
  {
    id: 'ban-7',
    text: 'Durian, nanas, anggur, kelengkeng, nangka, langsat, duku.',
    reason: 'Segala jenis buah yang dapat difermentasi',
  },
];

export const INSPECTION_PROCEDURES: { step: string; title: string; detail: string }[] = [
  {
    step: '01',
    title: 'Pendaftaran di Loket Kunjungan',
    detail:
      'Daftar di loket kunjungan dengan menunjukkan KTP asli dan surat izin kunjungan dari instansi penahan.',
  },
  {
    step: '02',
    title: 'Pemeriksaan Barang di Pos Pemeriksaan',
    detail: 'Seluruh barang bawaan diperiksa petugas di pos pemeriksaan.',
  },
  {
    step: '03',
    title: 'Penitipan Barang yang Tidak Diizinkan',
    detail:
      'Barang yang tidak diizinkan dititipkan di loker penitipan dan diambil kembali saat pulang.',
  },
  {
    step: '04',
    title: 'Pencatatan Makanan Titipan',
    detail: 'Makanan titipan dicatat atas nama tahanan dan nomor registrasinya.',
  },
  {
    step: '05',
    title: 'Tata Tertib & Etika Kunjungan',
    detail: 'Pengunjung berpakaian sopan dan mematuhi tata tertib selama kunjungan berlangsung.',
  },
];

export const FAMILY_PREP_CHECKLIST = [
  { id: 'prep-ktp', label: 'Membawa KTP asli pengunjung' },
  {
    id: 'prep-izin',
    label: 'Membawa Surat Izin Kunjungan asli dari instansi penahan (Kepolisian/Kejaksaan/Pengadilan)',
  },
  {
    id: 'prep-plastik',
    label: 'Mengemas makanan titipan dengan plastik bening (telur dikupas & dibelah, kue/buah dipotong kecil)',
  },
  {
    id: 'prep-berat',
    label: 'Memastikan total berat barang titipan keseluruhan tidak melebihi 3 kg',
  },
  {
    id: 'prep-pakaian',
    label: 'Berpakaian sopan dan rapi sesuai tata tertib kunjungan Lapas',
  },
];

export const GOODS_SEARCH_INDEX: GoodsLookupEntry[] = [
  {
    keywords: ['camilan', 'snack', 'keripik', 'kue kering', 'jajan'],
    title: 'Camilan & Makanan Ringan',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Makanan',
    detail: 'Harus dibungkus menggunakan plastik bening (berlaku juga untuk camilan basah), total bawaan maksimal 3 kg.',
  },
  {
    keywords: ['madu'],
    title: 'Madu Kemasan Botol',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Makanan',
    detail: 'Diperbolehkan apabila dalam kemasan botol pabrik dan masih dalam kondisi tersegel utuh.',
  },
  {
    keywords: ['kue basah', 'lemper', 'lontong', 'daun', 'nagasari'],
    title: 'Kue Basah / Makanan Bungkus Daun',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Makanan',
    detail: 'Diperbolehkan dengan syarat dimasukkan ke dalam kemasan plastik bening.',
  },
  {
    keywords: ['telur', 'telur rebus', 'telur asin'],
    title: 'Telur Rebus / Telur Asin',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Makanan',
    detail: 'Wajib sudah dikupas kulitnya dan dibelah, dikemas dalam plastik bening dengan batas maksimal 1 kg.',
  },
  {
    keywords: ['bolu', 'lapis', 'brownies', 'roti', 'cake'],
    title: 'Kue Bolu, Lapis & Brownies',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Makanan',
    detail: 'Wajib dipotong kecil-kecil terlebih dahulu dan dikemas menggunakan plastik bening.',
  },
  {
    keywords: ['buah', 'apel', 'jeruk', 'pir', 'melon', 'semangka', 'pepaya', 'mangga'],
    title: 'Buah-buahan Segar (Selain Buah Fermentasi)',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Makanan',
    detail: 'Buah harus sudah dikupas, dipotong-potong, dan dikemas plastik bening. Hindari buah yang dilarang seperti durian, nanas, anggur, kelengkeng, nangka, langsat, dan duku.',
  },
  {
    keywords: ['vitamin', 'susu', 'susu bubuk', 'permen', 'biskuit', 'kaleng'],
    title: 'Vitamin, Susu Bubuk, Permen & Biskuit Kaleng',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Makanan',
    detail: 'Diperbolehkan selama masih dalam kemasan asli yang tersegel rapat.',
  },
  {
    keywords: ['pakaian dalam', 'celana dalam', 'bra', 'kaos dalam'],
    title: 'Pakaian Dalam',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Pakaian & Benda',
    detail: 'Diperbolehkan maksimal 3 pcs.',
  },
  {
    keywords: ['kaos kaki', 'kaus kaki'],
    title: 'Kaos Kaki Baru',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Pakaian & Benda',
    detail: 'Harus dalam kondisi baru, maksimal 2 pasang.',
  },
  {
    keywords: ['jilbab', 'kerudung', 'hijab', 'mukena'],
    title: 'Jilbab / Kerudung',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Pakaian & Benda',
    detail: 'Diperbolehkan maksimal 2 pcs.',
  },
  {
    keywords: ['handuk', 'sarung'],
    title: 'Handuk & Sarung',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Pakaian & Benda',
    detail: 'Handuk dan sarung maksimal 1 pcs; handuk ukuran sedang maksimal 1 pcs.',
  },
  {
    keywords: ['baju', 'baju muslimah', 'atasan', 'gamis', 'tunik', 'kemeja'],
    title: 'Baju Muslimah / Atasan',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Pakaian & Benda',
    detail: 'Diperbolehkan maksimal 1 pcs.',
  },
  {
    keywords: ['sepatu', 'sandal', 'slop'],
    title: 'Sepatu / Sandal',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Pakaian & Benda',
    detail: 'Diperbolehkan maksimal 1 pasang.',
  },
  {
    keywords: ['kacamata', 'kacamata baca'],
    title: 'Kacamata Baca',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Pakaian & Benda',
    detail: 'Diperbolehkan maksimal 1 pcs.',
  },
  {
    keywords: ['quran', "al-qur'an", 'alquran', 'kitab', 'buku doa'],
    title: "Al-Qur'an / Kitab Standar",
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Pakaian & Benda',
    detail: 'Ukuran standar maksimal 1 pcs.',
  },
  {
    keywords: ['obat', 'resep', 'dokter', 'medis'],
    title: 'Obat-obatan Sesuai Resep Dokter',
    status: 'DIPERBOLEHKAN',
    category: 'Kategori Pakaian & Benda',
    detail: 'Wajib disertai resep dokter resmi dalam jumlah terbatas dan diperiksa petugas.',
  },
  {
    keywords: ['kuah', 'soto', 'bakso', 'rawon', 'gulai', 'kare', 'sayur', 'sop'],
    title: 'Makanan Berkuah (Keruh / Gelap)',
    status: 'TIDAK DIPERBOLEHKAN',
    category: 'Barang Dilarang',
    detail: 'Segala makanan berkuah (terutama berkuah keruh/gelap) tidak diizinkan masuk sebagai titipan.',
  },
  {
    keywords: ['minum', 'minuman', 'air', 'teh', 'kopi', 'jus', 'susu cair', 'sirup'],
    title: 'Segala Jenis Minuman',
    status: 'TIDAK DIPERBOLEHKAN',
    category: 'Barang Dilarang',
    detail: 'Segala jenis minuman dalam bentuk dan kemasan apa pun tidak diperbolehkan.',
  },
  {
    keywords: ['jelly', 'pudding', 'puding', 'agar', 'agar-agar'],
    title: 'Jelly, Pudding & Agar-agar',
    status: 'TIDAK DIPERBOLEHKAN',
    category: 'Barang Dilarang',
    detail: 'Segala bentuk jelly, pudding, dan agar-agar tidak diperbolehkan.',
  },
  {
    keywords: ['kecap', 'petis', 'saus', 'sambal', 'mayonaise', 'mayones'],
    title: 'Kecap, Petis, Saus & Mayonaise Terpisah',
    status: 'TIDAK DIPERBOLEHKAN',
    category: 'Barang Dilarang',
    detail: 'Bumbu cair/pasta dalam kemasan terpisah tidak diperbolehkan.',
  },
  {
    keywords: ['kepiting', 'cumi', 'kerang', 'lobster', 'seafood'],
    title: 'Kepiting, Cumi, Kerang & Lobster',
    status: 'TIDAK DIPERBOLEHKAN',
    category: 'Barang Dilarang',
    detail: 'Tidak diperbolehkan sebagai barang titipan makanan.',
  },
  {
    keywords: ['tape', 'fermentasi', 'mie instan', 'mi instan', 'indomie', 'kacang kulit', 'kacang'],
    title: 'Tape / Fermentasi, Mie Instan & Kacang Kulit',
    status: 'TIDAK DIPERBOLEHKAN',
    category: 'Barang Dilarang',
    detail: 'Tape/makanan fermentasi lainnya, mie instan, serta kacang berkulit dilarang.',
  },
  {
    keywords: ['durian', 'nanas', 'anggur', 'kelengkeng', 'lengkeng', 'nangka', 'langsat', 'duku'],
    title: 'Durian, Nanas, Anggur, Kelengkeng, Nangka, Langsat, Duku',
    status: 'TIDAK DIPERBOLEHKAN',
    category: 'Barang Dilarang',
    detail: 'Segala jenis buah yang dapat difermentasi tidak diperbolehkan.',
  },
];

export const HELP_CENTER_FAQS: { id: string; question: string; answer: string }[] = [
  {
    id: 'faq-1',
    question: 'Bagaimana cara mengetahui apakah tahanan baru sudah bisa dikunjungi?',
    answer:
      'Gunakan kolom pencarian SIPENA di bagian atas dengan mengetik nama tahanan atau nomor registrasi (contoh: AII 38/26). Pada kolom Keterangan Kunjungan akan tertera status "BISA DIKUNJUNGI" atau "TIDAK BISA DIKUNJUNGI" beserta asal instansi penerbit surat izinnya.',
  },
  {
    id: 'faq-2',
    question: 'Dari mana keluarga mendapatkan Surat Izin Mengunjungi?',
    answer:
      'Surat izin kunjungan diterbitkan oleh instansi yang sedang menahan sesuai tahapan perkara: Penyidik Kepolisian (tahap penyidikan), Kejaksaan Negeri (tahap penuntutan), atau Pengadilan Negeri / Pengadilan Tipikor (tahap persidangan). Lihat kolom "Surat Izin Dari" pada tabel daftar tahanan.',
  },
  {
    id: 'faq-3',
    question: 'Mengapa makanan titipan harus dikemas plastik bening?',
    answer:
      'Kemasan plastik bening memudahkan petugas di pos pemeriksaan memverifikasi isi makanan secara cepat dan higienis. Pastikan pula telur rebus/asin sudah dikupas dan dibelah, kue bolu/lapis/brownies serta buah-buahan dipotong kecil, dan total berat barang titipan maksimal 3 kg.',
  },
  {
    id: 'faq-4',
    question: 'Bagaimana jika terlanjur membawa barang atau minuman yang tidak diperbolehkan?',
    answer:
      'Barang yang tidak diizinkan masuk area kunjungan akan dititipkan di loker penitipan barang di pos pemeriksaan dan dapat diambil kembali saat pengunjung pulang.',
  },
];

