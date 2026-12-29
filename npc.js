const npcs=[['Sari','Resepsionis',-3,-2.6],['Budi','Staf Operasional',-5,1.4],['Dewi','Akuntan',-2,1.4],['Raka','Programmer',3,1.4]].map(([name,role,x,z],i)=>{
 const root=new B.TransformNode(name,scene),part=(w,h,d,px,py,m)=>{const b=box(w,h,d,px,py,0,m,true);b.parent=root;return b};
 part(.45,.65,.28,0,1.15,M.cloth);part(.28,.3,.28,0,1.65,M.skin);
 const limb=(px,py,len,m)=>{const p=new B.TransformNode('l',scene);p.parent=root;p.position.set(px,py,0);const b=box(.14,len,.16,0,-len/2,0,m,true);b.parent=p;return p};
 const legs=[-.12,.12].map(px=>limb(px,.82,.82,M.metal)),arms=[-.31,.31].map(px=>limb(px,1.45,.65,M.cloth));
 const path=[[0,-9],[0,-5],[.6,-1.8],[.6,z],[x,z]];root.position.set((i-1.5)*.8,0,-9-i*.3);
 return{name,role,root,legs,arms,path,i:0,state:'di luar',delay:i*4}});
function goal(min){if(min<480||min>=960)return'pulang';if(min>=720&&min<780)return'istirahat';return'kerja'}
function updateNpc(n,min,t,dt){const g=goal(min),p=n.root.position;
 let target=g=='pulang'?0:g=='istirahat'?3:4;if(n.i==0&&g!='pulang'&&(n.delay-=dt)>0)target=0;
 // istirahat: berkumpul di lorong
 const next=n.i<target?n.i+1:n.i>target?n.i-1:n.i,[tx,tz]=n.path[next],dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz),walk=d>.05;
 if(walk){const s=Math.min(d,dt*1.3);p.x+=dx/d*s;p.z+=dz/d*s;n.root.rotation.y=Math.atan2(dx,dz)}else{n.i=next;if(next==4)n.root.rotation.y=Math.PI}
 const sit=!walk&&n.i==4&&g=='kerja',w=walk?Math.sin(t*7)*.5:0;p.y=sit?-.25:0;
 n.legs.forEach((l,k)=>l.rotation.x=sit?-1.5:(k?w:-w));n.arms.forEach((a,k)=>a.rotation.x=sit?-1+Math.sin(t*12+k*3)*.08:(k?-w:w));
 n.state=walk?(g=='pulang'?'sedang pulang':'sedang berjalan'):n.i==0?'di luar kantor':g=='istirahat'?'istirahat':'mengetik di meja';
 const main=doors[0];if(walk&&Math.hypot(p.x-main.x,p.z-main.z)<1.6&&!main.open)setDoor(main,true)}
