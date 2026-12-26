import * as THREE from 'three';
import { LOCATIONS, ISLAND, PADDOCK_DEFS } from './data.js';
import {
  createEnvironment, insideIsland, isOnRoad, distToRoad,
} from './environment.js';
import { addFoliage as _af, addSkyLife as _as } from './env_life.js';
import { updateEnvironment } from './env_update.js';
import { createWorkshop } from './workshop.js';
import { createFences } from './fences.js';
import { createBuildings } from './buildings.js';
import { addParkStructures } from './structures.js';
import { createVisitors } from './visitors.js';

export { insideIsland, isOnRoad, distToRoad };

export function createWorld(scene) {
  const env = createEnvironment(scene);
  _af(env);
  _as(env);
  env.workshop = createWorkshop(scene);
  const fences = createFences(scene);
  const park = createBuildings(env);
  addParkStructures(env, park);
  const visitors = createVisitors(scene);

  // store sign / signal bookkeeping
  park.signals.forEach((s) => { if (s.mat && s.mat.color) s.base = s.mat.color.clone(); });

  const world = {
    env, scene, paddocks: fences.paddocks, park, visitors,
    workshop: env.workshop,
    onThunder: (fn) => { env.onThunder = fn; },
    getPaddock(id) { return fences.paddocks.find((p) => p.id === id); },

    resetPaddocks() {
      fences.paddocks.forEach((p) => p.reset());
    },
    setBreach(id, breached, angle = 0) {
      const p = this.getPaddock(id);
      if (p) p.applyState(breached, angle);
    },
    setPowered(id, on) {
      const p = this.getPaddock(id);
      if (p) p.setPowered(on);
    },
    setAllPowered(on) {
      fences.paddocks.forEach((p) => p.setPowered(on));
    },

    clampToIsland(pos, margin = 0.94) {
      const dx = pos.x / (ISLAND.rx * margin);
      const dz = (pos.z - ISLAND.cz) / (ISLAND.rz * margin);
      const d = Math.hypot(dx, dz);
      if (d > 1) {
        pos.x = (dx / d) * ISLAND.rx * margin;
        pos.z = ISLAND.cz + (dz / d) * ISLAND.rz * margin;
        return true;
      }
      return false;
    },

    update(dt, time, opts) {
      const o = opts || {};
      if (!o.focus) o.focus = { x: 0, z: 0 };
      updateEnvironment(env, dt, time, o);
      fences.updateFences(time);
      visitors.update(dt, time, o.threats || [], o.focus);
      // park animations
      park.windTurbines.forEach((t) => { t.rotor.rotation.z -= dt * t.speed * (1 + env.storm * 0.8); });
      park.signals.forEach((s) => {
        if (!s.base || !s.mat) return;
        const blink = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * s.speed + s.phase));
        s.mat.color.copy(s.base).multiplyScalar(0.25 + blink * 1.1);
      });
      park.flames.forEach((f) => {
        const k = 0.82 + 0.22 * Math.sin(time * 11 + f.phase) + 0.08 * Math.sin(time * 23 + f.phase * 2);
        f.mesh.scale.set(0.9 + 0.12 * Math.sin(time * 17 + f.phase), k, 0.9 + 0.12 * Math.cos(time * 13 + f.phase));
        f.mesh.rotation.y = time * 2 + f.phase;
        f.mesh.position.y = f.baseY + Math.sin(time * 9 + f.phase) * 0.04;
      });
      if (park.spout) {
        const sc = 1 + 0.12 * Math.sin(time * 7.5);
        park.spout.scale.set(sc, 0.92 + 0.12 * Math.sin(time * 9.5 + 1), sc);
      }
      if (park.screenMat) {
        const powered = o.gridPowered !== false;
        if (powered) {
          const pulse = 0.72 + 0.28 * Math.sin(time * 3.1);
          park.screenMat.color.setRGB(0.16, 0.78 + pulse * 0.2, 0.46);
          park.screenMat.emissive.setRGB(0.1, 0.62, 0.34);
          park.screenMat.emissiveIntensity = 1.25 + pulse * 0.45;
          if (park.consoleLight) { park.consoleLight.color.setHex(0xffa45e); park.consoleLight.intensity = park.consoleLight.userData.base; }
        } else {
          const pulse = 0.5 + 0.5 * Math.sin(time * 7.5);
          park.screenMat.color.setRGB(1.0, 0.24 + pulse * 0.15, 0.12);
          park.screenMat.emissive.setRGB(0.85, 0.12, 0.05);
          park.screenMat.emissiveIntensity = 1.1 + pulse * 0.9;
          if (park.consoleLight) { park.consoleLight.color.setHex(0xff4b30); park.consoleLight.intensity = park.consoleLight.userData.base * (0.6 + pulse * 0.7); }
        }
      }
      return env.flash || 0;
    },
  };

  return world;
}
