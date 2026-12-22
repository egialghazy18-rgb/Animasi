import * as THREE from 'three';
import {rnd} from './lib';
var sets={},dyn={},scene=null;
function mat(c){return new THREE.MeshStandardMaterial({color:c,roughness:0.95,metalness:0})}
function ctex(w,h,fn){var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');fn(g,w,h);var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.userData={c:c,g:g};return t}
function box(g,w,h,d,c,x,y,z,o){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;if(o&&o.edge)m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),new THREE.LineBasicMaterial({color:0x2a1a14})));g.add(m);return m}
function sph(g,r,c,x,y,z,sx,sy,sz){var m=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),mat(c));m.position.set(x,y,z);m.scale.set(sx||1,sy||1,sz||1);m.castShadow=true;m.receiveShadow=true;g.add(m);return m}
function cyl(g,rt,rb,h,c,x,y,z,seg){var m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||16),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m}
function pln(g,w,h,map,x,y,z,ry,rx){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:map,transparent:true}));m.position.set(x,y,z);m.rotation.y=ry||0;m.rotation.x=rx||0;g.add(m);return m}
function mk(n){var g=new THREE.Group();g.visible=false;scene.add(g);sets[n]=g;return g}
function floorTex(a,b,rx,ry){var t=ctex(256,256,function(c){for(var i=0;i<8;i++)for(var j=0;j<8;j++){c.fillStyle=(i+j)%2?a:b;c.fillRect(i*32,j*32,32,32)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return t}
function floorMesh(g,w,d,tex){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({map:tex,roughness:1}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;g.add(m);return m}
function signTex(txt,fg,bg,w,h){return ctex(w||512,h||128,function(c,W2,H2){c.fillStyle=bg;c.fillRect(0,0,W2,H2);c.strokeStyle=fg;c.lineWidth=6;c.strokeRect(8,8,W2-16,H2-16);c.fillStyle=fg;c.font='900 '+Math.round(H2*0.58)+'px system-ui,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W2/2,H2/2+4,W2-36)})}

function inst(g,geo,n,col){var m=new THREE.InstancedMesh(geo,mat(col),n);m.castShadow=false;m.receiveShadow=true;g.add(m);return m}
function skyTex(stops){var t=ctex(8,512,function(c){var gr=c.createLinearGradient(0,0,0,512);stops.forEach(function(s){gr.addColorStop(s[0],s[1])});c.fillStyle=gr;c.fillRect(0,0,8,512)});return t}
function gumTree(g,x,z,s,k){cyl(g,0.14*s,0.24*s,3.2*s,'#ded3bd',x,1.6*s,z,8);var cols=['#7d9a55','#6c8a4a','#90a862'];for(var i=0;i<5;i++)sph(g,(0.9+rnd(k+i)*0.6)*s,cols[(k+i)%3],x+(rnd(k*3+i)-0.5)*2.4*s,(3.2+rnd(k*5+i)*1.3)*s,z+(rnd(k*7+i)-0.5)*1.4*s,1,0.7,1)}
function buildFarm(){var g=mk('farm');
 var soil=ctex(512,512,function(c){c.fillStyle='#b9906a';c.fillRect(0,0,512,512);for(var i=0;i<2600;i++){c.fillStyle=rnd(i)>0.5?'rgba(120,60,30,0.25)':'rgba(255,220,160,0.22)';c.fillRect(rnd(i+1)*512,rnd(i+2)*512,3+rnd(i+3)*5,2+rnd(i+4)*3)}});soil.wrapS=soil.wrapT=THREE.RepeatWrapping;soil.repeat.set(20,20);
 floorMesh(g,260,260,soil).position.y=-0.02;
 var wt=ctex(256,256,function(c){c.fillStyle='#cda858';c.fillRect(0,0,256,256);for(var i=0;i<8;i++){c.fillStyle='#c4922f';c.fillRect(0,i*32,256,9);c.fillStyle='#ecc766';c.fillRect(0,i*32+14,256,5)}for(var k=0;k<700;k++){c.fillStyle='rgba(255,236,160,0.5)';c.fillRect(rnd(k)*256,rnd(k+9)*256,2,6)}});wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(8,4);
 floorMesh(g,64,26,wt).position.set(0,0.0,-13.5);
 // wheat stalks + heads (instanced, swaying)
 var N=5200;dyn.stem=inst(g,new THREE.BoxGeometry(0.022,1,0.022),N,'#c9a043');dyn.head=inst(g,new THREE.SphereGeometry(1,6,5),N,'#f0c552');dyn.wheat=[];
 var col=new THREE.Color();for(var i=0;i<N;i++){var x=-28+rnd(i*1.3)*56,z=-24+rnd(i*2.7+5)*20.5;if(z>-9&&rnd(i+77)<0.6)z-=6;var h=0.45+rnd(i+3)*0.3;dyn.wheat.push([x,z,h,rnd(i+8)*6.28]);col.setHSL(0.11+rnd(i)*0.02,0.65,0.5+rnd(i+1)*0.14);dyn.head.setColorAt(i,col)}
 // dirt road
 var rd=ctex(256,128,function(c){c.fillStyle='#96664a';c.fillRect(0,0,256,128);c.fillStyle='#7e523a';c.fillRect(0,28,256,16);c.fillRect(0,86,256,16);for(var i=0;i<260;i++){c.fillStyle=rnd(i)>0.5?'#c98a5a':'#70402a';c.fillRect(rnd(i+2)*256,rnd(i+3)*128,4,3)}});rd.wrapS=rd.wrapT=THREE.RepeatWrapping;rd.repeat.set(40,1);
 floorMesh(g,240,4.4,rd).position.set(0,0.012,3.4);
 for(var s=0;s<90;s++){var sx=-40+rnd(s+300)*80,sz=rnd(s+400)>0.5?0.4+rnd(s)*0.6:6+rnd(s+9)*8;sph(g,0.09+rnd(s+2)*0.2,s%3?'#8f8a3e':'#a9673c',sx,0.05,sz,1,0.55,1)}
 // fence
 for(var f=-18;f<=18;f++){box(g,0.12,0.85,0.12,'#8a5f3a',f*1.8,0.42,-3.6)}box(g,66,0.07,0.06,'#a47444',0,0.68,-3.6);box(g,66,0.07,0.06,'#a47444',0,0.4,-3.6);
 // farmhouse + barn
 box(g,6,3,4,'#f2e6c8',-13,1.5,-27,{edge:1});var rf=new THREE.Mesh(new THREE.ConeGeometry(4.8,2.2,4),mat('#b5472f'));rf.position.set(-13,4.1,-27);rf.rotation.y=Math.PI/4;rf.scale.set(1,1,0.75);rf.castShadow=true;g.add(rf);
 box(g,1.0,1.7,0.08,'#6a4528',-13,0.85,-24.96);box(g,1.0,0.9,0.08,'#7fb4d8',-15,1.7,-24.96,{edge:1});box(g,1.0,0.9,0.08,'#7fb4d8',-11,1.7,-24.96,{edge:1});
 box(g,5,3.4,4,'#a83a2c',14,1.7,-30,{edge:1});var rf2=new THREE.Mesh(new THREE.ConeGeometry(4,1.8,4),mat('#7a7f86'));rf2.position.set(14,4.3,-30);rf2.rotation.y=Math.PI/4;g.add(rf2);box(g,1.8,2.2,0.08,'#f2e6c8',14,1.1,-27.96,{edge:1});
 // windmill
 [[-0.8,0],[0.8,0],[0,-0.8]].forEach(function(o){var l=box(g,0.1,7,0.1,'#6d7278',6+o[0]*0.6,3.5,-28+o[1]*0.6);l.rotation.z=o[0]*0.09;l.rotation.x=-o[1]*0.09});
 dyn.mill=new THREE.Group();dyn.mill.position.set(6,7,-27.6);g.add(dyn.mill);for(var b=0;b<10;b++){var bl=box(dyn.mill,0.26,1.35,0.04,'#c9d0d6',0,0,0);bl.geometry.translate(0,0.95,0);bl.rotation.z=b/10*6.283}
 // trees, hills, clouds, dam
 [[-24,-20,1.3],[-20,-32,1.1],[-6,-36,1.4],[2,-40,1.0],[22,-22,1.2],[27,-34,1.5],[-32,-30,1.6],[20,-42,1.3],[-28,-6,1.0],[29,-8,1.1],[-40,10,1.4],[36,12,1.2],[10,-38,1.0],[-14,-42,1.2]].forEach(function(t,i){gumTree(g,t[0],t[1],t[2],i+2)});
 for(var h=0;h<11;h++)sph(g,14+rnd(h)*10,h%2?'#b99a62':'#a98a5c',-110+h*22,-3,-92-rnd(h+5)*14,1.5,0.45,0.6);
 var dm=new THREE.Mesh(new THREE.CircleGeometry(4,28),mat('#5aa6c8'));dm.rotation.x=-Math.PI/2;dm.position.set(19,0.03,-12);dm.scale.set(1.5,0.7,1);g.add(dm);
 dyn.clouds=new THREE.Group();g.add(dyn.clouds);var cm=new THREE.MeshBasicMaterial({color:0xfffaf0,fog:false});for(var c=0;c<8;c++){var cg=new THREE.Group();cg.position.set(-70+c*20+rnd(c)*8,17+rnd(c+4)*9,-85);dyn.clouds.add(cg);for(var k=0;k<5;k++){var sm=new THREE.Mesh(new THREE.SphereGeometry(1.5+rnd(c*9+k)*1.6,14,10),cm);sm.position.set((k-2)*2.1,rnd(k+c)*1.1,0);sm.scale.set(1,0.62,0.5);cg.add(sm)}}
 // evening sun
 dyn.sunDisc=new THREE.Group();dyn.sunDisc.position.set(-9,9,-88);g.add(dyn.sunDisc);[[4.6,1],[6.4,0.28],[9.5,0.13]].forEach(function(r,i){var d=new THREE.Mesh(new THREE.CircleGeometry(r[0],40),new THREE.MeshBasicMaterial({color:i?0xffb347:0xfff0b0,transparent:true,opacity:r[1],fog:false,depthWrite:false}));d.position.z=-i*0.1;dyn.sunDisc.add(d)});
 // firing range line
 dyn.range=new THREE.Group();g.add(dyn.range);for(var q=0;q<14;q++)box(dyn.range,0.2,0.04,0.55,q%2?'#ffffff':'#d8352a',0,0.05,-4+q*0.55);var rs=box(dyn.range,0.1,1.3,0.1,'#6a4528',0,0.65,-3.2);pln(dyn.range,1.7,0.48,signTex('BATAS TEMBAK','#fff','#d8352a',448,128),0,1.45,-3.15);
 // truck (faces +x)
 var T=new THREE.Group();dyn.truck=T;g.add(T);dyn.truckBody=new THREE.Group();T.add(dyn.truckBody);var tb=dyn.truckBody;
 box(tb,2.6,0.2,1.7,'#5d6b3e',-0.5,0.85,0,{edge:1});box(tb,2.6,0.36,0.1,'#6f7f49',-0.5,1.12,-0.82,{edge:1});box(tb,2.6,0.36,0.1,'#6f7f49',-0.5,1.12,0.82,{edge:1});box(tb,0.1,0.36,1.7,'#6f7f49',-1.76,1.12,0,{edge:1});
 box(tb,1.3,1.25,1.7,'#6f7f49',1.45,1.5,0,{edge:1});box(tb,0.9,0.5,1.72,'#cfe8f4',1.55,1.78,0);box(tb,0.8,0.65,1.5,'#5d6b3e',2.45,1.1,0,{edge:1});sph(tb,0.14,'#ffe9a0',2.86,1.15,0.55);
 dyn.wheels=[];[[-1.2,0.9],[2.0,0.9],[-1.2,-0.9],[2.0,-0.9]].forEach(function(w){var wg=new THREE.Group();wg.position.set(w[0],0.46,w[1]);T.add(wg);var t=cyl(wg,0.46,0.46,0.3,'#26221f',0,0,0,18);t.rotation.x=Math.PI/2;var hb=cyl(wg,0.17,0.17,0.34,'#c9a043',0,0,0,8);hb.rotation.x=Math.PI/2;box(wg,0.6,0.07,0.36,'#8a8580',0,0,0);dyn.wheels.push(wg)});
 // ammo crates near soldiers
 dyn.crates=new THREE.Group();g.add(dyn.crates);[[0,0.3,0],[0.75,0.3,0.1],[0.35,0.88,0]].forEach(function(c){box(dyn.crates,0.68,0.56,0.55,'#8a6a3a',c[0],c[1],c[2],{edge:1});pln(dyn.crates,0.5,0.18,signTex('PELURU','#2a1a14','#e8d29a',256,96),c[0],c[1],c[2]+0.29)})}
function ausFlag(){return ctex(512,256,function(c){c.fillStyle='#1d2f7a';c.fillRect(0,0,512,256);function ln(a,b,d,e,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()}c.save();c.beginPath();c.rect(0,0,256,128);c.clip();ln(0,0,256,128,28,'#fff');ln(256,0,0,128,28,'#fff');ln(0,0,256,128,11,'#d0232f');ln(256,0,0,128,11,'#d0232f');ln(128,0,128,128,44,'#fff');ln(0,64,256,64,44,'#fff');ln(128,0,128,128,24,'#d0232f');ln(0,64,256,64,24,'#d0232f');c.restore();function star(x,y,r){c.fillStyle='#fff';c.beginPath();for(var i=0;i<14;i++){var a=i/14*6.2832-1.57,q=i%2?r*0.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()}star(128,192,32);star(384,214,17);star(330,128,17);star(384,48,17);star(440,110,17);star(408,150,9)})}
function gun3D(g,x,y,z,ry){var G=new THREE.Group();G.position.set(x,y,z);G.rotation.y=ry||0;g.add(G);box(G,0.3,0.14,0.1,'#6b3f22',-0.4,0.14,0);box(G,0.42,0.14,0.12,'#3d424a',-0.05,0.16,0,{edge:1});var b=cyl(G,0.055,0.055,0.55,'#565d67',0.42,0.17,0,10);b.rotation.z=Math.PI/2;cyl(G,0.17,0.17,0.07,'#70767f',0,0.28,0,16);[-1,1].forEach(function(s){var l=box(G,0.03,0.26,0.03,'#2a2a2a',0.58,0.08,s*0.09);l.rotation.x=-s*0.45});return G}
function buildOffice(){var g=mk('office');
 floorMesh(g,14,12,floorTex('#b08a5a','#a47b4f',7,6));
 box(g,14,5.4,0.2,'#4f7d78',0,2.7,-6.1);box(g,14,1.3,0.12,'#7a4c2a',0,0.65,-5.98);box(g,0.2,5.4,12,'#48736f',-7.1,2.7,-1);box(g,0.2,5.4,12,'#48736f',7.1,2.7,-1);box(g,14.4,0.2,12.4,'#e8eee6',0,5.5,-1);
 pln(g,2.9,1.45,ausFlag(),-2.0,3.55,-5.95);
 var mp=ctex(256,200,function(c){c.fillStyle='#f1e3bb';c.fillRect(0,0,256,200);c.fillStyle='#c98a4a';c.beginPath();[[38,88],[70,52],[104,48],[122,30],[140,54],[152,56],[168,24],[186,58],[222,100],[206,148],[170,168],[146,142],[120,128],[62,146],[40,128]].forEach(function(p){c.lineTo(p[0],p[1])});c.fill();c.fillStyle='#d8352a';c.beginPath();c.arc(62,122,9,0,6.3);c.fill();c.strokeStyle='#6b4a2a';c.lineWidth=10;c.strokeRect(0,0,256,200)});
 pln(g,2.3,1.8,mp,1.9,3.3,-5.95);
 box(g,2.6,0.9,1.0,'#6b4423',-2.2,0.45,-3.6,{edge:1});box(g,2.8,0.08,1.2,'#8a5a33',-2.2,0.94,-3.6);box(g,0.5,0.03,0.35,'#fff8e8',-2.6,1.0,-3.4);box(g,0.4,0.12,0.3,'#d8d0b8',-1.3,1.04,-3.7);
 box(g,2.4,0.7,0.9,'#7a5530',1.9,0.35,-3.2,{edge:1});gun3D(g,1.3,0.72,-3.1,0.25);gun3D(g,2.5,0.72,-3.25,-0.2);
 var sg=signTex('PELURU','#2a1a14','#e8d29a',448,128);[[0,0],[1,0],[2,0],[0.5,1],[1.5,1],[1,2]].forEach(function(c){box(g,0.85,0.55,0.65,'#8a6a3a',4.0+c[0]*0.9,0.28+c[1]*0.56,-4.0,{edge:1});pln(g,0.75,0.2,sg,4.0+c[0]*0.9,0.28+c[1]*0.56,-3.66)})}


export function buildWorld(){scene=new THREE.Group();sets={};dyn={};
 const sky=(stops)=>{const t=ctex(8,512,(c)=>{const g=c.createLinearGradient(0,0,0,512);stops.forEach((s)=>g.addColorStop(s[0],s[1]));c.fillStyle=g;c.fillRect(0,0,8,512)});return t};
 dyn.skyDay=sky([[0,'#5b93c8'],[0.4,'#a5cbe4'],[0.62,'#f6e7c4'],[1,'#f6e7c4']]);dyn.skySun=sky([[0,'#3b2f66'],[0.25,'#8a4a7a'],[0.4,'#e2685a'],[0.5,'#ff9f48'],[0.58,'#ffd36a'],[1,'#ffd36a']]);
 buildFarm();buildOffice();
 const dome=new THREE.Mesh(new THREE.SphereGeometry(200,24,32),new THREE.MeshBasicMaterial({map:dyn.skyDay,side:THREE.BackSide,fog:false,toneMapped:false}));scene.add(dome);dyn.dome=dome;
 return {root:scene,sets,dyn}}
