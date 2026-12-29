// Simulasi perusahaan berbasis aturan (tanpa API)
const ROLES={Resepsionis:4e6,Operasional:5e6,Akuntan:7e6,Programmer:9e6,Marketing:6e6},NAMES=['Andi','Putri','Joko','Maya','Rizki','Lina','Agus','Nia'];
const emp=(name,role,skill)=>({name,role,skill,gaji:ROLES[role],lelah:10,semangat:70,memori:[]});
let G={day:0,uang:5e8,utang:0,lantai:2,pasar:100,pesaing:100,reputasi:50,lapor:[],usul:[],pelamar:[],laba:[],staff:[emp('Sari','Resepsionis',60),emp('Budi','Operasional',55),emp('Dewi','Akuntan',65),emp('Raka','Programmer',70)]};
const rp=n=>'Rp'+Math.round(n/1e5)/10+' jt',clamp=n=>Math.max(0,Math.min(100,n));
const atasan=e=>e.jabatan=='Manajer'?'Owner':(G.staff.find(x=>x.jabatan=='Manajer')||{name:'Owner'}).name;
const catat=s=>{G.lapor.unshift(`H${G.day}: ${s}`);G.lapor.length=Math.min(G.lapor.length,30)};
function usul(e,type,text){if(G.usul.some(u=>u.type==type))return;G.usul.push({type,dari:e.name,text});catat(`${e.name} mengusulkan ke ${atasan(e)} (diteruskan ke Owner): ${text}`)}
const produk=e=>e.skill*(1-e.lelah/200)*(.5+e.semangat/200);
function endDay(rnd=Math.random){G.day++;
 G.pasar=Math.max(50,Math.min(160,G.pasar+(100-G.pasar)*.05+(rnd()-.5)*8));
 G.pesaing=Math.max(60,Math.min(180,G.pesaing+(rnd()-.45)*3));
 const total=G.staff.reduce((a,e)=>a+produk(e),0),pangsa=(50+G.reputasi)/(50+G.reputasi+G.pesaing);
 const masuk=total*G.pasar*pangsa*2000,keluar=G.staff.reduce((a,e)=>a+e.gaji/22,0)+G.lantai*4e5+G.utang*.0005,kena=Math.max(0,masuk-keluar)*.11,laba=masuk-keluar-kena;
 G.uang+=laba;G.laba.push({masuk,keluar,pajak:kena,laba});if(G.laba.length>30)G.laba.shift();
 for(const e of G.staff){e.lelah=clamp(e.lelah+6+rnd()*6-(e.lelah>60?4:0));e.skill=clamp(e.skill+.2);if(e.uangKurang=G.uang<0)e.semangat=clamp(e.semangat-8);
  e.memori.unshift(`H${G.day} kerja, lelah ${e.lelah|0}`);e.memori.length=Math.min(e.memori.length,10)}
 const tired=G.staff.find(e=>e.lelah>55);if(tired)usul(tired,'libur','Tim kelelahan, beri satu hari libur.');
 const fin=G.staff.find(e=>e.role=='Akuntan');if(fin&&laba<0)usul(fin,'hemat',`Rugi ${rp(-laba)}. Usul efisiensi biaya.`);
 const mk=G.staff.find(e=>e.role=='Marketing')||G.staff.find(e=>e.role=='Operasional');if(mk&&(G.pasar<95||G.reputasi<55))usul(mk,'promo',`Permintaan ${G.pasar|0}, reputasi ${G.reputasi|0}. Usul kampanye Rp15 jt.`);
 catat(`Laba hari ini ${rp(laba)}`)}
function putuskan(i,ya){const u=G.usul.splice(i,1)[0];if(!u)return;const e=G.staff.find(x=>x.name==u.dari);
 if(e){e.semangat=clamp(e.semangat+(ya?5:-5));e.memori.unshift(`Usulan ${u.type} ${ya?'disetujui':'ditolak'}`)}
 if(ya&&u.type=='libur'){for(const s of G.staff)s.lelah=clamp(s.lelah-35);G.uang-=G.staff.reduce((a,s)=>a+s.gaji/22,0)}
 if(ya&&u.type=='hemat'){G.uang+=3e6;for(const s of G.staff)s.semangat=clamp(s.semangat-3)}
 if(ya&&u.type=='promo'){G.uang-=15e6;G.reputasi=clamp(G.reputasi+8)}
 catat(`Owner ${ya?'menyetujui':'menolak'} usulan ${u.type}`)}
function lowongan(rnd=Math.random){G.uang-=1e6;const roles=Object.keys(ROLES),n=1+(G.reputasi/35|0);
 G.pelamar=Array.from({length:n},()=>{const name=NAMES.filter(x=>!G.staff.some(s=>s.name==x))[rnd()*4|0]||'Sam';return{name,role:roles[rnd()*roles.length|0],skill:35+rnd()*55|0,pengalaman:rnd()*8|0}})}
function rekrut(i){const p=G.pelamar[i];if(!p||G.staff.length>=7||G.staff.some(s=>s.name==p.name))return false;G.pelamar.splice(i,1);G.staff.push(emp(p.name,p.role,p.skill));catat(`${p.name} diterima sebagai ${p.role}`);return true}
function pecat(i){const e=G.staff.splice(i,1)[0];G.uang-=e.gaji;for(const s of G.staff)s.semangat=clamp(s.semangat-5);catat(`${e.name} diberhentikan, pesangon ${rp(e.gaji)}`);return e}
function promosi(i){const e=G.staff[i];if(e.skill<65||G.staff.some(x=>x.jabatan))return false;e.jabatan='Manajer';e.gaji*=1.3;catat(`${e.name} menjadi Manajer`);return true}
function rapat(){if(G.rapat==G.day)return false;G.rapat=G.day;for(const e of G.staff){e.semangat=clamp(e.semangat+4);catat(`Rapat, ${e.name}: ${e.lelah>55?'saya kelelahan':G.pasar<95?'permintaan pasar turun':'pekerjaan lancar'}`)}return true}
const biayaLantai=()=>2e8*(G.lantai-1);
function bangun(){if(G.lantai>=10||G.uang<biayaLantai()||G.laba.length<3)return false;G.uang-=biayaLantai();G.lantai++;catat(`Gedung menjadi ${G.lantai} lantai`);return true}
