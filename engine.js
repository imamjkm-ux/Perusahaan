const canvas=document.getElementById('c'),engine=new BABYLON.Engine(canvas,true),scene=new BABYLON.Scene(engine),B=BABYLON,V=(x,y,z)=>new B.Vector3(x,y,z);
engine.setHardwareScalingLevel(Math.max(1,devicePixelRatio/1.5));
const hemi=new B.HemisphericLight('h',V(0,1,0),scene),sun=new B.DirectionalLight('s',V(-.4,-1,.5),scene);
sun.position=V(8,15,-12);
const shadows=new B.ShadowGenerator(1024,sun);shadows.usePercentageCloserFiltering=true;
// tekstur prosedural, tanpa file gambar
function mat(name,base,kind,scale=1){
 const m=new B.StandardMaterial(name,scene),t=new B.DynamicTexture(name,256,scene,true),g=t.getContext();
 g.fillStyle=base;g.fillRect(0,0,256,256);
 for(let i=0;i<1800;i++){g.fillStyle=i%2?'#ffffff12':'#00000014';g.fillRect(Math.random()*256,Math.random()*256,kind=='wood'?40:3,2)}
 g.strokeStyle='#0004';if(kind=='tile')for(let i=0;i<=256;i+=64){g.strokeRect(i,0,64,256);g.strokeRect(0,i,256,64)}
 t.update();t.uScale=t.vScale=scale;m.diffuseTexture=t;m.specularColor=new B.Color3(.08,.08,.08);return m}
const M={wall:mat('wall','#d9d5c9','',2),floor:mat('floor','#9aa3a0','tile',6),wood:mat('wood','#8a5a36','wood'),metal:mat('metal','#596469',''),cloth:mat('cloth','#2f5d62',''),skin:mat('skin','#c68e6a',''),ground:mat('ground','#777a72','',20),glass:mat('glass','#9fd3df',''),paper:mat('paper','#eeeade','')};
M.glass.alpha=.3;M.glass.specularColor=new B.Color3(.8,.8,.8);
function box(w,h,d,x,y,z,m,cast){const b=B.MeshBuilder.CreateBox('b',{width:w,height:h,depth:d},scene);b.position.set(x,y,z);b.material=m;b.receiveShadows=true;if(cast)shadows.addShadowCaster(b);return b}
