import type { InmateRecord, VisitationStatus } from '../data/lapasData';

export const DEFAULT_SHEET_URL = (
  import.meta.env.VITE_GOOGLE_SHEET_CSV_URL as string | undefined
)?.trim() || '';

export function normalizeSheetCsvUrl(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new Error('Masukkan tautan Google Sheets terlebih dahulu.');
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error('Format tautan tidak valid. Pastikan diawali https://');
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Tautan harus menggunakan protokol https:// atau http://');
  }

  const isGoogleSheet =
    parsed.hostname === 'docs.google.com' && parsed.pathname.includes('/spreadsheets/');

  if (!isGoogleSheet) {
    return parsed.toString();
  }

  // Already a published CSV link
  if (parsed.pathname.endsWith('/pub') && parsed.searchParams.get('output') === 'csv') {
    return parsed.toString();
  }

  // Published /pubhtml or /pub link without output=csv
  if (parsed.pathname.endsWith('/pubhtml') || parsed.pathname.endsWith('/pub')) {
    const pubUrl = new URL(parsed.toString());
    pubUrl.pathname = pubUrl.pathname.replace(/\/pubhtml$/, '/pub');
    pubUrl.searchParams.set('output', 'csv');
    return pubUrl.toString();
  }

  // Published spreadsheet ID (/spreadsheets/d/e/2PACX-.../...)
  const pubIdMatch = parsed.pathname.match(/\/spreadsheets\/d\/e\/([^/]+)/);
  if (pubIdMatch) {
    const pubUrl = new URL(`https://docs.google.com/spreadsheets/d/e/${pubIdMatch[1]}/pub`);
    pubUrl.searchParams.set('output', 'csv');
    const gidFromSearch = parsed.searchParams.get('gid');
    if (gidFromSearch) {
      pubUrl.searchParams.set('gid', gidFromSearch);
      pubUrl.searchParams.set('single', 'true');
    }
    return pubUrl.toString();
  }

  // Standard Google Sheets link (/spreadsheets/d/SHEET_ID/edit...)
  const idMatch = parsed.pathname.match(/\/spreadsheets\/d\/([^/]+)/);
  if (idMatch) {
    const sheetId = idMatch[1];
    const exportUrl = new URL(`https://docs.google.com/spreadsheets/d/${sheetId}/export`);
    exportUrl.searchParams.set('format', 'csv');

    const gidFromSearch = parsed.searchParams.get('gid');
    const gidFromHash = parsed.hash.match(/gid=(\d+)/)?.[1];
    const gid = gidFromSearch || gidFromHash;
    if (gid) {
      exportUrl.searchParams.set('gid', gid);
    }
    return exportUrl.toString();
  }

  return parsed.toString();
}

export function parseCsv(text: string): string[][] {
  const cleanText = text.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  for (let i = 0; i < cleanText.length; i++) {
    const char = cleanText[i];
    const nextChar = cleanText[i + 1];

    if (inQuotes) {
      if (char === '"') {
        if (nextChar === '"') {
          currentCell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        currentCell += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if (char === '\r' && nextChar === '\n') {
      currentRow.push(currentCell.trim());
      rows.push(currentRow);
      currentRow = [];
      currentCell = '';
      i++;
    } else if (char === '\n' || char === '\r') {
      currentRow.push(currentCell.trim());
      rows.push(currentRow);
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += char;
    }
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell.trim());
    rows.push(currentRow);
  }

  return rows.filter((row) => row.some((cell) => cell.length > 0));
}

function normalizeHeader(header: string): string {
  return header.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function normalizeVisitationStatus(raw: string): VisitationStatus {
  const value = raw.toLowerCase().trim();
  if (
    value.includes('tidak') ||
    value.includes('belum') ||
    value === 'no' ||
    value === 'false' ||
    value === '0'
  ) {
    return 'TIDAK BISA DIKUNJUNGI';
  }
  return 'BISA DIKUNJUNGI';
}

function findColumnIndex(headers: string[], candidates: string[]): number {
  for (const candidate of candidates) {
    const exact = headers.indexOf(candidate);
    if (exact !== -1) return exact;
  }
  for (const candidate of candidates) {
    const partial = headers.findIndex((h) => h.includes(candidate));
    if (partial !== -1) return partial;
  }
  return -1;
}

export function mapRowsToInmates(rows: string[][]): InmateRecord[] {
  if (rows.length < 2) {
    throw new Error('Data pada Google Sheets masih kosong atau belum memiliki baris data di bawah judul kolom.');
  }

  const normalizedHeaders = rows[0].map(normalizeHeader);

  const regIdx = findColumnIndex(normalizedHeaders, [
    'noregistrasi',
    'noreg',
    'registrasi',
    'nomorregistrasi',
  ]);
  const namaIdx = findColumnIndex(normalizedHeaders, ['namatahanan', 'nama', 'namalengkap']);
  const pasalIdx = findColumnIndex(normalizedHeaders, ['pasalpidana', 'pasal', 'perkara', 'kasus']);
  const statusIdx = findColumnIndex(normalizedHeaders, ['statustahanan', 'status']);
  const kunjunganIdx = findColumnIndex(normalizedHeaders, [
    'keterangankunjungan',
    'statuskunjungan',
    'kunjungan',
    'bisadikunjungi',
  ]);
  const izinIdx = findColumnIndex(normalizedHeaders, [
    'suratizinmengunjungidari',
    'suratizindari',
    'izindari',
    'instansiizin',
    'instansipenahan',
  ]);
  const catatanIdx = findColumnIndex(normalizedHeaders, [
    'keterangantambahan',
    'catatan',
    'keterangan',
    'info',
  ]);

  const hasRecognizedHeader = regIdx !== -1 || namaIdx !== -1;

  const colMap = hasRecognizedHeader
    ? {
        reg: regIdx,
        nama: namaIdx,
        pasal: pasalIdx,
        status: statusIdx,
        kunjungan: kunjunganIdx,
        izin: izinIdx,
        catatan: catatanIdx,
      }
    : {
        reg: 0,
        nama: 1,
        pasal: 2,
        status: 3,
        kunjungan: 4,
        izin: 5,
        catatan: 6,
      };

  const getCell = (row: string[], idx: number): string => {
    if (idx < 0 || idx >= row.length) return '';
    return row[idx].trim();
  };

  const records: InmateRecord[] = [];
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const noRegistrasi = getCell(row, colMap.reg);
    const nama = getCell(row, colMap.nama);

    if (!noRegistrasi && !nama) continue;

    const pasalPidana = getCell(row, colMap.pasal) || '-';
    const statusTahanan = getCell(row, colMap.status) || '-';
    const kunjunganRaw = getCell(row, colMap.kunjungan) || 'BISA DIKUNJUNGI';
    const izinDari = getCell(row, colMap.izin) || '-';
    const keteranganTambahan = getCell(row, colMap.catatan);

    const safeIdBase = (noRegistrasi || nama)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    records.push({
      id: `sheet-${safeIdBase || 'row'}-${i}`,
      noRegistrasi: (noRegistrasi || '-').toUpperCase(),
      nama: (nama || '-').toUpperCase(),
      pasalPidana: pasalPidana.toUpperCase(),
      statusTahanan: statusTahanan.toUpperCase(),
      kunjungan: normalizeVisitationStatus(kunjunganRaw),
      izinDari,
      keteranganTambahan: keteranganTambahan || undefined,
    });
  }

  if (records.length === 0) {
    throw new Error('Tidak ada baris data tahanan yang terbaca dari Google Sheets.');
  }

  return records;
}

export async function fetchInmatesFromSheet(rawUrl: string): Promise<InmateRecord[]> {
  const csvUrl = normalizeSheetCsvUrl(rawUrl);

  let response: Response;
  try {
    response = await fetch(csvUrl, { cache: 'no-store' });
  } catch {
    throw new Error(
      'Gagal mengakses Google Sheets. Pastikan koneksi internet aktif dan sheet sudah dipublikasikan (File → Share → Publish to web → CSV).'
    );
  }

  if (!response.ok) {
    throw new Error(
      `Google Sheets menolak akses (kode ${response.status}). Pastikan akses berbagi disetel ke publik atau sudah di-Publish to web sebagai CSV.`
    );
  }

  const contentType = response.headers.get('content-type') || '';
  const bodyText = await response.text();

  if (
    contentType.includes('text/html') ||
    bodyText.trimStart().startsWith('<!DOCTYPE html') ||
    bodyText.trimStart().startsWith('<html')
  ) {
    throw new Error(
      'Tautan mengembalikan halaman web/login, bukan CSV. Di Google Sheets, buka File → Share → Publish to web → pilih format CSV lalu salin tautannya.'
    );
  }

  const rows = parseCsv(bodyText);
  return mapRowsToInmates(rows);
}

export function buildCsvTemplate(records: InmateRecord[]): string {
  const headers = [
    'noRegistrasi',
    'nama',
    'pasalPidana',
    'statusTahanan',
    'kunjungan',
    'izinDari',
    'keteranganTambahan',
  ];

  const escapeCell = (value: string) => {
    const clean = value.replace(/\r?\n/g, ' ');
    if (clean.includes(',') || clean.includes('"')) {
      return `"${clean.replace(/"/g, '""')}"`;
    }
    return clean;
  };

  const lines = [headers.join(',')];
  for (const item of records) {
    lines.push(
      [
        item.noRegistrasi,
        item.nama,
        item.pasalPidana,
        item.statusTahanan,
        item.kunjungan,
        item.izinDari,
        item.keteranganTambahan || '',
      ]
        .map(escapeCell)
        .join(',')
    );
  }

  return `\uFEFF${lines.join('\n')}`;
}
