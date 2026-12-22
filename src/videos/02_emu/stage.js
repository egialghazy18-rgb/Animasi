import {SH,shotOf} from './shots';
import {lerp,clamp,mouthAt} from './lib';
export const TOTAL=Math.ceil(69.72*30);
const WHO={boss:'capt',sol1:'sold1',sol2:'sold2',farm1:'rancher',farm2:'man',farm3:'woman',gov:'magee'};
const ACT={idle:'idle',gun:'point',point:'point',binoc:'think',fork:'present',present:'present',face:'think',cross:'cross',salute:'think',cheer:'cheer',up:'cheer',shrug:'shrug',hips:'proud',wave:'wave'};
const EXP={n:'neutral',happy:'happy',angry:'angry',shock:'shock',sad:'sad',conf:'worried',smug:'smug',proud:'proud',tired:'tired'};
const last=(l,u,d)=>{if(l)for(const x of l)if(u>=x[0])d=x[1];return d};
export function truckAt(sh,u,dur){const k=sh.truck;if(!k)return null;const m=k.m||[0,dur],p=clamp((u-m[0])/(m[1]-m[0]),0,1),x=lerp(k.p[0],k.q[0],p),r=k.rough||0;
 return {x,z:k.p[1],y:Math.abs(Math.sin(u*13))*0.13*r+Math.sin(u*31)*0.035*r,tilt:Math.sin(u*11.3)*0.05*r,dist:x-k.p[0],moving:u>m[0]&&u<m[1],back:k.back}}
export function stage(f){const t=f/30,{sh,u,dur}=shotOf(t),T=truckAt(sh,u,dur);
 const people=(sh.cast||[]).map((e,i)=>{const q=e.q||e.p,m=e.m||[0,dur],pr=e.q?clamp((u-m[0])/(m[1]-m[0]),0,1):0;
  let x=lerp(e.p[0],q[0],pr),z=lerp(e.p[1],q[1],pr),y=0;if(e.on&&T){x=T.x+e.on[0];y=T.y+e.on[1];z=T.z+e.on[2]}
  const pose=last(e.poses,u,e.pose||'idle'),item=last(e.items,u,e.item),moving=!!e.q&&u>m[0]&&u<m[1],f0=e.f??1;
  const side=moving||pose==='gun'||pose==='point';
  return {who:WHO[e.c],p:[x,y,z],act:moving?'walk':ACT[pose]||'idle',expr:EXP[last(e.exs,u,e.ex)||'n'],lf:Math.floor(u*30),view:side?'side':'front',dir:f0,
   turn:side?undefined:0.45*f0,look:side?undefined:0.6*f0,pointUp:false,talk:e.talk?mouthAt(t)>0.15:false,sweat:!!e.sweat,item:item||undefined,
   fire:e.fire!==undefined&&u>=e.fire&&((u*14+i*0.3)%1)<0.5,seed:i*3+1}});
 return {people,carts:[],extra:[],cars:[],meters:[],things:{},clock:12,nStoryCars:0}}
