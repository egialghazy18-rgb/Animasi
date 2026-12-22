import React, {useMemo, useLayoutEffect, useRef} from 'react';
import * as THREE from 'three';
import {buildWorld} from './world';
import {shotOf} from './shots';
import {truckAt} from './stage';
import {lerp, clamp, ease, rnd, drawEmu, DUR, W, H, vignette, tx, INK} from './lib';

export const AUDIO = {voice: 'voice.mp3', bed: null};

export const camOf = (t) => {
  const {sh, u, dur} = shotOf(t), a = sh.cam[0], b = sh.cam[1] || a, k = ease(u / dur) * 0.7 + clamp(u / dur, 0, 1) * 0.3, v = a.map((x, i) => lerp(x, b[i], k));
  const T = truckAt(sh, u, dur); if (sh.follow && T) { v[0] += T.x; v[3] += T.x; }
  let amp = sh.shake || 0; if (sh.kick && u >= sh.kick[0]) amp += sh.kick[1] * Math.exp(-(u - sh.kick[0]) * 7);
  const sx = amp * (Math.sin(t * 61) + 0.6 * Math.sin(t * 97 + 1)), sy = amp * (Math.sin(t * 53 + 2) + 0.6 * Math.sin(t * 83));
  const z = sh.truck ? 0.9 : sh.set === 'office' ? 0.88 : 0.85; v[0] = v[3] + (v[0] - v[3]) * z; v[1] = v[4] + (v[1] - v[4]) * z; v[2] = v[5] + (v[2] - v[5]) * z; v[4] -= sh.set === 'office' ? 0.15 : 0.2; v[1] -= 0.15;
  const p = new THREE.Vector3(v[0] + sx, v[1] + sy, v[2]), l = new THREE.Vector3(v[3] + sx * 1.4, v[4] + sy * 1.4, v[5]);
  return {p, l, fov: v[6], roll: 0, yaw: 0, pitch: 0, blur: 0, focus: p.distanceTo(l), cInf: 4, anchor: l.clone()};
};

const emuMats = () => [...[0, 1, 2, 3, 4, 5, 6, 7].map((r) => ['run', r / 8]), ['smug', 0], ['stand', 0], ['alert', 0], ['eat', 0], ['eat', 0.25], ['eat', 0.75]].map(([s, ph]) => {
  const c = document.createElement('canvas'); c.width = c.height = 768; drawEmu(c, s, ph);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return new THREE.MeshBasicMaterial({map: t, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide});
});

export const useSetData = () => useMemo(() => {
  const w = buildWorld();
  const quad = new THREE.PlaneGeometry(2, 2); quad.translate(0, 1, 0);
  const mats = emuMats();
  const emus = Array.from({length: 44}, () => { const m = new THREE.Mesh(quad, mats[0]); m.castShadow = true; m.visible = false; w.root.add(m); return m; });
  const dc = document.createElement('canvas'); dc.width = dc.height = 128; const g = dc.getContext('2d'), gr = g.createRadialGradient(64, 64, 6, 64, 64, 62);
  gr.addColorStop(0, 'rgba(236,196,140,0.9)'); gr.addColorStop(1, 'rgba(220,170,115,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const dt = new THREE.CanvasTexture(dc); dt.colorSpace = THREE.SRGBColorSpace;
  const puffs = Array.from({length: 140}, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: dt, transparent: true, depthWrite: false})); s.visible = false; w.root.add(s); return s; });
  return {...w, mats, emus, puffs, dummy: new THREE.Object3D()};
}, []);

function update(d, t, cam) {
  const {sh, u, dur} = shotOf(t), D = d.dyn;
  for (const s in d.sets) d.sets[s].visible = s === sh.set;
  D.dome.material.map = sh.tod === 'sunset' ? D.skySun : D.skyDay; D.dome.position.set(cam.x, 0, cam.z); D.dome.visible = sh.set === 'farm';
  D.sunDisc.visible = sh.tod === 'sunset';
  let np = 0; const puff = (x, y, z, s, o) => { if (np >= d.puffs.length || o <= 0.02) return; const p = d.puffs[np++]; p.visible = true; p.position.set(x, y, z); p.scale.set(s, s, 1); p.material.opacity = o; };
  const T = truckAt(sh, u, dur); D.truck.visible = !!T;
  if (T) { D.truck.position.set(T.x, 0, T.z); D.truck.scale.x = T.back ? -1 : 1; D.truckBody.position.y = T.y; D.truckBody.rotation.z = T.tilt; D.wheels.forEach((w) => { w.rotation.z = -Math.abs(T.dist) / 0.46; });
    if (T.moving) for (let i = 0; i < 10; i++) { const a = (u * 2 + i * 0.1) % 1, dr = T.back ? -1 : 1; puff(T.x - dr * (1.8 + a * 3.2), 0.25 + a * 0.9, T.z + (rnd(i) - 0.5) * 1.8, 0.6 + a * 1.9, (1 - a) * 0.7); } }
  D.range.visible = sh.range !== undefined; if (sh.range !== undefined) D.range.position.x = sh.range;
  D.crates.visible = false; D.mill.rotation.z = t * 1.3; D.clouds.position.x = ((t * 0.35) % 20) - 10;
  if (sh.set === 'farm') { const o = d.dummy;
    D.wheat.forEach((w, i) => { const s = Math.sin(t * 2.3 + w[0] * 0.45 + w[1] * 0.3 + w[3] * 0.3) * 0.16;
      o.position.set(w[0] - Math.sin(s) * w[2] * 0.5, w[2] * 0.5, w[1]); o.rotation.set(0, 0, s); o.scale.set(1, w[2], 1); o.updateMatrix(); D.stem.setMatrixAt(i, o.matrix);
      o.position.set(w[0] - Math.sin(s) * w[2], w[2] + 0.05, w[1]); o.scale.set(0.05, 0.14, 0.05); o.updateMatrix(); D.head.setMatrixAt(i, o.matrix); });
    D.stem.instanceMatrix.needsUpdate = true; D.head.instanceMatrix.needsUpdate = true; }
  const list = sh.emus || [];
  d.emus.forEach((m, i) => { const e = list[i]; if (!e) { m.visible = false; return; }
    const q = e.q || e.p, mv = e.m || [0, dur], s = e.s || 1, f = e.f || 1, pr = e.q ? clamp((u - mv[0]) / (mv[1] - mv[0]), 0, 1) : 0, x = lerp(e.p[0], q[0], pr), z = lerp(e.p[1], q[1], pr);
    const moving = e.q && u > mv[0] && u < mv[1]; let st = e.state; if (e.q) { if (moving) st = e.moveState || 'run'; else if (u >= mv[1]) st = e.after || st; }
    let k, y = 0; if (st === 'run') { const ph = (moving ? pr * Math.hypot(q[0] - e.p[0], q[1] - e.p[1]) / 2.1 : u * 1.9) + i * 0.137; k = Math.floor((ph - Math.floor(ph)) * 8); y = Math.abs(Math.sin(ph * 6.2832)) * 0.07; }
    else k = st === 'smug' ? 8 : st === 'stand' ? 9 : st === 'alert' ? 10 : 11 + [0, 1, 0, 2][Math.floor((u * 5 + i * 1.7) % 4)];
    if (e.hop) y += Math.abs(Math.sin(u * 5 + i)) * 0.12;
    m.visible = true; m.material = d.mats[k]; m.position.set(x, y, z); m.rotation.y = Math.atan2(cam.x - x, cam.z - z); m.scale.set(f * s * 0.85, s * 0.85, 1);
    if (moving) for (let j = 0; j < 2; j++) { const a = (u * 2.6 + j * 0.5 + i * 0.37) % 1; puff(x - f * (0.45 + a * 1.3) * s, 0.15 + a * 0.45, z - 0.05, 0.3 + a * 0.9, (1 - a) * 0.6); } });
  for (let i = np; i < d.puffs.length; i++) d.puffs[i].visible = false;
}
export const SetBefore = ({d, f, cam}) => { update(d, f / 30, cam); return <primitive object={d.root} />; };
export const SetAfter = () => null;

/** 2D cards, stamps, marks: drawn on a canvas above the 3D picture */
export const Overlay = ({rt, width, height}) => {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const g = ref.current.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, width, height); g.scale(width / W, height / H);
    const {sh, u, dur} = shotOf(rt);
    const C = camOf(rt), cm = new THREE.PerspectiveCamera(C.fov, W / H, 0.1, 400); cm.position.copy(C.p); cm.lookAt(C.l); cm.updateMatrixWorld();
    (sh.cast || []).forEach((e, i) => { if (!e.mark) return; const v = new THREE.Vector3(e.p[0], 1.8, e.p[1]).project(cm); tx(g, e.mark, (v.x + 1) / 2 * W, (1 - v.y) / 2 * H - 40 - Math.abs(Math.sin(rt * 7 + i)) * 16, 110, '#ffd84a', INK, 18); });
    if (sh.fx) sh.fx(g, u, rt, dur);
  });
  return <canvas ref={ref} width={width} height={height} style={{position: 'absolute', inset: 0}} />;
};
