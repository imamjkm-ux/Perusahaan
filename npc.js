const LOOK=[['#c68e6a','#a8324a','#1d1512'],['#a8714f','#2b5f8a','#111111'],['#e0b08a','#6b4a8c','#3a2416'],['#8d5a3b','#2f6b47','#0d0b0a'],['#d39c76','#b56a1e','#4a2c18'],['#b98262','#44525c','#1a1a1a'],['#e8bd9a','#1f7a78','#2a1a10']];
const WARNA={},warna=(c,kind='')=>WARNA[c+kind]||(WARNA[c+kind]=mat('w'+c+kind,c,kind));
function bicara(n,teks){const g=n.bt.getContext();g.fillStyle='#f4f7f6';g.fillRect(0,0,512,128);n.bt.drawText(teks,16,80,'bold 38px sans-serif','#18313a',null);n.bubble.setEnabled(true);n.say=3}
const staf=n=>G.staff.find(e=>e.name==n.name)||{lelah:0,semangat:70};
function sapa(n){const e=staf(n);n.nod=1;bicara(n,Hands.held?'Ada dokumen, Pak/Bu?':e.lelah>55?'Saya agak lelah...':e.semangat<45?'Saya kurang semangat.':'Siap, Pak/Bu!');
 return `${n.name} (${n.role}): "Saya ${n.state}. Lelah ${e.lelah|0}, semangat ${e.semangat|0}."`}
function reaksi(n,dt,t,duduk){const e=staf(n),p=n.root.position,dx=P.x-p.x,dz=P.z-p.z,dekat=level(P.y)==0&&Math.hypot(dx,dz)<2.3;
 if(dekat&&!n.dekat){n.wave=1.4;bicara(n,'Halo, Pak/Bu!')}n.dekat=dekat;
 let a=0;if(dekat){a=Math.atan2(dx,dz)-n.root.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));a=Math.max(-1.3,Math.min(1.3,a))}
 n.head.rotation.y+=(a-n.head.rotation.y)*Math.min(1,dt*5);
 n.nod=Math.max(0,n.nod-dt);n.head.rotation.x=e.lelah>55?.25:Math.sin(n.nod*14)*.2*n.nod;
 const mood=e.lelah>55||e.semangat<45?-1:dekat||e.semangat>65?1:0;
 n.corners.forEach(c=>c.position.y=-.065+mood*.016);n.brows.forEach((b,k)=>b.rotation.z=mood<0?(k?-.25:.25):0);
 n.arms[1].rotation.z=0;if(n.wave>0){n.wave-=dt;if(!duduk){n.arms[1].rotation.x=0;n.arms[1].rotation.z=2.5+Math.sin(t*12)*.3}}
 if(n.say>0&&(n.say-=dt)<=0)n.bubble.setEnabled(false)}
const SEATS=[[-3,-2.6],[-5,1.4],[-2,1.4],[3,1.4],[-5,4.4],[-2,4.4],[3,4.4]];
function spawn([name,role,x,z],i){
 const root=new B.TransformNode(name,scene),look=LOOK[i%LOOK.length],skin=warna(look[0]),shirt=warna(look[1],'weave'),hair=warna(look[2]),dark=warna('#20262b');
 const put=(m,parent,x,y,z,material)=>{m.parent=parent;m.position.set(x,y,z);m.material=material;shadows.addShadowCaster(m);return m};
 const cap=(h,rad,p,x,y,z,m)=>put(B.MeshBuilder.CreateCapsule('c',{height:h,radius:rad,tessellation:10},scene),p,x,y,z,m);
 const ball=(d,p,x,y,z,m)=>put(B.MeshBuilder.CreateSphere('s',{diameter:d,segments:10},scene),p,x,y,z,m);
 const bar=(w,h,p,x,y,z,m)=>put(B.MeshBuilder.CreateBox('f',{width:w,height:h,depth:.015},scene),p,x,y,z,m);
 cap(.72,.2,root,0,1.15,0,shirt).scaling.z=.7;cap(.14,.055,root,0,1.52,0,skin);
 const head=new B.TransformNode('h',scene);head.parent=root;head.position.set(0,1.68,0);
 ball(.3,head,0,0,0,skin);ball(.32,head,0,.055,-.035,hair).scaling.y=.82;
 if(i%2==0)cap(.34,.09,head,0,-.08,-.11,hair);
 const brows=[],corners=[];
 for(const s of[-1,1]){ball(.035,head,s*.055,.015,.14,dark);brows.push(bar(.06,.012,head,s*.055,.058,.142,hair));corners.push(bar(.03,.012,head,s*.033,-.065,.14,dark))}
 bar(.04,.012,head,0,-.068,.145,dark);ball(.035,head,0,-.025,.148,skin);
 const limb=(x,y,len,rad,m,end,d)=>{const p=new B.TransformNode('l',scene);p.parent=root;p.position.set(x,y,0);cap(len,rad,p,0,-len/2,0,m);ball(d,p,0,-len,.02,end);return p};
 const legs=[-.11,.11].map(x=>limb(x,.82,.8,.075,dark,dark,.15)),arms=[-.27,.27].map(x=>limb(x,1.42,.62,.055,shirt,skin,.1));
 const bubble=B.MeshBuilder.CreatePlane('b',{width:1.3,height:.33},scene),bt=new B.DynamicTexture('bt',{width:512,height:128},scene,true),bm=new B.StandardMaterial('bm',scene);
 bubble.parent=root;bubble.position.y=2.15;bubble.billboardMode=7;bm.emissiveTexture=bt;bm.disableLighting=true;bubble.material=bm;bubble.setEnabled(false);
 const path=[[0,-9],[0,-5],[.6,-1.8],[.6,z],[x,z]];root.position.set((i-1.5)*.8,0,-9-i*.3);
 return{head,brows,corners,bubble,bt,say:0,wave:0,nod:0,dekat:false,seat:i,name,role,root,legs,arms,path,i:0,state:'di luar',delay:i*4}}
const npcs=[['Sari','Resepsionis'],['Budi','Operasional'],['Dewi','Akuntan'],['Raka','Programmer']].map((a,i)=>spawn([...a,...SEATS[i]],i));
function goal(min){if(min<480||min>=960)return'pulang';if(min>=720&&min<780)return'istirahat';return'kerja'}
function updateNpc(n,min,t,dt){const g=goal(min),p=n.root.position;
 let target=g=='pulang'?0:g=='istirahat'?3:4;if(n.i==0&&g!='pulang'&&(n.delay-=dt)>0)target=0;
 // istirahat: berkumpul di lorong
 const next=n.i<target?n.i+1:n.i>target?n.i-1:n.i,[tx,tz]=n.path[next],dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz),walk=d>.05;
 if(walk){const s=Math.min(d,dt*1.3);p.x+=dx/d*s;p.z+=dz/d*s;n.root.rotation.y=Math.atan2(dx,dz)}else{n.i=next;if(next==4)n.root.rotation.y=Math.PI}
 const sit=!walk&&n.i==4&&g=='kerja',w=walk?Math.sin(t*7)*.5:0;p.y=sit?-.25:0;
 n.legs.forEach((l,k)=>l.rotation.x=sit?-1.5:(k?w:-w));n.arms.forEach((a,k)=>a.rotation.x=sit?-1+Math.sin(t*12+k*3)*.08:(k?-w:w));
 n.state=walk?(g=='pulang'?'sedang pulang':'sedang berjalan'):n.i==0?'di luar kantor':g=='istirahat'?'istirahat':'mengetik di meja';
 reaksi(n,dt,t,sit);const main=doors[0];if(walk&&Math.hypot(p.x-main.x,p.z-main.z)<1.6&&!main.open)setDoor(main,true)}
