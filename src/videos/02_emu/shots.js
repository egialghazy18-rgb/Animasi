import {W,H,DUR,INK,clamp,lerp,ease,rnd,sT0,wT,tx,stamp,burst,commentCard,pill,card,num,bigCount,tenOne,paperEmu,daysFX,casings,score} from './lib';

/* ---------- shots ---------- */
function C(c,x,z,o){var e={c:c,p:[x,z]};for(var k in o)e[k]=o[k];return e}
function E(x,z,o){var e={p:[x,z]};for(var k in o)e[k]=o[k];return e}
function herd(n,seed,fn){var a=[];for(var i=0;i<n;i++)a.push(fn(i,rnd(seed+i),rnd(seed+i+50)));return a}
var SH=[];function add(id,t0,o){o.id=id;o.t0=t0;o.tod=o.tod||'day';o.set=o.set||'farm';SH.push(o)}

add('hook',0,{cam:[[0.1,2.6,14,-0.1,1.7,0,46],[-0.1,1.7,11,-0.1,1.45,0,46]],
 cast:[C('boss',-1.6,-0.4,{f:1,pose:'binoc',item:'binoc',ex:'n',exs:[[3.4,'shock']]}),C('sol1',-0.7,0.5,{f:1,pose:'gun',item:'gun',ex:'angry',exs:[[3.6,'conf']]})],
 emus:[E(1.35,0.4,{f:-1,state:'smug',s:1.1})].concat(herd(5,3,function(i,a,b){return E(9+i*1.8,-2-a*1.2,{q:[-9+i*1.8,-2-a*1.2],state:'run',f:-1,s:0.85})})),
 fx:function(g,u){pill(g,u,'AUSTRALIA · 1932')}});
add('lose',sT0(2),{cam:[[0.8,0.9,9,0.2,1.4,0,46],[0.6,1.0,8,0.2,1.45,0,46]],
 cast:[C('boss',-1.0,-0.5,{f:1,ex:'sad',sweat:1,anim:'sway',mark:'...'}),C('sol1',-0.2,0.2,{f:1,ex:'tired',sweat:1,item:'gun',pose:'idle'})],
 emus:[E(1.25,0.8,{f:-1,state:'smug',s:1.15,hop:1})].concat(herd(7,8,function(i,a,b){return E(8+i*1.3,-1.4-a*2,{q:[-7+i*1.3,-1.4-a*2],state:'run',f:-1,s:0.9})}))});
add('telak',sT0(3),{cam:[[0.6,1.0,8,0.2,1.45,0,46],[0.5,1.1,7.5,0.2,1.5,0,46]],kick:[0.1,0.06],
 cast:[C('boss',-1.0,-0.5,{f:1,ex:'shock',pose:'up'}),C('sol1',-0.2,0.2,{f:1,ex:'shock',item:'gun'})],emus:[E(1.25,0.8,{f:-1,state:'smug',s:1.15,hop:1})],
 fx:function(g,u){score(g,u)}});
add('farmers',sT0(4),{tod:'warm',cam:[[-0.8,2.1,9.2,-0.1,1.6,0,46],[0.3,1.6,7.0,0.1,1.45,0,46]],
 cast:[C('farm1',-1.1,0,{f:1,pose:'salute',poses:[[1.7,'present']],items:[[1.7,'wheat']],ex:'proud',anim:'sway',talk:0}),C('farm2',0.25,-0.4,{f:1,pose:'fork',item:'fork',ex:'happy',anim:'sway'}),C('farm3',1.35,0.3,{f:-1,pose:'present',item:'wheat',ex:'happy',anim:'bounce'})],
 fx:function(g,u){pill(g,u,'AUSTRALIA BARAT')}});
add('invade',sT0(5),{cam:[[-2.4,3.4,11.5,0.2,1.2,-2,50],[1.2,2.2,9.0,0,1.2,-2,50]],shake:0.008,
 cast:[C('farm1',-0.9,0.2,{f:1,ex:'happy',exs:[[0.9,'shock'],[2.2,'angry']],poses:[[0.9,'up'],[2.2,'cheer']],anim:'pump',mark:'!'}),C('farm2',0.1,0.9,{f:1,pose:'fork',item:'fork',ex:'n',exs:[[0.9,'angry']],anim:'pump',mark:'!'}),C('farm3',-1.1,1.6,{f:1,ex:'shock',pose:'up',anim:'shake'})],
 emus:herd(22,21,function(i,a,b){var tx0=-1+a*5.5,tz=-1.5-b*8;if(i<4){tx0=0.8+i*0.55;tz=(i%2)*0.9}return E(9+a*5+i*0.15,tz,{q:[tx0,tz],m:[i*0.07,1.7+b*1.2],state:'run',after:(i%3===0?'alert':'eat'),f:-1,s:0.8+b*0.3})})});
add('gov',sT0(6),{set:'office',tod:'off',cam:[[-1.4,2.0,3.4,-1.4,1.6,-4.4,48],[-1.4,1.9,2.4,-1.45,1.55,-4.4,46]],
 cast:[C('gov',-2.3,-4.6,{f:1,pose:'point',ex:'angry',talk:0,anim:'pump'}),C('boss',-0.6,-4.2,{f:-1,pose:'salute',ex:'proud'}),C('sol1',0.5,-4.8,{f:-1,pose:'salute',ex:'n'})]});
add('troops',wT(6,3),{set:'office',tod:'off',cam:[[1.65,2.0,3.2,1.65,1.35,-4,50],[1.65,1.9,2.4,1.65,1.3,-4,48]],
 cast:[C('boss',0.6,-4.4,{f:1,pose:'salute',ex:'proud'}),C('sol1',1.6,-4.5,{f:1,pose:'salute',poses:[[1.0,'gun']],items:[[1.0,'gun']],ex:'n',exs:[[1.0,'proud']]}),C('sol2',2.7,-4.4,{f:-1,pose:'salute',ex:'happy',anim:'bounce'})]});
add('ammo',wT(6,7),{set:'office',tod:'off',cam:[[4.6,2.0,1.2,4.7,1.15,-4,46],[4.7,1.8,0.0,4.8,1.15,-4,44]],
 cast:[C('sol2',4.0,-2.7,{f:1,pose:'cheer',ex:'happy',anim:'bounce'})],fx:function(g,u){card(g,W/2,400,720,270,'#fff3d0');tx(g,num(10000*ease(u/1.2)),W/2,370,150,'#b02a2a',null);tx(g,'PELURU',W/2,490,60,INK,null)}});
add('easy',sT0(7),{cam:[[0.7,1.4,7.4,0,1.5,0,46],[0.3,1.6,6.2,0,1.55,0,44]],
 cast:[C('boss',0,0.6,{f:1,pose:'hips',poses:[[1.5,'cheer']],ex:'smug',exs:[[1.5,'proud']],talk:1,anim:'sway'}),C('sol1',-1.15,-0.2,{f:1,pose:'gun',item:'gun',ex:'happy',anim:'bounce'}),C('sol2',1.15,-0.2,{f:-1,pose:'hips',ex:'happy',anim:'bounce'})],
 emus:[E(0.9,-2.2,{f:-1,state:'alert',s:1.1}),E(-1.5,-2.8,{f:1,state:'stand'})]});
add('wrong',sT0(8),{cam:[[0.75,1.55,4.6,0.45,1.55,0.5,44],[0.7,1.65,3.5,0.5,1.6,0.5,40]],kick:[0.05,0.08],
 emus:[E(0,0.6,{f:1,state:'alert',s:1.2}),E(-1.4,-1.5,{f:1,state:'smug'}),E(2.0,-1.8,{f:-1,state:'smug'})],fx:function(g,u){stamp(g,u,'SALAH!','#d62828',0.08,-7,1110,190)}});
add('scatter',sT0(9),{cam:[[-0.6,3.0,11.8,0.2,1.2,-0.5,52],[0.2,4.4,13.2,0.4,1.0,-1,54]],shake:0.006,
 cast:[C('sol1',-1.8,1.2,{f:1,pose:'gun',item:'gun',ex:'angry',fire:wT(9,3)-sT0(9)}),C('boss',-2.6,0.2,{f:1,pose:'point',ex:'angry',exs:[[wT(9,3)-sT0(9)+0.3,'shock']],talk:0}),C('sol2',-1.1,-0.3,{f:1,pose:'gun',item:'gun',ex:'angry',fire:wT(9,3)-sT0(9)+0.1})],
 emus:herd(26,44,function(i,a,b){var sx=0.6+a*1.8,sz=-1.5+b*2.2,an=(i/26)*6.283,go=wT(9,3)-sT0(9)-0.15+b*0.2,qx=sx+Math.cos(an)*9,qz=sz+Math.sin(an)*6-1;return E(sx,sz,{q:[qx,Math.min(qz,3.5)],m:[go,go+1.6+a],state:'alert',moveState:'run',after:'run',f:qx>=sx?1:-1,s:0.75+b*0.25})})});
add('jam',sT0(10),{cam:[[-0.5,1.5,5.2,-0.9,1.35,0,42],[-0.6,1.45,4.2,-1.0,1.35,0,40]],
 cast:[C('sol1',-1.45,0,{f:1,pose:'gun',item:'gun',ex:'angry',exs:[[0.25,'shock']],sweat:1,anim:'shake'})],emus:[E(1.5,-2.2,{f:-1,state:'smug',hop:1})],smoke:[-0.45,1.4,0.1],
 fx:function(g,u){if(u>0.15){var k=ease((u-0.15)/0.15);tx(g,'KLIK!',760,560,150,'#ffffff',INK,26,8,k)}if(u>0.6)tx(g,'KLIK!',330,400,100,'#ffd84a',INK,20,-10,ease((u-0.6)/0.15))}});
add('why',sT0(11),{cam:[[-0.1,1.5,5.6,-0.5,1.5,0,44],[-0.2,1.55,4.8,-0.5,1.55,0,42]],shake:0.016,
 cast:[C('boss',0.15,0,{f:-1,pose:'cheer',ex:'angry',talk:1,anim:'pump'}),C('sol1',-1.3,0,{f:1,pose:'shrug',ex:'shock',sweat:1,item:'gun'})],
 fx:function(g,u){burst(g,u,W/2,760,'rgba(255,235,140,0.8)',460,760)}});
add('newplan',sT0(12),{truck:{p:[-9,3.4],q:[1.5,3.4],m:[1.3,3.0],rough:0.15},follow:1,cam:[[0.4,3.2,21,0.4,1.9,3.4,44],[0.6,2.8,18.5,0.6,1.8,3.4,44]],
 cast:[C('sol1',0,0,{on:[-0.95,0.96,0],f:1,pose:'gun',item:'gun',ex:'angry'}),C('boss',0,0,{on:[0.15,0.96,-0.1],f:1,pose:'point',ex:'angry',talk:1,anim:'pump'})],
 emus:herd(6,61,function(i,a,b){var x=-4+i*0.9,z=1.4+(i%2)*4.2;return E(x,z,{q:[x+13,z],m:[1.6,3.0],state:'alert',moveState:'run',after:'run',f:1,s:0.9})})});
add('rough',sT0(13),{truck:{p:[-12,3.4],q:[4,3.4],rough:1},follow:1,shake:0.035,cam:[[0.0,2.2,12,-0.4,1.9,3.4,42],[-0.3,2.2,10.6,-0.5,1.95,3.4,40]],
 cast:[C('sol1',0,0,{on:[-0.95,0.96,0],f:1,pose:'gun',item:'gun',ex:'shock',anim:'flail',sweat:1,fire:0.5}),C('boss',0,0,{on:[0.15,0.96,-0.1],f:1,pose:'up',ex:'shock',anim:'flail'})],
 emus:herd(5,71,function(i,a,b){var x=-10+i*1.1,z=(i%2)?1.2:0.2;return E(x,z,{q:[x+17,z],state:'run',f:1,s:0.95})})});
add('faster',wT(13,9),{truck:{p:[-6,3.4],q:[1,3.4],rough:0.8},follow:1,shake:0.012,cam:[[1.0,3.6,21,1.0,1.5,3.4,48],[2.2,3.2,21,2.0,1.5,3.4,48]],
 cast:[C('sol1',0,0,{on:[-0.95,0.96,0],f:1,pose:'gun',item:'gun',ex:'sad',anim:'flail',sweat:1}),C('boss',0,0,{on:[0.15,0.96,-0.1],f:1,pose:'point',ex:'shock',anim:'flail',mark:'!?'})],
 emus:herd(14,81,function(i,a,b){var x=-12+a*6,z=[0.3,1.4,5.6,6.6][i%4];return E(x,z,{q:[x+17+b*3,z],state:'run',f:1,s:0.85+b*0.2})})});
var RC=[C('sol1',-2.2,0.4,{f:1,pose:'gun',item:'gun',ex:'angry',exs:[[2.9,'conf']]}),C('boss',-1.3,-0.4,{f:1,pose:'binoc',item:'binoc',ex:'n',exs:[[3.2,'shock']]})];
function lineEmus(){var go=wT(14,6)-sT0(14);return herd(6,91,function(i){var x=1.25+(i%3)*0.75+(i>2?0.35:0),z=(i>2?-1.6:0.3)+(i%3)*0.15;return E(x+5,z,{q:[x,z],m:[Math.max(0.1,go-1.6)+i*0.08,go+0.5+i*0.08],state:'run',after:'smug',f:-1,s:0.95})})}
add('range',sT0(14),{range:0.45,cam:[[-0.2,2.6,13,-0.1,1.3,0,48],[0.2,2.1,11.2,0.1,1.3,0,48]],cast:RC,emus:lineEmus()});
add('outside',wT(14,7),{range:0.45,cam:[[1.7,1.7,7.8,1.5,1.4,0,44],[2.0,1.6,6.6,1.8,1.45,0,42]],cast:RC,
 emus:herd(5,95,function(i){var x=1.3+(i%3)*0.8,z=(i>2?-1.6:0.3);return E(x,z,{state:'smug',f:-1,s:0.95,hop:i%2})}),fx:function(g,u){tx(g,'DI LUAR JANGKAUAN',W/2,420,78,'#ffd84a',INK,18,-3,ease(u/0.25))}});
add('days',sT0(15),{tod:'warm',cam:[[-0.4,1.7,8.5,-0.3,1.5,0,46],[-0.2,1.6,7.2,-0.2,1.5,0,46]],
 cast:[C('sol1',-1.3,0.3,{f:1,pose:'gun',item:'gun',ex:'tired',sweat:1,fire:0}),C('sol2',0.1,-0.3,{f:1,pose:'gun',item:'gun',ex:'tired',sweat:1,fire:0.1}),C('boss',1.4,0.2,{f:-1,pose:'face',ex:'tired',sweat:1})],
 fx:function(g,u,t,dur){daysFX(g,u,dur)}});
add('shame',sT0(16),{cam:[[0.2,1.5,6.2,0,1.5,0,44],[0,1.55,5.2,0,1.55,0,42]],
 cast:[C('boss',-0.4,0.4,{f:1,pose:'face',ex:'sad',red:1,sweat:1})],emus:[E(1.05,-0.2,{f:-1,state:'eat',s:1.0}),E(-1.5,-1.4,{f:1,state:'smug',hop:1})],
 fx:function(g,u){stamp(g,u,'MEMALUKAN','#d62828',wT(16,1)-sT0(16),-7,500,140)}});
add('news',sT0(17),{cam:[[0,2.0,10,0,1.4,0,48],[0,1.9,9,0,1.4,0,48]],
 cast:[C('farm1',-1.3,0.6,{f:1,pose:'present',item:'map',ex:'shock',anim:'bounce'}),C('farm3',1.3,0.6,{f:-1,pose:'present',item:'map',ex:'happy',anim:'bounce'})],fx:function(g,u){paperEmu(g,u,0.05)}});
add('home',wT(17,2),{tod:'warm',cam:[[0.3,1.9,10.5,0.2,1.3,1,46],[-0.6,1.7,9,-0.6,1.35,1,44]],
 cast:[C('boss',0.3,2,{q:[-1.7,2],f:-1,ex:'sad',red:1,sweat:1,mw:1}),C('sol1',1.3,2.3,{q:[-0.7,2.3],f:-1,ex:'sad',red:1,sweat:1,item:'gun'}),C('sol2',2.3,1.8,{q:[0.3,1.8],f:-1,ex:'tired',red:1,sweat:1})],
 emus:herd(5,101,function(i,a){return E(-2.4+i*1.3,-1.4-a,{f:(i%2?1:-1),state:'smug',s:0.95,hop:i%2})})});
add('again',sT0(18),{truck:{p:[-7,3.4],q:[1,3.4],rough:0.25},follow:1,cam:[[0.4,3.0,19,0.4,1.9,3.4,44],[0.4,2.7,17,0.4,1.9,3.4,44]],
 cast:[C('sol1',0,0,{on:[-0.95,0.96,0],f:1,pose:'gun',item:'gun',ex:'angry'}),C('boss',0,0,{on:[0.15,0.96,-0.1],f:1,pose:'cheer',ex:'proud',talk:1,anim:'pump'})]});
add('thousand',wT(18,4),{cam:[[0,1.8,8.4,0,2.15,0,46],[0,1.7,7.6,0,2.15,0,46]],
 cast:[C('sol1',-0.9,0.6,{f:1,pose:'cheer',ex:'happy',anim:'bounce'}),C('boss',0,0.8,{f:1,pose:'hips',ex:'proud',anim:'bounce'}),C('sol2',0.9,0.6,{f:-1,pose:'cheer',ex:'happy',anim:'bounce'})],
 fx:function(g,u){bigCount(g,u,986,'EMU (KLAIM RESMI)','#1f7a45',1)}});
add('shock',wT(18,10),{cam:[[0,1.8,7.2,0,2.25,0,46],[0,1.8,6.4,0,2.25,0,44]],kick:[1.1,0.06],
 cast:[C('boss',0,0.8,{f:1,pose:'up',ex:'shock',sweat:1,anim:'shake'}),C('sol2',1.3,0.0,{f:-1,pose:'face',ex:'shock',sweat:1})],
 fx:function(g,u){casings(g,u,30);bigCount(g,u,9860,'PELURU!','#b02a2a',0)}});
add('ten',sT0(19),{tod:'warm',cam:[[0,1.8,8,0,2.3,0,46],[0,1.8,7,0,2.3,0,44]],
 cast:[C('boss',-0.7,0.8,{f:1,pose:'idle',ex:'tired'}),C('sol1',0.8,0.8,{f:-1,pose:'face',ex:'tired',sweat:1})],fx:function(g,u){tenOne(g,u)}});
add('retreat',sT0(20),{tod:'sunset',truck:{p:[1.5,3.4],q:[-8,3.4],rough:0.25,back:1},cam:[[0,2.8,15,-1,1.8,0,48],[-1,2.6,15,-2,1.8,0,48]],
 cast:[C('sol1',0,0,{on:[0.95,0.96,0],f:-1,ex:'sad',item:'gun'}),C('boss',0,0,{on:[-0.15,0.96,-0.1],f:-1,ex:'tired',pose:'face'})],
 emus:herd(9,111,function(i,a,b){return E(-3+i*0.85,-0.8-b*3,{f:(i%2?1:-1),state:i%3?'smug':'stand',s:0.85+a*0.2,hop:i%3===0})})});
add('many',sT0(20)+(wT(20,4)-sT0(20)),{tod:'sunset',cam:[[0,1.6,9,0,1.5,-3,50],[0,6.0,15,0,0.8,-5,52]],
 emus:herd(40,121,function(i,a,b){return E(-7+(i%8)*2+a*1.2-0.6,1.0-Math.floor(i/8)*2.3-b,{f:(a>0.5?1:-1),state:['eat','smug','stand','eat'][i%4],s:0.85+b*0.25})})});
add('chill',wT(20,7),{tod:'sunset',cam:[[0.7,1.5,5.0,0.45,1.55,0,42],[0.6,1.6,4.2,0.45,1.6,0,40]],
 emus:[E(0,0.4,{f:1,state:'smug',s:1.2,hop:1}),E(-1.8,-1.6,{f:1,state:'eat'}),E(2.0,-2,{f:-1,state:'eat'}),E(1.0,-4,{f:-1,state:'stand'}),E(-1.0,-5,{f:1,state:'smug'})]});
add('ask',sT0(21),{tod:'sunset',cam:[[0,1.7,8,0,1.5,0,46],[0,1.6,6.4,0,1.55,0,44]],
 cast:[C('boss',-0.95,0.3,{f:1,pose:'binoc',item:'binoc',poses:[[1.2,'face']],items:[[1.2,'']],ex:'conf',mark:'?',talk:0,anim:'sway'})],emus:[E(0.95,0.3,{f:-1,state:'smug',s:1.1,hop:1})],
 fx:function(g,u){tx(g,'TAKTIK APA?',W/2,430,120,'#ffd84a',INK,24,-3,ease(u/0.3)*(1+0.03*Math.sin(u*9)))}});
add('comment',sT0(22),{tod:'sunset',cam:[[0,2.0,9.4,0,1.5,0,48],[0,2.2,10.2,0,1.5,0,48]],
 cast:[C('farm1',-1.7,0.6,{f:1,pose:'wave',ex:'happy',anim:'bounce'}),C('boss',-0.6,0.9,{f:1,pose:'wave',ex:'proud',anim:'bounce'}),C('sol1',0.5,0.9,{f:-1,pose:'cheer',ex:'happy',anim:'bounce'})],
 emus:[E(1.7,0.6,{f:-1,state:'smug',hop:1}),E(-1,-2,{f:1,state:'alert'}),E(1,-2,{f:-1,state:'alert'})],fx:function(g,u){commentCard(g,u)}});
for(var si=0;si<SH.length;si++){SH[si].t1=(si+1<SH.length)?SH[si+1].t0:DUR+1}


export {SH};
export const shotOf=function(t){var k=0;for(var i=0;i<SH.length;i++){if(t>=SH[i].t0-1e-6)k=i}var s=SH[k];return {sh:s,u:Math.max(0,t-s.t0),dur:(s.t1>DUR?DUR:s.t1)-s.t0}};
