/* Aplikasi: penanganan ketukan dan input, lalu jalankan */
document.addEventListener("click",e=>{
 const el=e.target.closest("[data-act]");if(!el)return;
 if(el.classList.contains("sheet")&&e.target!==el)return;
 const a=el.dataset.act,v=el.dataset.v,id=+el.dataset.id,o=S.pesan.find(x=>x.id===id);
 if(a==="am"){auth={...auth,mode:v,step:1,err:""};render();const f=$("#aemail")||$("#awa")||$("#akode");if(f)f.focus()}
 else if(a==="kirimkode"){const em=($("#aemail").value||"").trim().toLowerCase();auth.email=em;
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){auth.err=LMSG.email_invalid;render();return}
  auth.busy=true;auth.err="";render();api({aksi:"emailkode",email:em}).then(r=>{auth.busy=false;if(r.ok)auth.step=2;else auth.err=LMSG[r.alasan]||LMSG.jaringan;render()})}
 else if(a==="verifemail"){const kd=($("#akd").value||"").replace(/\D/g,"");if(kd.length!==6){auth.err=LMSG.kode_salah;render();return}
  lic=null;render();api({aksi:"emailverif",email:auth.email,kode:kd}).then(r=>{if(!r.ok&&(r.alasan==="kode_salah"||r.alasan==="kode_kadaluarsa")){lic={ok:false};auth.err=LMSG[r.alasan];render()}else finishLogin(r)})}
 else if(a==="mulaiwa"){const w=($("#awa").value||"").trim();auth.wa=w;if(w.replace(/\D/g,"").length<9){auth.err=LMSG.data_kurang;render();return}
  lic=null;render();api({aksi:"wa",wa:w}).then(finishLogin)}
 else if(a==="login"){const k=($("#akode").value||"").trim().toUpperCase();if(!k){auth.err=LMSG.tidak_terdaftar;render();return}
  lic=null;render();verif(k).then(r=>{lic=r;if(!r.ok&&r.msg!=="kedaluwarsa")auth.err=LMSG[r.msg]||"";render()})}
 else if(a==="ganti"){LSv({...LG(),kode:"",sampai:""});lic={ok:false};render()}
 else if(a==="upgrade"){openUp(lic&&lic.paket==="pro"?"pro":"standar")}
 else if(a==="upt"){up.t=v;render()}
 else if(a==="upd"){up.d=+v;render()}
 else if(a==="upclose"){up=null;render()}
 else if(a==="legal"){e.preventDefault();legal=true;render()}
 else if(a==="legalclose"){legal=false;render()}
 else if(a==="lock"){openUp("pro",v)}
 else if(a==="mulai"){const n=($("#un").value||"").trim();if(n.length<2){toast("Isi nama usaha dulu.");return}S.usaha=n;sv();render()}
 else if(a==="tab"){tab=v;render();scrollTo(0,0)}
 else if(a==="bayarp"){sheet={k:"bayarp",id};render()}
 else if(a==="savebayar"){const ob=S.pesan.find(x=>x.id===sheet.id),j=num($("#bj").value);if(!ob||!j){toast("Isi jumlah pembayaran.");return}
  const nb=Math.min(tot(ob),(ob.dibayar||0)+j);(ob.bayar=ob.bayar||[]).push({d:today(),jml:nb-(ob.dibayar||0)});ob.dibayar=nb;sv();sheet=null;render();toast(sisa(ob)>0?"Tersimpan. Sisa "+rp(sisa(ob)):"Lunas. Terima kasih!")}
 else if(a==="lihatutang"){tab="pesanan";view="daftar";flt="utang";render();scrollTo(0,0)}
 else if(a==="view"){view=v;render()}
 else if(a==="cday"){calD=v;render()}
 else if(a==="cm"){const [y,m]=calM.split("-").map(Number),dt=new Date(y,m-1+ +v,1);calM=dt.getFullYear()+"-"+String(dt.getMonth()+1).padStart(2,"0");render()}
 else if(a==="ctoday"){calM=today().slice(0,7);calD=today();render()}
 else if(a==="flt"){flt=v;render()}
 else if(a==="pd"){tp=addD(today(),+v);render()}
 else if(a==="close"){sheet=null;render()}
 else if(a==="onew"){sheet={k:"order",tgl:(view==="kal"?calD:today()),q:{},dibayar:0};render()}
 else if(a==="oedit"){const q={};o.items.forEach(i=>q[i.pid]=i.qty);sheet={k:"order",...o,q};render()}
 else if(a==="ostep"){keep();const q=sheet.q;q[id]=Math.max(0,(q[id]||0)+ +v);render()}
 else if(a==="saveo"){keep();const nama=(sheet.nama||"").trim(),it=S.produk.filter(p=>(sheet.q[p.id]||0)>0).map(p=>({pid:p.id,nama:p.nama,harga:p.harga,modal:p.modal||0,qty:sheet.q[p.id]}));
  if(!nama){toast("Isi nama pelanggan.");return}if(!it.length){toast("Pilih isi pesanan dulu.");return}if(!sheet.tgl){toast("Isi tanggal diambil.");return}if(!sheet.jam){toast("Isi jam diambil.");return}
  if(!sheet.id&&tier()!=="pro"&&S.pesan.filter(x=>x.tgl.slice(0,7)===sheet.tgl.slice(0,7)).length>=LIM.pesan){openUp("pro","Paket Standar dibatasi "+LIM.pesan+" pesanan per bulan.");return}
  const ord={id:sheet.id||Date.now(),nama,wa:(sheet.wa||"").trim(),tgl:sheet.tgl,jam:sheet.jam,items:it,dibayar:sheet.dibayar||0,catatan:(sheet.catatan||"").trim(),status:sheet.status||"baru"};
  if(sheet.id)S.pesan[S.pesan.findIndex(x=>x.id===sheet.id)]=ord;else S.pesan.push(ord);sv();sheet=null;render();toast("Pesanan tersimpan.")}
 else if(a==="maju"){o.status=ST[ST.indexOf(o.status)+1];sv();render()}
 else if(a==="lunas"){o.dibayar=tot(o);sv();render()}
 else if(a==="odel"){if(confirm("Hapus pesanan ini?")){S.pesan=S.pesan.filter(x=>x.id!==id);sv();render()}}
 else if(a==="inv"){if(tier()!=="pro"){openUp("pro","Invoice tersedia di paket Pro.");return}inv=o;render()}
 else if(a==="invclose"){inv=null;render()}
 else if(a==="print"){try{window.print()}catch(x){toast("Cetak tidak didukung di sini. Buka di browser biasa.")}}
 else if(a==="pbaru"){sheet={k:"produk"};render()}
 else if(a==="pedit"){sheet={k:"produk",...S.produk.find(x=>x.id===id)};render()}
 else if(a==="savep"){const nama=($("#pn").value||"").trim(),harga=num($("#ph").value),modal=num($("#pm").value);if(!nama||!harga){toast("Isi nama dan harga.");return}
  if(!sheet.id&&tier()!=="pro"&&S.produk.length>=LIM.produk){openUp("pro","Paket Standar dibatasi "+LIM.produk+" produk.");return}
  const p={id:sheet.id||Date.now(),nama,harga,modal};if(sheet.id)S.produk[S.produk.findIndex(x=>x.id===sheet.id)]=p;else S.produk.push(p);sv();sheet=null;render()}
 else if(a==="pdel"){if(confirm("Hapus produk ini? Pesanan lama tetap tersimpan.")){S.produk=S.produk.filter(x=>x.id!==id);sv();render()}}
 else if(a==="csv"){if(tier()!=="pro"){openUp("pro","Ekspor CSV tersedia di paket Pro.");return}csv()}
 else if(a==="json"){dl("camilan-cadangan-"+today()+".json",JSON.stringify({app:"nyemil-lokal",v:1,data:S}),"application/json")}
 else if(a==="restore"){const f=$("#rf");if(f)f.click()}
});
document.addEventListener("input",e=>{const t=e.target;
 if(t.id==="on"&&sheet){const c=pelanggan().find(x=>x.nama.toLowerCase()===t.value.trim().toLowerCase()),w=$("#ow");if(c&&c.wa&&w&&!w.value)w.value=c.wa;return}
 if(t.getAttribute("inputmode")!=="numeric")return;
 const pos=t.selectionStart||0,dg=t.value.slice(0,pos).replace(/\D/g,"").length,raw=t.value.replace(/\D/g,"").slice(0,12);
 t.value=raw===""?"":Number(raw).toLocaleString("id-ID");
 let c=0,n=0;while(c<t.value.length&&n<dg){if(/\d/.test(t.value[c]))n++;c++}
 try{t.setSelectionRange(c,c)}catch(_){}
 if(t.dataset.q&&sheet&&sheet.q){sheet.q[t.dataset.q]=num(t.value);const ot=$("#otot");if(ot)ot.textContent=rp(ordTotal())}
});
document.addEventListener("change",e=>{
 if((e.target.id==="ot"||e.target.id==="oj")&&$("#ojad")){$("#ojad").textContent=ojadTxt($("#ot").value,$("#oj").value)}
 if(e.target.id==="hm"){S.hmin=+e.target.value;sv();render()}
 if(e.target.id==="tp"){tp=e.target.value||today();render()}
 if(e.target.id==="bl"){bl=e.target.value||today().slice(0,7);render()}
 if(e.target.id==="rf"&&e.target.files&&e.target.files[0]){restore(e.target.files[0]);e.target.value=""}
});
render();boot();
