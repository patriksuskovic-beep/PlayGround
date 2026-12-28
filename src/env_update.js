import * as THREE from 'three';
import { ISLAND, LOCATIONS } from './data.js';

const C = (hex) => new THREE.Color(hex);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

const PAL = {
  title: {
    top: C(0x123a63), horizon: C(0xf39a55), fog: C(0xd99a68), sun: C(0xffcf96), sunI: 3.05, hemiSky: C(0xa7c8e8), hemiGround: C(0x55483a), hemiI: 1.0,
    sunPos: new THREE.Vector3(62, 34, 40), sunDir: new THREE.Vector3(-0.52, 0.19, -0.8), sunGlow: 1.25,
    deep: C(0x0c3d55), shallow: C(0x249a95), foam: C(0xffe2c2),
  },
  shift: {
    top: C(0x1b4f7a), horizon: C(0xe9b47e), fog: C(0xd4aa7f), sun: C(0xffd29c), sunI: 2.75, hemiSky: C(0xa7cce4), hemiGround: C(0x4a533c), hemiI: 1.08,
    sunPos: new THREE.Vector3(58, 48, 36), sunDir: new THREE.Vector3(0.35, 0.38, -0.86), sunGlow: 0.9,
    deep: C(0x0b3f59), shallow: C(0x1f9999), foam: C(0xe8f4ec),
  },
  storm: {
    top: C(0x101c28), horizon: C(0x5e747c), fog: C(0x4e636b), sun: C(0x9fb7c8), sunI: 0.95, hemiSky: C(0x7a98ad), hemiGround: C(0x2f3b3b), hemiI: 0.9,
    sunPos: new THREE.Vector3(34, 74, 20), sunDir: new THREE.Vector3(-0.2, 0.5, -0.8), sunGlow: 0.0,
    deep: C(0x081b28), shallow: C(0x234952), foam: C(0xb9c8ca),
  },
};

const tmpA = new THREE.Color(), tmpB = new THREE.Color();

function setToon(env, dt, time, opts) {
  const title = opts.mode === 'title';
  const storm = title ? 0 : smooth(opts.storm || 0);
  env.storm = storm;
  const titleBlend = title ? 1 : 0;

  // interpolate base palette
  const bs = PAL.shift, st = PAL.storm, ti = PAL.title;
  const top = tmpA.copy(bs.top).lerp(st.top, storm);
  const hor = tmpB.copy(bs.horizon).lerp(st.horizon, storm);
  if (title) { top.copy(ti.top); hor.copy(ti.horizon); }
  const fogCol = new THREE.Color().copy(bs.fog).lerp(st.fog, storm);
  if (title) fogCol.copy(ti.fog);
  env.scene.fog.color.copy(fogCol);
  env.scene.fog.near = title ? 130 : lerp(110, 70, storm);
  env.scene.fog.far = title ? 640 : lerp(520, 360, storm);

  const flash = env.flash || 0;
  env.sky.material.uniforms.uTop.value.copy(top);
  env.sky.material.uniforms.uHorizon.value.copy(hor);
  env.sky.material.uniforms.uStorm.value = storm;
  env.sky.material.uniforms.uTime.value = time;
  env.sky.material.uniforms.uSunColor.value.copy(bs.sun).lerp(st.sun, storm);
  if (title) env.sky.material.uniforms.uSunColor.value.copy(ti.sun);
  env.sky.material.uniforms.uSunGlow.value = title ? ti.sunGlow : lerp(bs.sunGlow, 0, storm);
  const sd = env.sky.material.uniforms.uSunDir.value;
  if (title) sd.copy(ti.sunDir); else sd.copy(bs.sunDir).lerp(st.sunDir, storm).normalize();
  env.sky.position.copy(opts.camera.position);

  // sun & hemisphere
  const sunColor = new THREE.Color().copy(bs.sun).lerp(st.sun, storm);
  if (title) sunColor.copy(ti.sun);
  env.sun.color.copy(sunColor);
  env.sun.intensity = (title ? ti.sunI : lerp(bs.sunI, st.sunI, storm)) + flash * 3.8;
  const sunPos = new THREE.Vector3().copy(bs.sunPos).lerp(st.sunPos, storm);
  if (title) sunPos.copy(ti.sunPos);
  const fx = opts.focus ? opts.focus.x : 0;
  const fz = opts.focus ? opts.focus.z : 0;
  env.sun.position.set(sunPos.x + fx, sunPos.y, sunPos.z + fz);
  env.sun.target.position.set(fx, 0, fz);
  env.sun.target.updateMatrixWorld();
  env.hemi.color.copy(bs.hemiSky).lerp(st.hemiSky, storm);
  if (title) env.hemi.color.copy(ti.hemiSky);
  env.hemi.groundColor.copy(bs.hemiGround).lerp(st.hemiGround, storm);
  if (title) env.hemi.groundColor.copy(ti.hemiGround);
  env.hemi.intensity = (title ? ti.hemiI : lerp(bs.hemiI, st.hemiI, storm)) + flash * 1.3;
  if (env.fill) env.fill.intensity = lerp(0.42, 0.3, storm) + flash * 0.8;

  // ocean colors
  const ou = env.ocean.material.uniforms;
  ou.uTime.value = time;
  ou.uStorm.value = storm;
  ou.uDeep.value.copy(bs.deep).lerp(st.deep, storm);
  ou.uShallow.value.copy(bs.shallow).lerp(st.shallow, storm);
  ou.uFoam.value.copy(bs.foam).lerp(st.foam, storm);
  if (title) { ou.uDeep.value.copy(ti.deep); ou.uShallow.value.copy(ti.shallow); ou.uFoam.value.copy(ti.foam); }
  if (env.foamLine) env.foamLine.material.opacity = title ? 0.62 : lerp(0.48, 0.3, storm);

  // window / lamp glow
  const winGlow = title ? 0.3 : lerp(0.28, 1.25, storm) + flash * 0.4;
  env.windowMats.forEach((m) => { m.emissiveIntensity = winGlow; });
  const lampGlow = title ? 1.3 : lerp(0.7, 2.8, storm);
  env.lampMats.forEach((m) => { m.emissiveIntensity = lampGlow; });
  if (env.parkLights) env.parkLights.forEach((l) => { l.userData.base = l.userData.base ?? l.intensity; l.intensity = l.userData.base * (title ? 0.9 : lerp(0.35, 1.0, storm)); });
}

function updateSkyLife(env, dt, time, opts) {
  const storm = env.storm;
  // clouds
  const cl = env.clouds;
  if (cl) {
    const dummy = cl.dummy;
    const col = new THREE.Color().setHex(0xf2efe6).lerp(tmpA.setHex(0x4b5a65), storm);
    cl.mesh.material.color.copy(col);
    cl.mesh.material.opacity = lerp(0.82, 0.98, storm);
    const span = 430;
    cl.clouds.forEach((c, i) => {
      const x = ((c.baseX + time * (2.2 + (i % 3) * 0.45)) % span + span * 1.5) % span - span * 0.5;
      for (let k = 0; k < 3; k++) {
        const ox = k === 0 ? 0 : (k === 1 ? c.s * 1.05 : -c.s * 0.95);
        const oy = k === 0 ? 0 : (k === 1 ? -c.s * 0.14 : c.s * 0.12);
        dummy.position.set(x + ox, c.y + oy, c.z + (k === 2 ? c.s * 0.4 : 0));
        dummy.rotation.set(0, c.phase + k, 0);
        dummy.scale.set(c.s * (k === 0 ? 1.25 : 0.95), c.s * (k === 0 ? 0.5 : 0.42), c.s * 0.8);
        dummy.updateMatrix();
        cl.mesh.setMatrixAt(i * 3 + k, dummy.matrix);
      }
    });
    cl.mesh.instanceMatrix.needsUpdate = true;
  }

  // pterosaurs
  const av = LOCATIONS.aviary;
  env.pteros.forEach((p, i) => {
    const a = time * p.speed * p.dir + p.phase;
    const r = p.radius + Math.sin(time * 0.23 + i) * 0.7;
    const x = av.x + Math.cos(a) * r * 1.18;
    const z = av.z + Math.sin(a) * r * 0.9;
    const y = p.height + Math.sin(time * 0.65 + i * 1.3) * 0.9;
    p.group.position.set(x, y, z);
    // tangent direction
    const vx = -Math.sin(a) * p.dir, vz = Math.cos(a) * p.dir * 0.78;
    p.group.rotation.y = Math.atan2(vx, vz);
    p.group.rotation.z = -Math.sin(a) * 0.18 * p.dir;
    const flap = Math.sin(time * p.flap + i) * 0.62;
    p.wings[0].rotation.z = flap;
    p.wings[1].rotation.z = -flap;
  });

  // volcano smoke + lava
  if (env.smokePuffs) {
    const top = env.volcanoTop || { x: LOCATIONS.volcano.x, y: 47, z: LOCATIONS.volcano.z };
    const vs = env.volcanoScale || 1.25;
    env.smokePuffs.forEach((puff, i) => {
      const t = ((time * 0.055 + puff.userData.phase) % 1 + 1) % 1;
      puff.position.set(
        top.x + t * 16 * puff.userData.drift * vs + Math.sin(time * 0.5 + i) * 2.0,
        top.y - 1.5 + t * 32 * vs,
        top.z - t * 5 * vs + Math.cos(time * 0.3 + i) * 2.0
      );
      const s = (2.4 + t * 7.5) * vs;
      puff.scale.set(s * 1.25, s * 0.85, s * 1.1);
      puff.material.opacity = (1 - t) * 0.42 * (0.55 + env.storm * 0.4);
      puff.material.color.setHex(0x788086).lerp(tmpA.setHex(0x39434a), env.storm);
      puff.rotation.y = time * 0.1 + i;
    });
    const pulse = 0.68 + 0.32 * Math.sin(time * 2.1) + env.flash * 0.5;
    env.lavaMat.color.setRGB(1.0, 0.38 + pulse * 0.2, 0.1 + pulse * 0.08);
  }
}

function triggerLightning(env) {
  env.flash = 1.0;
  env.lightningLife = 0.22;
  const bolt = env.lightningBolt;
  if (!bolt) return;
  // 30% chance near power station, else random across the north half
  const nearPower = Math.random() < 0.34;
  const bx = nearPower ? LOCATIONS.powerConsole.x + (Math.random() - 0.5) * 28 : (Math.random() - 0.5) * 300;
  const bz = nearPower ? LOCATIONS.powerConsole.z + (Math.random() - 0.5) * 20 : -20 - Math.random() * 115;
  const pos = bolt.geometry.attributes.position;
  const N = 12;
  let x = bx, y = 43, z = bz;
  for (let i = 0; i < N; i++) {
    pos.setXYZ(i, x, y, z);
    y -= 43 / (N - 1);
    x += (Math.random() - 0.5) * 5.5;
    z += (Math.random() - 0.5) * 3.5;
    if (i === N - 1) { x = bx + (Math.random() - 0.5) * 2; z = bz + (Math.random() - 0.5) * 2; y = 0.2; pos.setXYZ(i, x, y, z); }
  }
  pos.needsUpdate = true;
  bolt.geometry.setDrawRange(0, N);
  bolt.visible = true;
  bolt.position.set(0, 0, 0);
}

function updateWeather(env, dt, time, opts) {
  env.flash = Math.max(0, (env.flash || 0) - dt * 4.6);
  if (env.lightningLife > 0) {
    env.lightningLife -= dt;
    if (env.lightningBolt) {
      env.lightningBolt.material.opacity = Math.max(0, env.lightningLife / 0.22) * (0.55 + Math.random() * 0.45);
      if (env.lightningLife <= 0) env.lightningBolt.visible = false;
    }
  }
  const island = opts.mode === 'island';
  const storm = env.storm;
  if (island && storm > 0.42) {
    env.lightningTimer -= dt;
    if (env.lightningTimer <= 0) {
      env.lightningTimer = 4.5 + Math.random() * 6.5;
      triggerLightning(env);
      if (env.onThunder) env.onThunder();
    }
  } else if (!island) {
    env.lightningTimer = Math.min(env.lightningTimer, 2.2);
  }

  const rain = env.rain;
  if (rain) {
    const strength = island ? storm : 0;
    rain.mesh.visible = strength > 0.1;
    if (rain.mesh.visible) {
      const focus = opts.focus || { x: 0, z: 0 };
      const attr = rain.geometry.attributes.position;
      const wind = 6.5 * strength;
      for (let i = 0; i < rain.DROPS; i++) {
        const d = rain.drops[i];
        if (d.x === undefined) { d.x = focus.x + (Math.random() - 0.5) * 62; d.z = focus.z + (Math.random() - 0.5) * 62; }
        d.y -= d.s * (0.75 + strength * 0.5) * dt;
        d.x += wind * dt;
        if (d.y < 0.4 || Math.abs(d.x - focus.x) > 36 || Math.abs(d.z - focus.z) > 36) {
          d.x = focus.x + (Math.random() - 0.5) * 56 - wind * 0.6;
          d.z = focus.z + (Math.random() - 0.5) * 56;
          d.y = 20 + Math.random() * 16;
        }
        attr.setXYZ(i * 2, d.x, d.y, d.z);
        attr.setXYZ(i * 2 + 1, d.x - wind * 0.075, d.y + 1.15 + strength * 0.3, d.z);
      }
      attr.needsUpdate = true;
      rain.material.opacity = Math.min(0.62, strength * 0.62);
    }
  }
}

function updateWorkshop(env, dt, time, active) {
  const ws = env.workshop;
  if (!ws) return;
  ws.group.visible = active;
  const L = ws.lights;
  const k = 1 - Math.exp(-dt * 6);
  const on = active ? 1 : 0;
  L.key.intensity += ((on ? 760 : 0) - L.key.intensity) * k;
  L.rim.intensity += ((on ? 85 : 0) - L.rim.intensity) * k;
  L.warm.intensity += ((on ? 95 : 0) - L.warm.intensity) * k;
  L.fill.intensity += ((on ? 105 : 0) - L.fill.intensity) * k;
  if (active) {
    ws.pools[0].opacity = 0.56 + Math.sin(time * 1.3) * 0.05;
    ws.pools[1].opacity = 0.48 + Math.cos(time * 1.1) * 0.06;
  }
}

export function updateEnvironment(env, dt, time, opts) {
  setToon(env, dt, time, opts);
  updateSkyLife(env, dt, time, opts);
  updateWeather(env, dt, time, opts);
  updateWorkshop(env, dt, time, opts.mode === 'garage');
}
