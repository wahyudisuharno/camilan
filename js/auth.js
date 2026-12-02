/* Masuk dan daftar cepat: Google, email (kode), atau WhatsApp. Juga layar kunci. */
let auth={mode:"",step:1,email:"",wa:"",err:"",busy:false},gLoad=0;
async function api(p){try{const q=new URLSearchParams({...p,dev:devId()});return await(await fetch(LICENSE_URL+"?"+q)).json()}catch(e){return{ok:false,alasan:"jaringan"}}}
function finishLogin(r){
 if(r.ok){LSv({...LG(),kode:r.kode,sampai:r.sampai,paket:r.paket,checked:Date.now()});lic={ok:true,kode:r.kode,sampai:r.sampai,paket:r.paket};auth={mode:"",step:1,email:"",wa:"",err:"",busy:false};render();if(r.baru)toast("Selamat datang! Trial 30 hari dimulai.");return}
 if(r.alasan==="kedaluwarsa"&&r.kode){LSv({...LG(),kode:r.kode,sampai:"",paket:""});lic={ok:false,msg:"kedaluwarsa",kode:r.kode}}
 else{lic={ok:false};auth.err=LMSG[r.alasan]||LMSG.jaringan}
 render()}
function loginGoogle(token){lic=null;render();api({aksi:"google",token}).then(finishLogin)}
/* Skrip Google dimuat hanya di layar masuk, supaya aplikasi tetap ringan. */
function drawGoogle(){const el=$("#gbtn");if(!el||!GOOGLE_CLIENT_ID)return;
 if(window.google&&google.accounts&&google.accounts.id){
  google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,callback:r=>loginGoogle(r.credential),auto_select:false});
  google.accounts.id.renderButton(el,{theme:"outline",size:"large",text:"continue_with",shape:"pill",locale:"id",width:Math.min(300,el.clientWidth||300)});return}
 if(gLoad)return;gLoad=1;const s=document.createElement("script");s.src="https://accounts.google.com/gsi/client";s.async=true;
 s.onload=()=>{gLoad=2;drawGoogle()};s.onerror=()=>{gLoad=0};document.head.appendChild(s)}
function authBody(){
 const e=auth.err?`<div class="bad" style="margin-top:8px">${esc(auth.err)}</div>`:"";
 const back=`<button class="btn ghost sm" data-act="am" data-v="" style="display:block;margin-bottom:10px">\u2039 Kembali</button>`;
 if(auth.mode==="email"){
  if(auth.step===2)return back+`<b>Masukkan kode</b><div class="mute">Kami mengirim kode 6 angka ke <b>${esc(auth.email)}</b>. Cek juga folder spam.</div><input id="akd" inputmode="tel" maxlength="6" autocomplete="one-time-code" placeholder="123456" style="margin-top:10px;letter-spacing:4px;text-align:center;font-size:20px">${e}<button class="btn w" data-act="verifemail">Verifikasi dan masuk</button>`;
  return back+`<b>Masuk dengan email</b><div class="mute">Kami kirim kode ke emailmu. Tanpa kata sandi.</div><label for="aemail">Email</label><input id="aemail" type="email" autocomplete="email" value="${esc(auth.email)}" placeholder="nama@email.com">${e}<button class="btn w" data-act="kirimkode" ${auth.busy?"disabled":""}>${auth.busy?"Mengirim\u2026":"Kirim kode"}</button>`}
 if(auth.mode==="wa")return back+`<b>Mulai dengan WhatsApp</b><div class="mute">Cukup nomor WhatsApp. Gratis 30 hari, tanpa kode.</div><label for="awa">Nomor WhatsApp</label><input id="awa" inputmode="tel" autocomplete="tel" placeholder="08xxxxxxxxxx" value="${esc(auth.wa)}">${e}<button class="btn w" data-act="mulaiwa">Mulai gratis 30 hari</button><div class="mute" style="margin-top:8px;font-size:12px">Nomor ini tidak diverifikasi. Untuk masuk lagi dari HP lain, pakai Google atau email.</div>`;
 if(auth.mode==="kode")return back+`<b>Masuk dengan kode akses</b><label for="akode">Kode akses</label><input id="akode" autocomplete="off" autocapitalize="characters" placeholder="Contoh: CML-AB12CD">${e}<button class="btn w" data-act="login">Masuk</button>`;
 return `<b>Masuk atau daftar</b><div class="mute" style="margin-bottom:12px">Gratis 30 hari dengan semua fitur Pro.</div>${GOOGLE_CLIENT_ID?`<div id="gbtn" style="display:flex;justify-content:center;min-height:44px"></div>`:""}<button class="btn ghost w" style="margin-top:8px" data-act="am" data-v="email">Lanjut dengan Email</button><button class="btn ghost w" style="margin-top:8px" data-act="am" data-v="wa">Lanjut dengan WhatsApp</button>${e}`}
function gateHtml(){
 if(lic===null)return`<div class="mute" style="text-align:center;margin-top:30vh">Memeriksa akses\u2026</div>`;
 const exp=lic.msg==="kedaluwarsa"&&lic.kode;
 return`<div style="text-align:center;margin-top:4vh"><div class="logo" style="width:84px;margin:0 auto">${ICON}</div><h1 style="font-size:28px;margin:10px 0 2px">Camilan</h1><p class="mute" style="margin:0 0 14px">Pesanan jajanan pasar, produksi, dan tagihan dalam satu aplikasi.</p></div>
 ${exp?`<div class="card"><b>Masa aktif habis</b><div class="mute" style="margin:4px 0 0">Datamu tetap aman di perangkat ini.</div><button class="btn w" data-act="upgrade">Pilih paket</button><button class="btn ghost w" style="margin-top:8px" data-act="json">Cadangkan data (JSON)</button><button class="btn ghost sm" style="margin-top:8px" data-act="ganti">Masuk dengan akun lain</button></div>`:`<div class="card">${authBody()}</div>${auth.mode===""?`<div style="text-align:center"><button class="btn ghost sm" data-act="am" data-v="kode">Sudah punya kode akses?</button></div>`:""}`}
 <div class="mute" style="text-align:center;font-size:12px;margin:14px 0">Dengan melanjutkan, kamu menyetujui <a href="#" data-act="legal">Privasi &amp; Syarat</a>.</div>${legal?legalHtml():""}${up?upHtml():""}`}
