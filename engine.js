const canvas=document.getElementById('c'),engine=new BABYLON.Engine(canvas,true),scene=new BABYLON.Scene(engine),B=BABYLON,V=(x,y,z)=>new B.Vector3(x,y,z);
engine.setHardwareScalingLevel(Math.max(1,devicePixelRatio/1.5));
const hemi=new B.HemisphericLight('h',V(0,1,0),scene),sun=new B.DirectionalLight('s',V(-.4,-1,.5),scene);
sun.position=V(8,15,-12);
const shadows=new B.ShadowGenerator(1024,sun);shadows.usePercentageCloserFiltering=true;
// tekstur prosedural 512px, tanpa file gambar
function mat(name,base,kind,scale=1){
 const m=new B.StandardMaterial(name,scene),t=new B.DynamicTexture(name,512,scene,true),g=t.getContext(),R=Math.random;
 const r=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 r(base,0,0,512,512);
 for(let i=0;i<6000;i++)r(i%2?'#ffffff0d':'#0000000f',R()*512,R()*512,2,2);
 if(kind=='wood')for(let y=0;y<512;y+=64){r(`rgba(40,20,5,${R()*.25})`,0,y,512,64);r('#0007',0,y,512,2);r('#0007',R()*512,y,3,64);for(let i=0;i<40;i++)r('#3a1c0838',R()*512,y+R()*62,30+R()*150,1.5)}
 if(kind=='tile')for(let x=0;x<512;x+=128)for(let y=0;y<512;y+=128){r(`rgba(255,255,255,${R()*.12})`,x,y,128,128);r('#0006',x,y,128,3);r('#0006',x,y,3,128);
  g.strokeStyle='#55606040';g.beginPath();g.moveTo(x+R()*128,y);g.bezierCurveTo(x+R()*128,y+40,x+R()*128,y+80,x+R()*128,y+128);g.stroke()}
 if(kind=='weave')for(let i=0;i<512;i+=6){r('#0000001c',i,0,2,512);r('#ffffff14',0,i,512,2)}
 if(kind=='brush')for(let i=0;i<500;i++)r(i%2?'#ffffff1a':'#0000001a',0,R()*512,512,1);
 t.update();t.uScale=t.vScale=scale;t.anisotropicFilteringLevel=4;m.diffuseTexture=t;
 const shiny=kind=='tile'||kind=='brush';m.specularColor=shiny?new B.Color3(.35,.35,.35):new B.Color3(.05,.05,.05);m.specularPower=64;return m}
const M={wall:mat('wall','#ddd8ca','',2),floor:mat('floor','#9aa3a0','tile',6),wood:mat('wood','#8a5a36','wood'),metal:mat('metal','#7a868c','brush'),cloth:mat('cloth','#2f5d62','weave',2),skin:mat('skin','#c68e6a',''),ground:mat('ground','#777a72','',20),glass:mat('glass','#9fd3df',''),paper:mat('paper','#eeeade','')};
M.glass.alpha=.3;M.glass.specularColor=new B.Color3(.8,.8,.8);
function box(w,h,d,x,y,z,m,cast){const b=B.MeshBuilder.CreateBox('b',{width:w,height:h,depth:d},scene);b.position.set(x,y,z);b.material=m;b.receiveShadows=true;if(cast)shadows.addShadowCaster(b);return b}
