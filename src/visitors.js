import * as THREE from 'three';
import { mulberry32 } from './environment.js';
import { LOCATIONS } from './data.js';
import { makeVisitor } from './models.js';

export function createVisitors(scene) {
  const rng = mulberry32(7731);
  const CX = LOCATIONS.visitorPlaza.x, CZ = LOCATIONS.visitorPlaza.z + 0.1;
  const list = [];
  for (let i = 0; i < 36; i++) {
    const g = makeVisitor(i * 3 + Math.floor(rng() * 5));
    scene.add(g);
    const a = rng() * Math.PI * 2;
    const rad = 3.1 + rng() * 2.9;
    const x = CX + Math.cos(a) * rad;
    const z = CZ + Math.sin(a) * rad * 0.88;
    g.position.set(x, 0.1, z);
    g.rotation.y = rng() * Math.PI * 2;
    list.push({
      group: g, x, z, tx: x, tz: z, timer: 1 + rng() * 5, speed: 0.9 + rng() * 0.5,
      phase: rng() * 6, heading: g.rotation.y, fleeing: false, seed: i, homeA: a, homeR: rad,
    });
  }
  const tmp = new THREE.Vector3();

  function update(dt, time, threats, focus) {
    let danger = null, dangerDist = 1e9;
    for (const t of threats || []) {
      const d = Math.hypot(t.x - CX, t.z - CZ);
      if (d < dangerDist) { dangerDist = d; danger = t; }
    }
    let panic =!!danger && dangerDist < 30;
    for (const v of list) {
      const g = v.group;
      let targetX = v.tx, targetZ = v.tz, speed = v.speed, isFlee = false;
      if (panic) {
        const dThreat = Math.hypot(v.x - danger.x, v.z - danger.z);
        if (dThreat < 24) {
          isFlee = true;
          const side = v.x >= CX ? 1 : -1;
          targetX = CX + side * (4.5 + (v.seed % 4) * 0.7);
          targetZ = CZ + 2.9 + (v.seed % 4) * 0.5;
          speed = 4.9;
        }
      }
      if (!isFlee) {
        if (isFlee !== v.fleeing) { v.timer = 0; }
        v.timer -= dt;
        if (v.timer <= 0) {
          const a = rng() * Math.PI * 2;
          const rad = 3.0 + rng() * 3.0;
          targetX = CX + Math.cos(a) * rad;
          targetZ = CZ + Math.sin(a) * rad * 0.9;
          v.timer = 2.2 + rng() * 5.2;
        }
        v.tx = targetX; v.tz = targetZ;
      } else {
        v.tx = targetX; v.tz = targetZ;
      }
      const dx = targetX - v.x, dz = targetZ - v.z;
      const dist = Math.hypot(dx, dz);
      let moving = 0;
      if (dist > 0.24) {
        const step = Math.min(dist, speed * dt * (isFlee ? 1.0 : 0.75));
        v.x += (dx / dist) * step;
        v.z += (dz / dist) * step;
        v.heading = Math.atan2(dx, dz);
        moving = Math.min(1, speed / 1.3);
      }
      v.fleeing = isFlee;
      v.phase += dt * (isFlee ? 12 : 5.5) * (moving > 0.05 ? 1 : 0.2);
      // keep outside fountain basin
      const fdx = v.x - CX, fdz = v.z - CZ;
      const fd = Math.hypot(fdx, fdz);
      if (fd < 2.45) { v.x = CX + (fdx / (fd || 1)) * 2.45; v.z = CZ + (fdz / (fd || 1)) * 2.45; }
      // stay on the plaza & path area
      const cdx = v.x - CX, cdz = v.z - CZ;
      const cd = Math.hypot(cdx / 7.2, cdz / 8.4);
      if (cd > 1 && !isFlee) { v.x = CX + cdx / cd; v.z = CZ + cdz / cd; }
      // facing smooth
      let dh = v.heading - g.rotation.y;
      while (dh > Math.PI) dh -= Math.PI * 2;
      while (dh < -Math.PI) dh += Math.PI * 2;
      g.rotation.y += dh * Math.min(1, dt * 8);
      const bob = moving > 0.05 ? Math.abs(Math.sin(v.phase)) * 0.065 : Math.sin(time * 1.3 + v.seed) * 0.012;
      g.position.set(v.x, 0.1 + bob, v.z);
      const body = g.userData.bodyG;
      const arms = [g.userData.armL, g.userData.armR];
      if (arms[0]) {
        arms[0].rotation.x = isFlee ? -2.55 + Math.sin(v.phase) * 0.25 : Math.sin(v.phase) * 0.55 * moving;
        arms[1].rotation.x = isFlee ? -2.55 - Math.sin(v.phase) * 0.25 : -Math.sin(v.phase) * 0.55 * moving;
      }
      if (body) body.rotation.z = moving > 0.05 ? Math.sin(v.phase) * 0.025 : 0;
      g.visible = true;
    }
  }

  return { list, update };
}
