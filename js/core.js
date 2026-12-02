/* Inti: data, helper tanggal dan angka, pelanggan */
const KEY="nyemil-lokal";
let S={usaha:"",produk:[],pesan:[]},tab="pesanan",flt="aktif",sheet=null,inv=null,tp=today(),bl=today().slice(0,7),view="daftar",calM=today().slice(0,7),calD=today();
try{const r=localStorage.getItem(KEY);if(r)S=JSON.parse(r)}catch(e){}
const sv=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s);
const esc=t=>String(t==null?"":t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rp=n=>(n<0?"-":"")+"Rp"+Math.abs(Math.round(n)).toLocaleString("id-ID");
const num=v=>parseInt(String(v||"").replace(/\D/g,"").slice(0,12))||0;
const fmtN=n=>n?Number(n).toLocaleString("id-ID"):"";
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
function today(){return new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)}
const addD=(d,n)=>{const x=new Date(d+"T00:00");x.setDate(x.getDate()+n);return new Date(x.getTime()-x.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const tgl=d=>new Date(d+"T00:00").toLocaleDateString("id-ID",{weekday:"short",day:"numeric",month:"short"});
const jamF=j=>j?String(j).replace(":","."):"";
const tglP=d=>new Date(d+"T00:00").toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
const hariN=d=>new Date(d+"T00:00").toLocaleDateString("id-ID",{weekday:"long"});
const jadwal=o=>tglP(o.tgl)+(o.jam?", pukul "+jamF(o.jam):"");
const relTag=d=>d===today()?" (Hari ini)":d===addD(today(),1)?" (Besok)":"";
const tl=o=>Math.round((new Date(today()+"T00:00")-new Date(o.tgl+"T00:00"))/864e5);
const ojadTxt=(d,j)=>d?"Diambil: "+tglP(d)+(j?", pukul "+jamF(j):""):"";
const rel=d=>d===today()?"Hari ini":d===addD(today(),1)?"Besok":tgl(d);
function toast(t){const e=document.createElement("div");e.className="toast";e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),3500)}
const ST=["baru","proses","siap","selesai"],SL={baru:"Baru",proses:"Diproses",siap:"Siap diambil",selesai:"Selesai"};
const tot=o=>sum(o.items,i=>i.harga*i.qty),sisa=o=>tot(o)-(o.dibayar||0);
const waNum=w=>{let d=String(w||"").replace(/\D/g,"");if(d.startsWith("0"))d="62"+d.slice(1);return d};
const waUrl=(o,txt)=>"https://wa.me/"+waNum(o&&o.wa)+"?text="+encodeURIComponent(txt);
function pesanTxt(o){return`Halo ${o.nama}, ini rincian pesanan di *${S.usaha}*:\n\n`+o.items.map(i=>`${i.qty}× ${i.nama}  ${rp(i.harga*i.qty)}`).join("\n")+`\n\nTotal: ${rp(tot(o))}\nSudah dibayar: ${rp(o.dibayar||0)}\nSisa: ${rp(sisa(o))}\nDiambil: ${jadwal(o)}\n\nTerima kasih 🙏`}
function pelanggan(){const m={};S.pesan.forEach(o=>{const k=waNum(o.wa)||o.nama.toLowerCase();const c=m[k]||(m[k]={nama:o.nama,wa:o.wa,n:0,total:0,sisa:0});c.n++;c.total+=tot(o);c.sisa+=sisa(o);if(o.wa)c.wa=o.wa});return Object.values(m).sort((a,b)=>b.total-a.total)}
