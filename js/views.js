/* Tampilan: pesanan, kalender, produksi, pelanggan, produk, laporan, form, invoice */
function tagihTxt(o){const n=o.nama;
 return`Halo ${n}, kami mengingatkan tentang pesanan di *${S.usaha}* (${o.items.map(i=>i.qty+"× "+i.nama).join(", ")}) untuk tanggal ${tglP(o.tgl)}.\n\nTotal ${rp(tot(o))}, sudah dibayar ${rp(o.dibayar||0)}, sisa *${rp(sisa(o))}*.\n\nMohon info jadwal pelunasannya ya. Jika sudah transfer, mohon kirim bukti bayarnya. Terima kasih 🙏`}
function utangRingkas(l){const b=[[-9999,0,"Belum lewat tanggal ambil"],[1,7,"Terlambat 1–7 hari"],[8,30,"Terlambat 8–30 hari"],[31,9999,"Terlambat lebih dari 30 hari"]];
 return`<div class="card"><div class="row"><b>Total belum dibayar</b><b class="bad">${rp(sum(l,sisa))}</b></div><div class="mute">${l.length} pesanan · ${new Set(l.map(o=>o.nama.toLowerCase())).size} pelanggan</div>${b.map(([a,z,n])=>{const g=l.filter(o=>tl(o)>=a&&tl(o)<=z);return`<div class="line"><span>${n}</span><b>${g.length?rp(sum(g,sisa))+" ("+g.length+")":"-"}</b></div>`}).join("")}</div>`}
function utangBanner(){if(flt==="utang")return"";const u=S.pesan.filter(o=>sisa(o)>0&&tl(o)>0);if(!u.length)return"";
 return`<div class="card row" style="border-color:var(--bad)"><span><b class="bad">${u.length} pesanan lewat tanggal ambil belum lunas</b><div class="mute">Total ${rp(sum(u,sisa))}</div></span><button class="btn sm" data-act="lihatutang">Tagih</button></div>`}
function kalHtml(){
 const [y,m]=calM.split("-").map(Number),n=new Date(y,m,0).getDate(),off=(new Date(y,m-1,1).getDay()+6)%7,by={},H=S.hmin==null?1:S.hmin;
 S.pesan.forEach(o=>{(by[o.tgl]||(by[o.tgl]=[])).push(o)});
 let c=["Sen","Sel","Rab","Kam","Jum","Sab","Min"].map(x=>`<div class="h">${x}</div>`).join("")+`<span class="cd e"></span>`.repeat(off);
 for(let d=1;d<=n;d++){const iso=calM+"-"+String(d).padStart(2,"0"),Ld=by[iso]||[],ak=Ld.filter(o=>o.status!=="selesai").length,lv=ak>=4?3:ak>=2?2:ak>=1?1:0;
  c+=`<button class="cd ${lv?"lv"+lv:Ld.length?"done":""} ${iso===today()?"td":""} ${iso===calD?"sl":""}" data-act="cday" data-v="${iso}" aria-label="${tglP(iso)}: ${ak} pesanan aktif"><b>${d}</b><small>${ak||""}</small></button>`}
 const L=(by[calD]||[]).slice().sort((x,z)=>(x.jam||"99").localeCompare(z.jam||"99"));
 return`<div class="row" style="margin-bottom:8px"><button class="x" data-act="cm" data-v="-1" aria-label="Bulan sebelumnya">‹</button><b>${new Date(y,m-1,1).toLocaleDateString("id-ID",{month:"long",year:"numeric"})}</b><button class="x" data-act="cm" data-v="1" aria-label="Bulan berikutnya">›</button></div>
 <div class="cal">${c}</div>
 <div class="lg"><span><i style="background:var(--k1)"></i>1 pesanan</span><span><i style="background:var(--k2)"></i>2–3</span><span><i style="background:var(--k3)"></i>4 atau lebih</span><span><i style="border:1px dashed var(--mute)"></i>Sudah selesai</span><button class="btn ghost sm" data-act="ctoday">Hari ini</button></div>
 <div class="card"><div class="row"><b>${tglP(calD)}</b><button class="btn sm" data-act="onew">+ Pesanan</button></div>${L.length?`<div class="mute">Produksi: ${tglP(addD(calD,-H))}</div>`:""}
 ${L.length?L.map(o=>`<div class="line"><div><b>${jamF(o.jam)||"-"} · ${esc(o.nama)}</b><div class="mute">${o.items.map(i=>i.qty+"× "+esc(i.nama)).join(", ")}</div></div><div style="display:flex;gap:6px;align-items:center"><span class="tag ${o.status}">${SL[o.status]}</span><button class="btn ghost sm" data-act="oedit" data-id="${o.id}">Ubah</button></div></div>`).join(""):`<div class="mute" style="margin-top:6px">Tidak ada pesanan yang harus jadi di tanggal ini.</div>`}</div>`;
}
function pesananHtml(){
 const tg=`<div class="seg"><button class="${view==="daftar"?"on":""}" data-act="view" data-v="daftar">Daftar</button><button class="${view==="kal"?"on":""}" data-act="view" data-v="kal">Kalender</button></div>`;if(view==="kal")return tg+kalHtml();
 const cnt=k=>S.pesan.filter(o=>k==="aktif"?o.status!=="selesai":k==="utang"?sisa(o)>0:o.status===k).length;
 const l=S.pesan.filter(o=>flt==="aktif"?o.status!=="selesai":flt==="utang"?sisa(o)>0:o.status===flt).sort((a,b)=>a.tgl.localeCompare(b.tgl)||(a.jam||"").localeCompare(b.jam||"")||a.id-b.id);
 return tg+utangBanner()+`<div class="chips">${["aktif",...ST,"utang"].map(k=>`<button class="${flt===k?"on":""}" data-act="flt" data-v="${k}">${k==="aktif"?"Aktif":k==="utang"?"Belum lunas":SL[k]} (${cnt(k)})</button>`).join("")}</div>`
 +(flt==="utang"?utangRingkas(l):"")+(l.length?l.map(o=>{const t=tot(o),s=sisa(o),late=o.status!=="selesai"&&o.tgl<today(),nx=ST[ST.indexOf(o.status)+1];
  return`<div class="card"><div class="row"><b>${esc(o.nama)}</b><span class="tag ${o.status}">${SL[o.status]}</span></div>
  <div class="mute ${late?"bad":""}">Ambil: ${jadwal(o)}${relTag(o.tgl)}${late?" (terlewat)":""}</div><div class="mute">Produksi: ${tglP(addD(o.tgl,-(S.hmin==null?1:S.hmin)))}</div>
  <div style="margin:6px 0">${o.items.map(i=>i.qty+"× "+esc(i.nama)).join(", ")}</div>${o.catatan?`<div class="mute">Catatan: ${esc(o.catatan)}</div>`:""}
  <div class="row"><b>${rp(t)}</b><span class="${s>0?"bad":"good"}" style="font-weight:700">${s>0?"Sisa "+rp(s)+(tl(o)>0?" · lewat "+tl(o)+" hari":""):"Lunas"}</span></div>
  <div class="acts">${nx?`<button class="btn sm" data-act="maju" data-id="${o.id}">${SL[nx]} →</button>`:""}${s>0?`<button class="btn sm" data-act="bayarp" data-id="${o.id}">Catat bayar</button><button class="btn ghost sm" data-act="lunas" data-id="${o.id}">Lunas</button>`:""}<button class="btn ghost sm" data-act="oedit" data-id="${o.id}">Ubah</button><button class="btn ghost sm" data-act="inv" data-id="${o.id}">Invoice</button><a class="btn ghost sm" target="_blank" rel="noopener" href="${waUrl(o,s>0&&tl(o)>0?tagihTxt(o):pesanTxt(o))}">${s>0&&tl(o)>0?"Tagih":"WhatsApp"}</a><button class="x" aria-label="Hapus" data-act="odel" data-id="${o.id}">×</button></div></div>`}).join(""):`<div class="card mute">Belum ada pesanan di sini. Tap “+ Pesanan” untuk mencatat.</div>`);
}
function produksiHtml(){
 const H=S.hmin==null?1:S.hmin,due=addD(tp,H),L=S.pesan.filter(o=>o.tgl===due&&o.status!=="selesai").sort((a,b)=>(a.jam||"99").localeCompare(b.jam||"99")),agg={};
 L.forEach(o=>o.items.forEach(i=>{const a=agg[i.nama]||(agg[i.nama]={qty:0,modal:0,jual:0});a.qty+=i.qty;a.modal+=i.modal*i.qty;a.jual+=i.harga*i.qty}));
 const rows=Object.entries(agg).sort((a,b)=>b[1].qty-a[1].qty),txt=`Daftar produksi ${S.usaha}, dibuat ${tglP(tp)} (untuk diambil ${tglP(due)}):\n`+rows.map(([n,a])=>`• ${n}: ${a.qty}`).join("\n")+(L.length?"\n\nJadwal diambil:\n"+L.map(o=>`• ${jadwal(o)} · ${o.nama}`).join("\n"):"");
 return`<div class="row" style="margin-bottom:8px"><h2>Produksi</h2><input id="tp" type="date" value="${tp}" style="width:auto"></div>
 <div class="chips">${[[0,"Hari ini"],[1,"Besok"],[2,"Lusa"]].map(([n,t])=>`<button class="${tp===addD(today(),n)?"on":""}" data-act="pd" data-v="${n}">${t}</button>`).join("")}</div>
 <div class="row" style="margin-bottom:8px"><span class="mute">Untuk pesanan yang diambil <b>${tglP(due)}</b></span><select id="hm" aria-label="Waktu produksi" style="width:auto;padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:var(--bg)"><option value="0" ${H===0?"selected":""}>Dibuat di hari yang sama</option><option value="1" ${H===1?"selected":""}>Dibuat sehari sebelum</option><option value="2" ${H===2?"selected":""}>Dibuat 2 hari sebelum</option></select></div>
 <div class="card"><b>Yang harus dibuat</b>${rows.length?rows.map(([n,a])=>`<div class="line"><span>${esc(n)}</span><b>${a.qty}</b></div>`).join(""):`<div class="mute" style="margin-top:6px">Tidak ada pesanan aktif untuk tanggal ambil tersebut.</div>`}</div>${L.length?`<div class="card"><b>Jadwal diambil</b>${L.map(o=>`<div class="line"><div><b>${esc(o.nama)}</b><div class="mute">${jadwal(o)}</div><div class="mute">${o.items.map(i=>i.qty+"× "+esc(i.nama)).join(", ")}</div></div><b>${jamF(o.jam)||"-"}</b></div>`).join("")}</div>`:""}
 ${rows.length?`<div class="stat"><div class="card"><span class="mute">Pesanan</span><b>${L.length}</b></div><div class="card"><span class="mute">Perkiraan modal</span><b>${rp(sum(rows,r=>r[1].modal))}</b></div></div><a class="btn ghost w" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt)}">Bagikan daftar produksi</a>`:""}`;
}
function pelangganHtml(){const c=pelanggan();
 return`<h2 style="margin-bottom:10px">Pelanggan</h2><div class="card">${c.length?c.map(x=>`<div class="line"><div><b>${esc(x.nama)}</b><div class="mute">${x.n} pesanan · ${rp(x.total)}${x.sisa>0?` · <span class="bad">sisa ${rp(x.sisa)}</span>`:""}</div></div>${x.wa?`<a class="btn ghost sm" target="_blank" rel="noopener" href="https://wa.me/${waNum(x.wa)}">Chat</a>`:""}</div>`).join(""):`<div class="mute">Pelanggan muncul otomatis dari pesanan.</div>`}</div>`}
function produkHtml(){return`<div class="row" style="margin-bottom:10px"><h2>Produk</h2><button class="btn sm" data-act="pbaru">+ Tambah</button></div><div class="card">${S.produk.length?S.produk.map(p=>`<div class="line"><div><b>${esc(p.nama)}</b><div class="mute">${rp(p.harga)}${p.modal?` · modal ${rp(p.modal)} · laba ${rp(p.harga-p.modal)}`:""}</div></div><div style="display:flex;gap:6px"><button class="x" aria-label="Ubah" data-act="pedit" data-id="${p.id}">✎</button><button class="x" aria-label="Hapus" data-act="pdel" data-id="${p.id}">×</button></div></div>`).join(""):`<div class="mute">Tambahkan jajanan yang kamu jual, misalnya klepon, lemper, atau nagasari.</div>`}</div>`}
function laporanHtml(){
 const L=S.pesan.filter(o=>o.tgl.slice(0,7)===bl),omzet=sum(L,tot),terima=sum(L,o=>o.dibayar||0),laba=sum(L,o=>sum(o.items,i=>(i.harga-i.modal)*i.qty));
 const tpd={};L.forEach(o=>o.items.forEach(i=>tpd[i.nama]=(tpd[i.nama]||0)+i.qty));const top=Object.entries(tpd).sort((a,b)=>b[1]-a[1]).slice(0,5);
 return`<div class="row" style="margin-bottom:10px"><h2>Laporan</h2><input id="bl" type="month" value="${bl}" style="width:auto"></div>
 <div class="stat"><div class="card"><span class="mute">Omzet pesanan</span><b>${rp(omzet)}</b></div><div class="card"><span class="mute">Laba kotor</span><b class="${laba>0&&tier()==="pro"?"good":""}">${tier()==="pro"?rp(laba):"Pro"}</b></div><div class="card"><span class="mute">Sudah diterima</span><b>${rp(terima)}</b></div><div class="card"><span class="mute">Belum dibayar</span><b class="${omzet-terima>0?"bad":""}">${rp(omzet-terima)}</b></div></div>
 <div class="card"><div class="row"><b>Piutang semua bulan</b><b class="bad">${rp(sum(S.pesan,sisa))}</b></div><div class="mute">${S.pesan.filter(o=>sisa(o)>0).length} pesanan belum lunas, termasuk dari bulan-bulan sebelumnya.</div><button class="btn ghost sm" style="margin-top:8px" data-act="lihatutang">Lihat dan tagih</button></div>
 <div class="card"><b>Terlaris bulan ini</b>${tier()!=="pro"?`<div class="mute" style="margin-top:6px">Tersedia di paket Pro. <button class="btn ghost sm" data-act="lock" data-v="Produk terlaris tersedia di paket Pro.">Buka</button></div>`:top.length?top.map(([n,q])=>`<div class="line"><span>${esc(n)}</span><b>${q}</b></div>`).join(""):`<div class="mute" style="margin-top:6px">Belum ada pesanan di bulan ini.</div>`}</div>
 <div class="card"><b>Data</b><div class="mute" style="margin:4px 0 10px">Data tersimpan di perangkat ini. Cadangkan berkala.</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost sm" data-act="csv">Ekspor CSV</button><button class="btn ghost sm" data-act="json">Cadangkan</button><button class="btn ghost sm" data-act="restore">Pulihkan</button></div><input type="file" id="rf" accept=".json,application/json" hidden></div>`;
}
function render(){const a=$("#app");
 if(!lic||!lic.ok){a.innerHTML=gateHtml();drawGoogle();return}
 if(!S.usaha){a.innerHTML=`<div class="top"><h1>Camilan</h1></div><p class="mute">Catat pesanan jajanan pasar, rencana produksi, dan tagihan. Semua data tersimpan di HP kamu, tanpa akun.</p><div class="card"><label for="un">Nama usaha</label><input id="un" placeholder="Contoh: Jajan Bu Rini"><button class="btn w" data-act="mulai">Mulai</button></div>`;return}
 const h={pesanan:pesananHtml,produksi:produksiHtml,pelanggan:pelangganHtml,produk:produkHtml,laporan:laporanHtml}[tab]();
 a.innerHTML=`<div class="top"><h1>${esc(S.usaha)}</h1><span class="mute">${tgl(today())}</span></div>`+licBar()+h
  +(tab==="pesanan"?`<button class="fab" data-act="onew">+ Pesanan</button>`:"")
  +`<nav class="nav"><div>${[["pesanan","Pesanan"],["produksi","Produksi"],["pelanggan","Pelanggan"],["produk","Produk"],["laporan","Laporan"]].map(([k,t])=>`<button class="${tab===k?"on":""}" data-act="tab" data-v="${k}">${t}</button>`).join("")}</div></nav>`+(sheet?sheetHtml():"")+(inv?invHtml():"")+(up?upHtml():"")+(legal?legalHtml():"");
}
function ordTotal(){return sum(S.produk,p=>p.harga*((sheet.q||{})[p.id]||0))}
function sheetHtml(){const s=sheet;
 if(s.k==="bayarp"){const o=S.pesan.find(x=>x.id===s.id);return`<div class="sheet" data-act="close"><div data-stop><div class="row"><h2>Catat pembayaran</h2><button class="x" data-act="close" aria-label="Tutup">×</button></div><div style="margin-top:6px"><b>${esc(o.nama)}</b><div class="mute">Total ${rp(tot(o))} · sudah dibayar ${rp(o.dibayar||0)} · sisa ${rp(sisa(o))}</div></div><label for="bj">Jumlah dibayar sekarang (Rp)</label><input id="bj" inputmode="numeric" value="${fmtN(sisa(o))}"><button class="btn w" data-act="savebayar">Simpan pembayaran</button></div></div>`}
 if(s.k==="produk")return`<div class="sheet" data-act="close"><div data-stop><div class="row"><h2>${s.id?"Ubah produk":"Produk baru"}</h2><button class="x" data-act="close" aria-label="Tutup">×</button></div>
 <label for="pn">Nama produk</label><input id="pn" value="${esc(s.nama||"")}" placeholder="Contoh: Klepon">
 <label for="ph">Harga jual per biji/porsi (Rp)</label><input id="ph" inputmode="numeric" value="${fmtN(s.harga)}">
 <label for="pm">Modal per biji/porsi (Rp, opsional)</label><input id="pm" inputmode="numeric" value="${fmtN(s.modal)}">
 <button class="btn w" data-act="savep">Simpan</button></div></div>`;
 const pl=pelanggan();
 return`<div class="sheet" data-act="close"><div data-stop><div class="row"><h2>${s.id?"Ubah pesanan":"Pesanan baru"}</h2><button class="x" data-act="close" aria-label="Tutup">×</button></div>
 <label for="on">Nama pelanggan</label><input id="on" list="pl" value="${esc(s.nama||"")}" autocomplete="off"><datalist id="pl">${pl.map(c=>`<option value="${esc(c.nama)}">`).join("")}</datalist>
 <label for="ow">Nomor WhatsApp (opsional)</label><input id="ow" inputmode="tel" placeholder="08xxxxxxxxxx" value="${esc(s.wa||"")}">
 <div class="row" style="gap:10px;align-items:flex-end"><div style="flex:1"><label for="ot">Tanggal diambil</label><input id="ot" type="date" value="${s.tgl||today()}"></div><div style="flex:1"><label for="oj">Jam diambil</label><input id="oj" type="time" value="${s.jam||""}"></div></div><div class="mute" id="ojad" style="margin-top:6px">${ojadTxt(s.tgl||today(),s.jam)}</div>
 <label>Isi pesanan</label>${S.produk.length?S.produk.map(p=>`<div class="line"><div><b>${esc(p.nama)}</b><div class="mute">${rp(p.harga)}</div></div><div class="qty"><button data-act="ostep" data-id="${p.id}" data-v="-1" aria-label="Kurangi">−</button><input class="qin" data-q="${p.id}" inputmode="numeric" onfocus="this.select()" aria-label="Jumlah ${esc(p.nama)}" value="${(s.q||{})[p.id]||0}"><button data-act="ostep" data-id="${p.id}" data-v="1" aria-label="Tambah">+</button></div></div>`).join(""):`<div class="mute">Tambahkan produk dulu di tab Produk.</div>`}
 <div class="row" style="margin-top:8px"><b>Total</b><b id="otot">${rp(ordTotal())}</b></div>
 <label for="od">Uang muka / DP (Rp)</label><input id="od" inputmode="numeric" value="${fmtN(s.dibayar)}">
 <label for="oc">Catatan (opsional)</label><input id="oc" value="${esc(s.catatan||"")}" placeholder="Contoh: dikirim, tanpa kelapa">
 <button class="btn w" data-act="saveo">Simpan pesanan</button></div></div>`;
}
function invHtml(){const o=inv;
 return`<div class="sheet" data-act="invclose"><div data-stop class="inv"><div class="row noprint"><h2>Invoice</h2><button class="x" data-act="invclose" aria-label="Tutup">×</button></div>
 <h2 style="margin-top:6px">${esc(S.usaha)}</h2><div class="mute">Invoice CML-${String(o.id).slice(-6)} · ${tgl(today())}</div>
 <div style="margin-top:8px">Kepada: <b>${esc(o.nama)}</b>${o.wa?` (${esc(o.wa)})`:""}<br>Diambil: ${jadwal(o)}</div>
 <table><tr><th>Item</th><th>Jml</th><th>Subtotal</th></tr>${o.items.map(i=>`<tr><td>${esc(i.nama)}<div class="mute">${rp(i.harga)}</div></td><td>${i.qty}</td><td>${rp(i.harga*i.qty)}</td></tr>`).join("")}</table>
 <div class="row"><span>Total</span><b>${rp(tot(o))}</b></div><div class="row"><span>Sudah dibayar</span><span>${rp(o.dibayar||0)}</span></div><div class="row"><b>Sisa</b><b class="${sisa(o)>0?"bad":"good"}">${rp(sisa(o))}</b></div>
 <div class="noprint"><button class="btn w" data-act="print">Cetak / Simpan PDF</button><a class="btn ghost w" target="_blank" rel="noopener" href="${waUrl(o,pesanTxt(o))}">Kirim via WhatsApp</a></div></div></div>`}
