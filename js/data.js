/* Data: ekspor CSV, cadangan, pemulihan */
function dl(name,text,type){try{const u=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast("File "+name+" diunduh.")}catch(e){toast("Unduhan tidak didukung di sini. Buka di browser biasa.")}}
function csv(){const c=v=>`"${String(v==null?"":v).replace(/"/g,'""')}"`;const r=[["Hari","Tanggal ambil","Jam ambil","Pelanggan","WhatsApp","Produk","Jumlah","Harga","Subtotal","Status","Dibayar (per pesanan)"]];
 S.pesan.forEach(o=>o.items.forEach(i=>r.push([hariN(o.tgl),o.tgl,o.jam||"",o.nama,o.wa||"",i.nama,i.qty,i.harga,i.harga*i.qty,SL[o.status],o.dibayar||0])));
 dl("camilan-pesanan-"+today()+".csv","\ufeff"+r.map(a=>a.map(c).join(";")).join("\r\n"),"text/csv;charset=utf-8")}
function restore(f){const r=new FileReader();r.onload=()=>{try{const j=JSON.parse(r.result),d=j&&j.app==="nyemil-lokal"?j.data:null;if(!d||!Array.isArray(d.produk)||!Array.isArray(d.pesan))throw 0;
 if(!confirm("Ganti data sekarang dengan cadangan ("+d.produk.length+" produk, "+d.pesan.length+" pesanan)?"))return;S=d;sv();toast("Data dipulihkan.");render()}catch(e){toast("File cadangan tidak valid.")}};r.readAsText(f)}
function keep(){const g=i=>{const e=$(i);return e?e.value:undefined};if(g("#on")===undefined)return;sheet.nama=g("#on");sheet.wa=g("#ow");sheet.tgl=g("#ot");sheet.jam=g("#oj");sheet.dibayar=num(g("#od"));sheet.catatan=g("#oc")}
