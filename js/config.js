/* ===== Pengaturan Nyemil: cukup ubah file ini ===== */
const LICENSE_URL="https://script.google.com/macros/s/AKfycbwuTRN0YPwbq9kixvUdPssmdoOz2nddexNPvjp4mmXizJTaAU70bRIWEBN-r3CLAEkbjw/exec"; /* URL web app Apps Script; kosong = tanpa kunci akses */
const GOOGLE_CLIENT_ID="843402457266-gailep700ssatks6sdcp7kthisj2emud.apps.googleusercontent.com"; /* OAuth Client ID (Web) dari Google Cloud Console; kosong = tombol Google disembunyikan */
const WA_NUMBER="6287738215552"; /* nomor WhatsApp untuk konsultasi dan konfirmasi pembayaran */
const TIERS={standar:{n:"Standar",h:{1:19900,6:99000,12:179000},f:["Pesanan, produksi, pelanggan, dan produk","Maksimal 40 pesanan per bulan dan 20 produk","Kirim rincian pesanan lewat WhatsApp","Cadangan dan pemulihan data"]},pro:{n:"Pro",h:{1:39900,6:199000,12:359000},f:["Semua fitur Standar","Pesanan dan produk tanpa batas","Invoice cetak atau PDF","Laporan lengkap (laba, terlaris) dan ekspor CSV"]}};
const DUR={1:"1 bulan",6:"6 bulan",12:"1 tahun"},LIM={pesan:40,produk:20};
