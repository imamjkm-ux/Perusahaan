// lift 2 lantai: x 3.9..5.3, z -6..-4.6
const lift={x:4.6,z:-4.6,open:false,time:0,from:0,cols:[],leaves:[]};
for(const f of[0,1]){for(const x of[3.9,5.3]){box(.1,H-.15,1.4,x,f*H+H/2,-5.3,M.metal);block(x-.05,-6,x+.05,-4.6,f)}
 const c={x1:3.9,x2:5.3,z1:-4.65,z2:-4.55,f};lift.cols.push(c);walls.push(c);
 for(const s of[-1,1])lift.leaves.push({s,m:box(.7,2.4,.06,4.6+s*.35,f*H+1.2,-4.6,M.metal)})}
function liftDoor(open){lift.open=open;for(const c of lift.cols){const i=walls.indexOf(c);if(open&&i>=0)walls.splice(i,1);if(!open&&i<0)walls.push(c)}}
const inLift=()=>P.x>3.9&&P.x<5.3&&P.z<-4.6;
function useLift(){if(lift.time>0)return;if(!inLift())return liftDoor(!lift.open);liftDoor(false);lift.from=level(P.y);lift.time=2.5;say(lift.from?'Lift turun ke lantai 1.':'Lift naik ke lantai 2.')}
function updateLift(dt){if(lift.time>0){lift.time=Math.max(0,lift.time-dt);const k=Math.min(1,(2.5-lift.time)/2);P.y=(lift.from?1-k:k)*H;if(!lift.time){P.y=(1-lift.from)*H;liftDoor(true)}}
 for(const l of lift.leaves){const t=4.6+l.s*(lift.open?.95:.35);l.m.position.x+=(t-l.m.position.x)*Math.min(1,dt*6)}}
