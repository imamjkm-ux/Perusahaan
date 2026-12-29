const P={x:0,y:0,z:-9,yaw:0,pitch:0,jx:0,jz:0,keys:{}};
const level=y=>y>H/2?1:0;
const onStair=(x,z)=>x>5.5&&x<7.5&&z>=-3&&z<=3;
function hit(x,z,f){return walls.some(w=>(w.f===null||w.f===f)&&x>w.x1-.25&&x<w.x2+.25&&z>w.z1-.25&&z<w.z2+.25)}
function move(dx,dz){const f=level(P.y);if(!hit(P.x+dx,P.z,f))P.x+=dx;if(!hit(P.x,P.z+dz,f))P.z+=dz;
 P.y=onStair(P.x,P.z)?(P.z+3)/6*H:level(P.y)*H}
