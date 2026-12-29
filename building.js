const H=3.2,walls=[],doors=[],things=[];
// penghalang tabrakan: f = lantai (0/1), null = keduanya
const block=(x1,z1,x2,z2,f=null)=>walls.push({x1,z1,x2,z2,f});
function wall(x1,z1,x2,z2,f,m=M.wall){box(x2-x1,H-.15,z2-z1,(x1+x2)/2,f*H+H/2,(z1+z2)/2,m);block(x1,z1,x2,z2,f)}
function door(x,z,f,alongX,name){const pivot=new B.TransformNode('p',scene);pivot.position.set(x-(alongX?.8:0),f*H,z-(alongX?0:.8));
 const leaf=box(alongX?1.6:.08,2.4,alongX?.08:1.6,alongX?.8:0,1.2,alongX?0:.8,M.wood);leaf.parent=pivot;
 const knob=box(.1,.1,.18,alongX?1.35:0,1.1,alongX?0:1.35,M.metal);knob.parent=pivot;
 const d={name,x,z,f,open:false,pivot,col:{x1:x-(alongX?.8:.1),x2:x+(alongX?.8:.1),z1:z-(alongX?.1:.8),z2:z+(alongX?.1:.8),f}};
 doors.push(d);walls.push(d.col);return d}
function desk(x,z,f){const y=f*H;box(1.6,.08,.8,x,y+.78,z,M.wood,true);for(const s of[-.7,.7])box(.08,.74,.7,x+s,y+.37,z,M.metal);
 box(.6,.4,.05,x,y+1.1,z-.15,M.metal,true);box(.5,.03,.2,x,y+.84,z+.15,M.metal);box(.5,.1,.5,x,y+.45,z+.9,M.cloth,true);box(.5,.6,.08,x,y+.8,z+1.15,M.cloth,true);block(x-.8,z-.4,x+.8,z+.4,f)}
box(60,.1,60,0,-.1,0,M.ground);box(16,.06,12,0,0,0,M.floor);
for(const[w,d,x,z]of[[13.5,12,-1.25,0],[2.5,3,6.75,-4.5],[2.5,3,6.75,4.5]])box(w,.15,d,x,H-.08,z,M.floor);
box(16,.15,12,0,2*H,0,M.wall);
for(const f of[0,1]){wall(-8.2,-6,-8,6,f);wall(8,-6,8.2,6,f);wall(-8,6,8,6.2,f);
 wall(5.4,-3,5.55,3,f);wall(7.45,-3,7.6,3,f);
 for(const x of[-5,-2,2,5])box(1.8,1.3,.05,x,f*H+1.7,5.97,M.glass);
 for(const x of[-4,3]){const l=box(1.2,.05,.4,x,f*H+H-.2,0,M.paper);l.material=M.paper.clone('lamp');l.material.emissiveColor=new B.Color3(.9,.85,.7)}}
wall(-8,-6.2,-.8,-6,0);wall(.8,-6.2,8,-6,0);wall(-8,-6.2,8,-6,1,M.glass);
block(5.5,2.95,7.5,3.1,0);block(5.5,-3.1,7.5,-2.95,1);
for(let i=0;i<16;i++)box(1.9,.2,.375,6.5,(i+1)*H/16-.1,-3+(i+.5)*.375,M.wood,true);
door(0,-6.1,0,true,'pintu utama');
wall(-2.1,-6,-2,-1,1,M.glass);wall(-2.1,.6,-2,6,1,M.glass);door(-2.05,-.2,1,false,'pintu Owner');
desk(-3,-3.5,0);desk(-5,.5,0);desk(-2,.5,0);desk(3,.5,0);desk(-5,1,1);for(const x of[-5,-2,3])desk(x,3.5,0);
const doc=box(.3,.03,.4,-4.4,H+.85,1.1,M.paper);
things.push({type:'doc',x:-4.4,z:1.1,f:1},{type:'pc',x:-5,z:1.4,f:1});
