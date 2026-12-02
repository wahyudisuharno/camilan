/* Lisensi: paket, verifikasi kode, status, popup upgrade, privasi & syarat */
let lic=LICENSE_URL?null:{ok:true,demo:true},up=null,legal=false;
const tier=()=>(!lic||lic.demo||lic.paket==="trial"||lic.paket==="pro")?"pro":"standar";
function openUp(t,msg){up={t:t||"standar",d:6,msg:msg||""};render()}
const LMSG={sudah_terdaftar:"Nomor WhatsApp atau perangkat ini sudah pernah dipakai mendaftar. Masuk dengan Google atau email, atau pakai kode akses.",data_kurang:"Isi nomor WhatsApp yang benar dulu.",email_invalid:"Format email belum benar.",kode_salah:"Kode salah. Periksa lagi.",kode_kadaluarsa:"Kode sudah kedaluwarsa. Minta kode baru.",terlalu_sering:"Tunggu semenit sebelum meminta kode lagi.",mail_penuh:"Pengiriman email sedang penuh hari ini. Coba cara lain atau besok.",email_gagal:"Email gagal dikirim. Coba lagi nanti atau pakai cara masuk lain.",google_gagal:"Masuk dengan Google gagal. Coba lagi.",google_belum:"Masuk dengan Google belum diaktifkan.",tidak_terdaftar:"Kode tidak terdaftar. Minta kode akses ke admin.",diblokir:"Akses kamu dinonaktifkan. Hubungi admin.",kedaluwarsa:"Masa aktif sudah habis. Pilih paket untuk melanjutkan.",perangkat:"Kode ini sudah dipakai di 2 perangkat lain.",jaringan:"Tidak bisa terhubung. Cek internet lalu coba lagi."};
function LG(){try{return JSON.parse(localStorage.getItem("nyemil_lic"))||{}}catch(e){return{}}}
function LSv(o){try{localStorage.setItem("nyemil_lic",JSON.stringify(o))}catch(e){}}
function devId(){const L=LG();if(!L.dev){L.dev=Math.random().toString(36).slice(2,10)+Date.now().toString(36);LSv(L)}return LG().dev}
async function verif(kode){const dev=devId();
 try{const r=await(await fetch(LICENSE_URL+"?aksi=cek&kode="+encodeURIComponent(kode)+"&dev="+dev)).json();
  if(r.ok){LSv({...LG(),kode,sampai:r.sampai,paket:r.paket,checked:Date.now()});return{ok:true,kode,sampai:r.sampai,paket:r.paket}}
  LSv({...LG(),sampai:"",paket:""});if(r.alasan==="kedaluwarsa")return{ok:false,msg:r.alasan,kode};
  LSv({...LG(),kode:""});return{ok:false,msg:r.alasan}}
 catch(e){const c=LG();if(c.kode===kode&&c.sampai&&c.sampai>=today()&&Date.now()-c.checked<2592e5)return{ok:true,kode,sampai:c.sampai,paket:c.paket,offline:true};return{ok:false,msg:"jaringan"}}}
async function boot(){if(!LICENSE_URL){render();return}const k=LG().kode;lic=k?await verif(k):{ok:false};render()}
function licBar(){if(!lic||lic.demo||!lic.sampai)return"";const n=Math.round((new Date(lic.sampai+"T00:00")-new Date(today()+"T00:00"))/864e5);
 const nm=lic.paket==="trial"?"Free 30 hari":lic.paket==="pro"?"Pro":"Standar";
 return`<div class="row card" style="padding:8px 12px"><span class="mute">${nm} · sisa ${n} hari (sampai ${tgl(lic.sampai)})</span><button class="btn sm" data-act="upgrade">${lic.paket==="pro"?"Perpanjang":"Upgrade"}</button></div>`}
function upHtml(){const t=TIERS[up.t],d=up.d,msg=encodeURIComponent(`Halo, saya mau berlangganan Camilan paket ${t.n} ${DUR[d]} (${rp(t.h[d])}). Kode akses: ${(lic&&lic.kode)||"-"}.`);
 return`<div class="sheet" data-act="upclose"><div data-stop><div class="row"><h2>Pilih paket</h2><button class="x" data-act="upclose" aria-label="Tutup">×</button></div>${up.msg?`<p class="mute" style="margin:6px 0 0">${esc(up.msg)}</p>`:""}
 <div class="seg">${Object.keys(TIERS).map(k=>`<button class="${up.t===k?"on":""}" data-act="upt" data-v="${k}">${TIERS[k].n}</button>`).join("")}</div>
 <div class="card"><b>${t.n}</b><ul class="f">${t.f.map(x=>`<li>${x}</li>`).join("")}</ul></div>
 <div class="seg">${[1,6,12].map(k=>`<button class="${d===k?"on":""}" data-act="upd" data-v="${k}">${DUR[k]}<br><small>${rp(t.h[k])}</small></button>`).join("")}</div>
 <a class="btn w wa" target="_blank" rel="noopener" href="https://wa.me/${WA_NUMBER}?text=${msg}">Konfirmasi lewat WhatsApp</a>
 <p class="mute" style="font-size:12px;margin:10px 0 0">Akses diaktifkan setelah pembayaran dikonfirmasi admin. Dengan membayar, kamu menyetujui <a href="#" data-act="legal">Privasi &amp; Syarat</a>.</p></div></div>`}
function legalHtml(){return`<div class="sheet" data-act="legalclose"><div data-stop><div class="row"><h2>Privasi &amp; Syarat</h2><button class="x" data-act="legalclose" aria-label="Tutup">×</button></div>
<div style="font-size:14px;margin-top:10px"><p class="mute" style="margin:0 0 10px">Terakhir diperbarui 26 November 2026.</p>
<p><b>Data yang disimpan pengelola.</b> Saat mendaftar atau masuk: email atau nomor WhatsApp (sesuai cara masuk), nama dari akun Google bila kamu memakai Google, kode akses, tanggal mulai dan berakhir, paket, serta ID perangkat acak. Email dipakai untuk mengirim kode masuk. Data ini disimpan di Google Sheets milik pengelola Camilan (layanan Google, server dapat berada di luar Indonesia).</p>
<p><b>Data usahamu.</b> Pesanan, pelanggan, produk, dan laporan hanya tersimpan di perangkatmu dan tidak dikirim ke pengelola. Cadangkan lewat tab Laporan. Jika data browser terhapus atau perangkat hilang tanpa cadangan, data tidak dapat dipulihkan.</p>
<p><b>Tujuan dan pembagian.</b> Data dipakai untuk memverifikasi akses, mengelola trial dan langganan, serta menghubungimu lewat WhatsApp. Data tidak dijual. Kamu dapat meminta salinan, perbaikan, atau penghapusan datamu lewat WhatsApp +62 877-3821-5552.</p>
<p><b>Paket.</b> Free 30 hari berlaku sekali untuk tiap akun (email atau nomor WhatsApp) dan perangkat, dengan semua fitur Pro. Paket berbayar: ${Object.keys(TIERS).map(k=>TIERS[k].n+" "+[1,6,12].map(d=>DUR[d]+" "+rp(TIERS[k].h[d])).join(", ")).join("; ")}. Satu kode dapat dipakai di maksimal 2 perangkat dan tidak boleh dibagikan. Langganan tidak diperpanjang otomatis, dan harga dapat berubah untuk pembelian berikutnya.</p>
<p><b>Pengembalian dana.</b> Karena ada trial gratis 30 hari, pembayaran umumnya tidak dapat dikembalikan. Pengecualian: pembayaran ganda, atau pembayaran berhasil tetapi akses tidak aktif dan tidak dapat kami perbaiki. Ajukan lewat WhatsApp paling lambat 7 hari setelah pembayaran dengan menyertakan kode akses dan bukti bayar.</p>
<p><b>Ketersediaan.</b> Layanan diberikan apa adanya dan dapat terganggu sewaktu-waktu. Pengelola tidak bertanggung jawab atas keputusan usaha yang kamu ambil atau hilangnya data yang tidak dicadangkan.</p></div>
<button class="btn w" data-act="legalclose">Mengerti</button></div></div>`}
