export const STEP=1/120, GRAVITY=18, RADIUS=.32
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export function moveActor(a,dx,dz,obstacles,dt){
  const overlaps=(x,z,b)=>Math.abs(x-b.x)<b.w/2+RADIUS&&Math.abs(z-b.z)<b.d/2+RADIUS
  const blocked=(x,z)=>obstacles.some(b=>a.y<b.h-.025&&a.y+a.height>0&&overlaps(x,z,b))
  const nx=clamp(a.x+dx,-15.5,15.5),nz=clamp(a.z+dz,-15.5,15.5)
  if(!blocked(nx,a.z))a.x=nx
  if(!blocked(a.x,nz))a.z=nz
  const old=a.y;a.vy-=GRAVITY*dt;a.y+=a.vy*dt
  let floor=0
  for(const b of obstacles)if(overlaps(a.x,a.z,b)&&old>=b.h-.025&&a.y<=b.h&&a.vy<=0)floor=Math.max(floor,b.h)
  a.grounded=a.y<=floor&&a.vy<=0
  if(a.grounded){a.y=floor;a.vy=0;a.jumps=0}
}
export function jump(a){if(a.dodge>0||a.crouch||a.stun>0||a.hp<=0)return false;if(a.grounded||a.jumps<2){a.jumps=a.grounded?1:2;a.grounded=false;a.vy=a.jumps===1?6.6:5.5;return true}return false}
export function actor(x=0,z=0){return {x,z,y:0,vy:0,height:2,grounded:true,jumps:0,crouch:false,dodge:0,hp:100,attack:0,cooldown:0,angle:0,hit:false,stun:0,combo:0}}
