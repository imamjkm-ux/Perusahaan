let tab='Ringkasan',floors=2,extra=[];
function syncWorld(){for(;floors<G.lantai;floors++)extra.push(box(16.4,H-.2,12.4,0,floors*H+H/2,0,M.wall,true));
 for(const e of G.staff)if(!npcs.some(n=>n.name==e.name)){const used=npcs.map(n=>n.seat),k=[0,1,2,3,4,5,6].find(i=>!used.includes(i));npcs.push(spawn([e.name,e.role,...SEATS[k]],k))}
 for(let i=npcs.length-1;i>=0;i--)if(!G.staff.some(e=>e.name==npcs[i].name)){npcs[i].root.dispose();npcs.splice(i,1)}}
function show(t=tab){tab=t;const el=$('text');el.textContent='';
 const p=s=>{const d=document.createElement('p');d.textContent=s;el.append(d);return d},btn=(s,f,to=el)=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>{if(f()===false)say('Syarat belum terpenuhi.');syncWorld();show();save()};to.append(b,' ')};
 for(const n of['Ringkasan','Karyawan','Rekrut','Usulan','Laporan']){const b=document.createElement('button');b.textContent=n;b.onclick=()=>show(n);el.append(b,' ')}
 if(t=='Ringkasan'){const l=G.laba.at(-1);p(`Kas ${rp(G.uang)} | Utang ${rp(G.utang)}\nPasar ${G.pasar|0} | Pesaing ${G.pesaing|0} | Reputasi ${G.reputasi|0}\nGedung ${G.lantai} lantai`);
  if(l)p(`Laba rugi terakhir\nPendapatan ${rp(l.masuk)}\nBiaya ${rp(l.keluar)}\nPajak ${rp(l.pajak)}\nLaba ${rp(l.laba)}`);
  btn('Rapat tim',rapat);btn(`Tambah lantai (${rp(biayaLantai())})`,bangun);btn('Pinjam Rp100 jt',()=>{if(G.utang>=5e8)return false;G.utang+=1e8;G.uang+=1e8});btn('Bayar utang Rp100 jt',()=>{if(!G.utang||G.uang<1e8)return false;G.utang-=1e8;G.uang-=1e8});btn('Akhiri hari',()=>{if(G.doneDay!=day){endDay();G.doneDay=day}day++;min=470})}
 if(t=='Karyawan')G.staff.forEach((e,i)=>{const d=p(`${e.name}, ${e.role}${e.jabatan?' (Manajer)':''}\nAtasan ${atasan(e)} | gaji ${rp(e.gaji)}\nSkill ${e.skill|0} | lelah ${e.lelah|0} | semangat ${e.semangat|0}\n`);btn('Jadikan manajer',()=>promosi(i),d);btn('Berhentikan',()=>{pecat(i)},d)});
 if(t=='Rekrut'){btn('Buka lowongan (Rp1 jt)',()=>lowongan());p(`Meja terisi ${G.staff.length}/7`);G.pelamar.forEach((c,i)=>{const d=p(`${c.name}, ${c.role}, skill ${c.skill}, pengalaman ${c.pengalaman} th, gaji ${rp(ROLES[c.role])}\n`);btn('Terima',()=>rekrut(i),d);btn('Tolak',()=>{G.pelamar.splice(i,1)},d)})}
 if(t=='Usulan'){if(!G.usul.length)p('Belum ada usulan. Usulan muncul setelah hari kerja berakhir.');G.usul.forEach((u,i)=>{const d=p(`${u.dari}: ${u.text}\n`);btn('Setuju',()=>putuskan(i,true),d);btn('Tolak',()=>putuskan(i,false),d)})}
 if(t=='Laporan')p(G.lapor.join('\n')||'Belum ada laporan.')}
