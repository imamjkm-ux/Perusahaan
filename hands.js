const Hands={reach:0,held:false,init(cam){this.arms=[-1,1].map(s=>{const a=new B.TransformNode('arm',scene);a.parent=cam;a.position.set(s*.28,-.32,.45);
 const sleeve=box(.09,.09,.3,0,0,0,M.cloth),palm=box(.08,.045,.12,0,0,.2,M.skin),thumb=box(.03,.03,.07,-s*.05,0,.19,M.skin);for(const m of[sleeve,palm,thumb]){m.parent=a;m.receiveShadows=false}a.rotation.x=-.25;return a})},
 update(t,dt,moving){this.reach=Math.max(0,this.reach-dt*2);const r=Math.sin(this.reach*Math.PI),bob=Math.sin(t*(moving?9:2))*(moving?.02:.005);
  this.arms.forEach((a,i)=>{a.position.y=-.32+bob+(this.held?.07:0);a.position.z=.45+(i?r*.25:0);a.position.x=(i?1:-1)*(this.held?.18:.28)});
  if(this.held){doc.parent=this.arms[0].parent;doc.position.set(0,-.2,.65);doc.rotation.x=-1}}};
