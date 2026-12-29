const $=id=>document.getElementById(id),cam=new B.FreeCamera('cam',V(0,1.65,-9),scene);
cam.inputs.clear();cam.minZ=.05;Hands.init(cam);
let min=470,day=1,t=0,msgT=0,ready=false;
const say=s=>{$('msg').textContent=s;msgT=5};
function setDoor(d,open){d.open=open;const i=walls.indexOf(d.col);if(open&&i>=0)walls.splice(i,1);if(!open&&i<0)walls.push(d.col)}
function nearest(){const f=level(P.y),all=[{type:'lift',x:lift.x,z:inLift()?-5.6:lift.z,f},...doors.map(d=>({type:'door',ref:d,x:d.x,z:d.z,f:d.f})),...things.filter(o=>!(o.type=='doc'&&Hands.held)),...npcs.map(n=>({type:'npc',ref:n,x:n.root.position.x,z:n.root.position.z,f:0}))];
 let best,bd=1.9;for(const o of all){const dx=o.x-P.x,dz=o.z-P.z,d=Math.hypot(dx,dz);if(o.f==f&&d<bd&&(dx*Math.sin(P.yaw)+dz*Math.cos(P.yaw))/d>.3){best=o;bd=d}}return best}
function act(){const o=nearest();Hands.reach=1;if(inLift()||o&&o.type=='lift')return useLift();
 if(!o){if(Hands.held){Hands.held=false;doc.parent=null;doc.rotation.x=0;doc.position.set(-4.4,H+.85,1.1);say('Dokumen dikembalikan ke meja Owner.')}return}
 if(o.type=='door'){const d=o.ref;if(d.open&&Math.hypot(d.x-P.x,d.z-P.z)<.7)return say('Mundur sedikit untuk menutup pintu.');setDoor(d,!d.open)}
 if(o.type=='npc')say(sapa(o.ref));
 if(o.type=='doc'){Hands.held=true;say('Dokumen dipegang. Tekan Interaksi di area kosong untuk mengembalikan.')}
 if(o.type=='pc'){$('panel').hidden=false;show('Ringkasan')}}
const snapshot=()=>({company:G,x:P.x,y:P.y,z:P.z,yaw:P.yaw,min,day,held:Hands.held,doors:doors.map(d=>d.open)});
const save=()=>DB.save(snapshot()).then(()=>say('Tersimpan.'),()=>say('Gagal menyimpan. Periksa izin penyimpanan browser.'));
DB.load().then(s=>{if(!s)return;Object.assign(P,{x:s.x,y:s.y,z:s.z,yaw:s.yaw});min=s.min;if(s.company)G=s.company;syncWorld();day=s.day;Hands.held=s.held;s.doors.forEach((o,i)=>setDoor(doors[i],o))}).catch(()=>say('Data lama tidak bisa dibaca.')).finally(()=>ready=true);
$('act').onclick=act;$('save').onclick=save;$('close').onclick=()=>$('panel').hidden=true;
let shadowOn=localStorage.getItem('shadow')!='0';const applyShadow=()=>scene.shadowsEnabled=shadowOn;applyShadow();
$('shadow').onclick=()=>{shadowOn=!shadowOn;localStorage.setItem('shadow',shadowOn?'1':'0');applyShadow()};
onkeydown=e=>{P.keys[e.code]=true;if(e.code=='KeyE')act()};onkeyup=e=>P.keys[e.code]=false;
let look=null;canvas.onpointerdown=e=>look={id:e.pointerId,x:e.clientX,y:e.clientY};
onpointermove=e=>{if(look&&e.pointerId==look.id){P.yaw+=(e.clientX-look.x)*.005;P.pitch=Math.max(-1.2,Math.min(1.2,P.pitch+(e.clientY-look.y)*.005));look.x=e.clientX;look.y=e.clientY}};
onpointerup=onpointercancel=e=>{if(look&&e.pointerId==look.id)look=null};
const joy=$('joy'),knob=joy.firstChild;
const stick=e=>{const r=joy.getBoundingClientRect();P.jx=Math.max(-1,Math.min(1,(e.clientX-r.left-55)/40));P.jz=Math.max(-1,Math.min(1,-(e.clientY-r.top-55)/40));knob.style.transform=`translate(${P.jx*30}px,${-P.jz*30}px)`};
joy.onpointerdown=e=>{joy.setPointerCapture(e.pointerId);stick(e)};joy.onpointermove=e=>{if(joy.hasPointerCapture(e.pointerId))stick(e)};
joy.onpointerup=joy.onpointercancel=()=>{P.jx=P.jz=0;knob.style.transform=''};
// hujan tiap hari ke-3, hanya di luar gedung
const rain=new B.ParticleSystem('r',600,scene),drop=new B.DynamicTexture('d',8,scene);drop.getContext().fillStyle='#cde';drop.getContext().fillRect(3,0,2,8);drop.update();
rain.particleTexture=drop;rain.emitter=V(0,9,0);rain.minEmitBox=V(-20,0,-30);rain.maxEmitBox=V(20,0,-8);rain.direction1=rain.direction2=V(0,-12,0);rain.emitRate=300;rain.minSize=.05;rain.maxSize=.12;rain.minLifeTime=rain.maxLifeTime=.75;let raining=false;
engine.runRenderLoop(()=>{const dt=Math.min(.05,engine.getDeltaTime()/1000);t+=dt;
 if(ready){min+=dt*2;if(min>=960&&G.doneDay!=day){endDay();G.doneDay=day;say('Hari kerja selesai. Cek usulan di komputer.')}if(min>=1440){min=0;day++}
  const k=P.keys,fw=P.jz+(k.KeyW?1:0)-(k.KeyS?1:0),sd=P.jx+(k.KeyD?1:0)-(k.KeyA?1:0),s=Math.sin(P.yaw),c=Math.cos(P.yaw),sp=dt*3/Math.max(1,Math.hypot(fw,sd));
  if($('panel').hidden&&!lift.time)move((s*fw+c*sd)*sp,(c*fw-s*sd)*sp);
  npcs.forEach(n=>updateNpc(n,min,t,dt));const wet=day%3==0;if(wet!=raining){raining=wet;wet?rain.start():rain.stop()}Hands.update(t,dt,fw||sd)}
 updateLift(Math.min(.05,engine.getDeltaTime()/1000));
 for(const d of doors)d.pivot.rotation.y+=((d.open?-1.5:0)-d.pivot.rotation.y)*Math.min(1,dt*6);
 cam.position.set(P.x,P.y+1.65,P.z);cam.rotation.set(P.pitch,P.yaw,0);
 const daylight=Math.max(.08,Math.sin((min-360)/720*Math.PI));sun.intensity=daylight*.8;hemi.intensity=.35+daylight*.4;scene.clearColor=new B.Color4(.5*daylight,.72*daylight,.85*daylight+.05,1);
 $('clock').textContent=`Hari ${day}, ${String(min/60|0).padStart(2,'0')}:${String(min%60|0).padStart(2,'0')}`;
 if(msgT>0&&(msgT-=dt)<=0)$('msg').textContent='';scene.render()});
onresize=()=>engine.resize();document.onvisibilitychange=()=>{if(document.hidden&&ready)save()};
if('serviceWorker'in navigator&&location.protocol!='file:')navigator.serviceWorker.register('sw.js');
