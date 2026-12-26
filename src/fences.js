import * as THREE from 'three';
import { PADDOCK_DEFS, LOCATIONS } from './data.js';
import { makeLabelSprite, addMesh, mat, box } from './models.js';

const Y_AXIS = new THREE.Vector3(0, 1, 0);

function angDiff(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export function createFences(scene) {
  const postGeo = new THREE.CylinderGeometry(0.085, 0.12, 2.25, 7);
  const railGeo = new THREE.CylinderGeometry(0.055, 0.055, 1, 6);
  const postMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0.45 });
  const railMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const pillarMat = mat(0x323f42, { roughness: 0.5, metalness: 0.55 });
  const dummy = new THREE.Object3D();
  const zeroMatrix = new THREE.Matrix4().compose(new THREE.Vector3(0, -60, 0), new THREE.Quaternion(), new THREE.Vector3(0.001, 0.001, 0.001));

  const paddocks = PADDOCK_DEFS.map((def) => {
    const N = Math.round((Math.PI * 2 * def.r) / 2.08);
    const step = (Math.PI * 2) / N;
    const gateHalf = 0.13;
    const postTpl = [];
    const railTpl = [];
    const railSection = [];
    const postSection = [];
    const gateSections = new Set();
    const angles = [];
    for (let i = 0; i < N; i++) {
      const a = i * step;
      angles.push(a);
      const p = { x: def.x + Math.cos(a) * def.r, z: def.z + Math.sin(a) * def.r };
      // post template
      postTpl.push(new THREE.Matrix4().compose(new THREE.Vector3(p.x, 1.12, p.z), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)));
    }
    for (let i = 0; i < N; i++) {
      const a1 = i * step, a2 = (i + 1) * step;
      const midAngle = (a1 + a2) / 2;
      const p1 = new THREE.Vector3(def.x + Math.cos(a1) * def.r, 0, def.z + Math.sin(a1) * def.r);
      const p2 = new THREE.Vector3(def.x + Math.cos(a2) * def.r, 0, def.z + Math.sin(a2) * def.r);
      const len = p1.distanceTo(p2);
      const dir = p2.clone().sub(p1).normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(Y_AXIS, dir);
      const isGate = Math.abs(angDiff(midAngle, def.gateAngle)) < gateHalf;
      if (isGate) gateSections.add(i);
      for (let level = 0; level < 2; level++) {
        const y = level === 0 ? 0.72 : 1.46;
        const mid = p1.clone().add(p2).multiplyScalar(0.5); mid.y = y;
        const m = new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, len, 1));
        railSection.push({ index: railTpl.length, section: i, template: m, gate: isGate });
        railTpl.push(m);
      }
      postSection.push(i);
    }

    const postMesh = new THREE.InstancedMesh(postGeo, postMat, N);
    const railMesh = new THREE.InstancedMesh(railGeo, railMat, N * 2);
    postMesh.castShadow = true; postMesh.receiveShadow = true;
    railMesh.frustumCulled = false;
    scene.add(postMesh, railMesh);

    // gate pillars + top beam around the entrance side
    const ga = def.gateAngle;
    const pillarPts = [-0.115, 0.115].map((da) => ({ x: def.x + Math.cos(ga + da) * (def.r + 0.15), z: def.z + Math.sin(ga + da) * (def.r + 0.15) }));
    const capMat = new THREE.MeshStandardMaterial({ color: 0xffbd3d, emissive: 0xff9a1a, emissiveIntensity: 2.0, roughness: 0.35 });
    pillarPts.forEach((p) => {
      addMesh(scene, new THREE.CylinderGeometry(0.2, 0.27, 3.7, 7), pillarMat, p.x, 1.85, p.z);
      addMesh(scene, new THREE.CylinderGeometry(0.33, 0.33, 0.22, 8), mat(0x1e2729, { roughness: 0.5, metalness: 0.5 }), p.x, 0.12, p.z);
      addMesh(scene, new THREE.SphereGeometry(0.2, 8, 6), capMat, p.x, 3.92, p.z, 0, 0, 0, false);
      addMesh(scene, new THREE.CylinderGeometry(0.07, 0.07, 0.62, 6), pillarMat, p.x, 3.64, p.z, 0, 0, 0, false);
    });
    // overhead cross beam
    const mid = pillarPts[0], mid2 = pillarPts[1];
    const beamLen = Math.hypot(mid2.x - mid.x, mid2.z - mid.z);
    const beam = addMesh(scene, box(0.28, 0.22, beamLen + 0.5), pillarMat, (mid.x + mid2.x) / 2, 3.42, (mid.z + mid2.z) / 2);
    beam.rotation.y = Math.atan2(mid2.x - mid.x, mid2.z - mid.z);
    // hazard sign plate on beam
    const plate = addMesh(scene, box(1.8, 0.46, 0.12), mat(0xe2a12e, { roughness: 0.5, metalness: 0.25, emissive: 0x6b4208, emissiveIntensity: 0.45 }), (mid.x + mid2.x) / 2, 3.42, (mid.z + mid2.z) / 2);
    plate.rotation.y = beam.rotation.y;

    const sign = makeLabelSprite(def.name, `${def.code} · 10,000 VOLTS`, def.color);
    sign.position.set(def.x + Math.cos(ga) * (def.r + 1.35), def.signY + 0.4, def.z + Math.sin(ga) * (def.r + 1.35));
    sign.scale.set(9.4, 2.18, 1);
    scene.add(sign);

    const p = {
      def, id: def.id, x: def.x, z: def.z, r: def.r, N, step, angles,
      postTpl, railTpl, railSection, gateSections, postMesh, railMesh, capMat, sign,
      breached: false, powered: true, breachAngle: def.gateAngle + 0.8, brokenSections: new Set(), brokenPosts: new Set(),
      center: new THREE.Vector3(def.x, 0, def.z),
    };

    p.applyGeometry = () => {
      for (let i = 0; i < N; i++) {
        if (p.brokenPosts.has(i)) {
          const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.25 * Math.sin(i * 3.1 + 1), i, 0.55 * (i % 2 ? 1 : -1)));
          const m = new THREE.Matrix4().compose(new THREE.Vector3(p.postTpl[i].elements[12], 0.42, p.postTpl[i].elements[14]), q, new THREE.Vector3(0.94, 0.36, 0.94));
          p.postMesh.setMatrixAt(i, m);
        } else {
          p.postMesh.setMatrixAt(i, p.postTpl[i]);
        }
      }
      postMesh.instanceMatrix.needsUpdate = true;
      for (const rs of p.railSection) {
        const sec = rs.section;
        const broken = p.gateSections.has(sec) || p.brokenSections.has(sec);
        p.railMesh.setMatrixAt(rs.index, broken ? zeroMatrix : rs.template);
      }
      railMesh.instanceMatrix.needsUpdate = true;
      p.brokenPosts.clear();
      p.brokenSections.forEach((sec) => {
        if (!p.gateSections.has(sec)) {
          p.brokenPosts.add(sec);
          p.brokenPosts.add((sec + 1) % N);
        }
      });
      // second pass so broken post stumps are shown
      for (let i = 0; i < N; i++) {
        if (p.brokenPosts.has(i)) {
          const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.22 * Math.sin(i * 3.1 + 1), i, 0.5 * (i % 2 ? 1 : -1)));
          const m = new THREE.Matrix4().compose(new THREE.Vector3(p.postTpl[i].elements[12], 0.4, p.postTpl[i].elements[14]), q, new THREE.Vector3(0.94, 0.34, 0.94));
          p.postMesh.setMatrixAt(i, m);
        }
      }
      postMesh.instanceMatrix.needsUpdate = true;
    };

    p.applyState = (breached, angle) => {
      p.breached = breached;
      p.brokenSections.clear();
      p.brokenPosts.clear();
      if (breached) {
        p.breachAngle = angle;
        const secF = ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / step;
        const b = Math.round(secF - 0.5);
        // add three consecutive sections, skipping gate sections
        [b - 1, b, b + 1].forEach((s) => {
          const sec = ((s % N) + N) % N;
          if (!p.gateSections.has(sec)) p.brokenSections.add(sec);
        });
      }
      p.applyGeometry();
    };

    p.setPowered = (on) => { p.powered = on; };
    p.reset = () => { p.setPowered(true); p.applyState(false); };

    // initial
    p.applyState(false);
    p.colorPosts = new THREE.Color();
    p.colorRails = new THREE.Color();
    return p;
  });

  const railColA = new THREE.Color(0xc9841f), railColB = new THREE.Color(0xffe46a);
  const railOff = new THREE.Color(0x403329);
  const postOn = new THREE.Color(0x9aa9a2), postOff = new THREE.Color(0x49585c);
  const postBroken = new THREE.Color(0xb9492f);
  const tmp = new THREE.Color();

  function updateFences(time) {
    paddocks.forEach((p, pi) => {
      // rails: pulse & flicker
      for (const rs of p.railSection) {
        let c;
        if (p.gateSections.has(rs.section) || p.brokenSections.has(rs.section)) {
          c = railOff;
        } else if (p.powered) {
          const pulse = 0.5 + 0.5 * Math.sin(time * 5.2 + rs.section * 0.72 + rs.index * 0.31);
          const flick = (Math.sin(time * 23 + rs.index * 1.7) > 0.93) ? 0.35 : 1.0;
          c = tmp.copy(railColA).lerp(railColB, pulse).multiplyScalar(0.82 + 0.25 * pulse);
          c.multiplyScalar(flick);
        } else {
          c = railOff;
        }
        p.railMesh.setColorAt(rs.index, c);
      }
      p.railMesh.instanceColor.needsUpdate = true;

      // posts
      for (let i = 0; i < p.N; i++) {
        let c;
        if (p.brokenPosts.has(i)) c = postBroken;
        else if (p.powered) c = tmp.copy(postOn).lerp(railColB, 0.11 + 0.07 * Math.sin(time * 5 + i));
        else c = postOff;
        p.postMesh.setColorAt(i, c);
      }
      p.postMesh.instanceColor.needsUpdate = true;

      // gate beacons
      if (p.powered) {
        const pulse = 0.55 + 0.45 * Math.sin(time * 4.8 + pi);
        p.capMat.color.setRGB(1.0, 0.62 + pulse * 0.2, 0.16 + pulse * 0.15);
        p.capMat.emissiveIntensity = 1.2 + pulse * 2.0;
      } else {
        p.capMat.color.setHex(0x852c22);
        p.capMat.emissive.setHex(0x3a0e0a);
        p.capMat.emissiveIntensity = 0.6 + 0.25 * Math.sin(time * 7 + pi);
      }
    });
  }

  return { paddocks, updateFences };
}
