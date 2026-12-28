import * as THREE from 'three'
import { LOC } from '../world.js'

const SKY_VERT = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const SKY_FRAG = /* glsl */`
  uniform vec3 topColor, upperColor, midColor, horizonColor, sunColor, sunDir;
  uniform float time;
  varying vec3 vDir;

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;

    vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.15, h));
    col = mix(col, upperColor, smoothstep(0.11, 0.36, h));
    col = mix(col, topColor, smoothstep(0.3, 0.82, h));
    col = mix(col, horizonColor * 0.62, smoothstep(0.0, -0.14, h));

    vec3 sd = normalize(sunDir);
    float sdot = max(dot(d, sd), 0.0);
    float az = max(dot(normalize(vec3(d.x, 0.0001, d.z)), normalize(vec3(sd.x, 0.0001, sd.z))), 0.0);
    float horizonMask = exp(-abs(h) * 9.0);
    col += vec3(1.0, 0.42, 0.18) * az * horizonMask * 0.38;

    // big cinematic sun and layered halo
    float disc = smoothstep(0.99945, 0.99975, sdot);
    float discSoft = smoothstep(0.9990, 0.99995, sdot);
    col += sunColor * discSoft * 0.55;
    col += sunColor * disc * 5.0;
    col += sunColor * pow(sdot, 64.0) * 0.9;
    col += vec3(1.0, 0.48, 0.25) * pow(sdot, 7.0) * 0.28;

    // wispy sunset cloud streaks
    float band = smoothstep(0.03, 0.14, h) * (1.0 - smoothstep(0.22, 0.44, h));
    float n = sin(d.x * 13.0 + d.z * 5.0 + sin(d.x * 27.0) * 1.4) * sin(d.x * 5.0 - d.z * 10.0 + 1.7);
    n = smoothstep(0.25, 0.85, n * 0.5 + 0.5);
    float n2 = sin(d.x * 31.0 + d.z * 17.0 + time * 0.012) * 0.5 + 0.5;
    vec3 cloudCol = mix(vec3(0.72, 0.36, 0.58), vec3(1.0, 0.62, 0.42), pow(az, 2.0));
    col = mix(col, cloudCol, band * (n * 0.34 + n2 * 0.06));

    // first stars high in the indigo
    vec3 cell = floor(d * 360.0);
    float star = step(0.9987, fract(sin(dot(cell, vec3(12.9898, 78.233, 45.164))) * 43758.5453));
    col += vec3(0.85, 0.82, 1.0) * star * smoothstep(0.38, 0.78, h) * (0.55 + 0.45 * sin(time * 2.0 + cell.x));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

const OCEAN_VERT = /* glsl */`
  varying vec3 vWorld;
  #include <fog_pars_vertex>
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`

const OCEAN_FRAG = /* glsl */`
  uniform float time;
  uniform vec3 sunDir, deepColor, shallowColor, skyColor, sunColor, foamColor;
  varying vec3 vWorld;
  #include <common>
  #include <fog_pars_fragment>

  void main() {
    vec3 V = normalize(cameraPosition - vWorld);
    float fromShore = max(vWorld.z - 152.0, 0.0);
    vec2 p = vWorld.xz;
    float wave = sin(p.y * 0.21 + time * 0.85 + sin(p.x * 0.12 + time * 0.32) * 1.9);
    float wave2 = sin(p.x * 0.33 - time * 0.65 + p.y * 0.18);
    float ripple = sin(p.x * 1.25 + p.y * 0.85 + time * 2.0) * sin(p.x * 0.65 - p.y * 1.05 - time * 1.35);

    vec3 col = mix(shallowColor, deepColor, smoothstep(0.0, 240.0, fromShore + wave * 20.0));
    float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 2.6);
    col = mix(col, skyColor, 0.14 + 0.42 * fres);
    col += vec3(0.045, 0.11, 0.12) * smoothstep(0.3, 1.0, wave * 0.5 + 0.5) * (0.3 + 0.7 * smoothstep(0.0, 35.0, fromShore));
    col += vec3(0.07, 0.11, 0.11) * ripple * 0.5 * smoothstep(0.0, 16.0, fromShore);

    vec3 sd = normalize(sunDir);
    vec3 R = reflect(-V, vec3(0.0, 1.0, 0.0));
    float spec = pow(max(dot(R, sd), 0.0), 30.0);
    float glint = smoothstep(0.45, 0.95, sin(p.x * 0.8 + wave2 * 2.4 + time * 1.6) * 0.5 + 0.5);
    vec3 H = normalize(V + sd);
    float spec2 = pow(max(dot(vec3(0.0, 1.0, 0.0), H), 0.0), 90.0);
    float distanceFade = 1.0 - smoothstep(160.0, 660.0, fromShore) * 0.72;
    col += sunColor * spec * (0.42 + 0.58 * glint) * distanceFade;
    col += sunColor * spec2 * 1.25 * (0.35 + 0.65 * glint) * distanceFade;

    // Foam lines lapping at the shoreline
    float foamNoise = sin(p.x * 0.52 + time * 1.2 + sin(p.x * 0.19) * 2.2) * 0.5 + 0.5;
    float edge = smoothstep(153.6, 154.5, vWorld.z) * (1.0 - smoothstep(155.0, 157.4, vWorld.z));
    float foamLine = smoothstep(0.52, 0.86, foamNoise) * edge;
    float wash = smoothstep(0.3, 0.82, sin(p.x * 0.17 - time * 1.05) * 0.5 + 0.5 + (vWorld.z - 154.0) * 0.15);
    wash *= smoothstep(153.8, 154.8, vWorld.z) * (1.0 - smoothstep(155.2, 158.6, vWorld.z));
    col = mix(col, foamColor, clamp(foamLine * 0.82 + wash * 0.28, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`

export function buildAtmosphere(scene, renderer, { sunDir, fogColor }) {
  scene.background = new THREE.Color(fogColor)
  scene.fog = new THREE.Fog(fogColor, 150, 760)

  // ── Sky dome ───────────────────────────────────────────────────────────────
  const skyUniforms = {
    topColor: { value: new THREE.Color(0x16295c) },
    upperColor: { value: new THREE.Color(0x4b3c8c) },
    midColor: { value: new THREE.Color(0xc4668e) },
    horizonColor: { value: new THREE.Color(0xffa06a) },
    sunColor: { value: new THREE.Color(0xfff0c4) },
    sunDir: { value: sunDir.clone() },
    time: { value: 0 },
  }
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  })
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1050, 40, 24), skyMat)
  sky.frustumCulled = false
  sky.renderOrder = -100
  scene.add(sky)

  // ── Lights ─────────────────────────────────────────────────────────────────
  const hemi = new THREE.HemisphereLight(0xffd6c2, 0x34305c, 1.25)
  scene.add(hemi)

  const sun = new THREE.DirectionalLight(0xffb37c, 2.9)
  sun.position.copy(sunDir).multiplyScalar(140)
  scene.add(sun)
  scene.add(sun.target)

  const fill = new THREE.DirectionalLight(0x7088ff, 0.55)
  fill.position.set(90, 70, -160)
  scene.add(fill)

  // Soft warm bounce from the ocean side
  const bounce = new THREE.DirectionalLight(0xff8f6a, 0.45)
  bounce.position.set(-120, 18, 160)
  scene.add(bounce)

  // ── Ocean ──────────────────────────────────────────────────────────────────
  const oceanGeo = new THREE.PlaneGeometry(3600, 1900, 1, 1).rotateX(-Math.PI / 2)
  const oceanMat = new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        time: { value: 0 },
        sunDir: { value: sunDir.clone() },
        deepColor: { value: new THREE.Color(0x0a3a5c) },
        shallowColor: { value: new THREE.Color(0x127f95) },
        skyColor: { value: new THREE.Color(0xff9b7a) },
        sunColor: { value: new THREE.Color(0xffd9a3) },
        foamColor: { value: new THREE.Color(0xfff1de) },
      },
    ]),
    vertexShader: OCEAN_VERT,
    fragmentShader: OCEAN_FRAG,
    fog: true,
  })
  // merge() clones uniform values, so sunDir stays ours
  const ocean = new THREE.Mesh(oceanGeo, oceanMat)
  ocean.position.set(0, 0.015, 152.5 + 950)
  ocean.frustumCulled = false
  scene.add(ocean)

  // A second darker under-plane hides the far edge under fog
  const underMat = new THREE.MeshBasicMaterial({ color: 0x1c3f62, fog: true })
  const under = new THREE.Mesh(new THREE.PlaneGeometry(4000, 2400).rotateX(-Math.PI / 2), underMat)
  under.position.set(0, -0.18, 1150)
  scene.add(under)

  // ── Sailboats dotted along the horizon ─────────────────────────────────────
  const boats = new THREE.Group()
  const sailMat = new THREE.MeshBasicMaterial({ color: 0xffe6cf, side: THREE.DoubleSide, toneMapped: false })
  const hullMat = new THREE.MeshBasicMaterial({ color: 0x25213e, toneMapped: false })
  for (let i = 0; i < 5; i++) {
    const b = new THREE.Group()
    const hull = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.6, 0.9), hullMat)
    hull.position.y = 0.3
    const sail = new THREE.Mesh(new THREE.ConeGeometry(1.6, 4.2, 3), sailMat)
    sail.position.set(0, 2.7, 0)
    sail.rotation.y = Math.PI / 2
    sail.scale.z = 0.16
    const sail2 = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.8, 3), sailMat)
    sail2.position.set(-1.6, 1.9, 0)
    sail2.rotation.y = Math.PI / 2
    sail2.scale.z = 0.16
    b.add(hull, sail, sail2)
    b.position.set(-190 + i * 92 + (i % 2) * 28, 0.2, 205 + i * 38)
    b.rotation.y = -0.4 + i * 0.22
    b.userData.phase = i * 1.7
    boats.add(b)
  }
  scene.add(boats)

  // ── Gulls circling above the bay ───────────────────────────────────────────
  const gulls = []
  const gullMat = new THREE.MeshBasicMaterial({ color: 0xfff4e6, side: THREE.DoubleSide })
  for (let i = 0; i < 7; i++) {
    const g = new THREE.Group()
    const wingGeo = new THREE.BufferGeometry()
    wingGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1.4, 0.2, -0.45, 1.25, 0.05, 0.45], 3))
    wingGeo.setIndex([0, 1, 2])
    wingGeo.computeVertexNormals()
    const lw = new THREE.Mesh(wingGeo, gullMat)
    const rw = new THREE.Mesh(wingGeo, gullMat)
    rw.scale.x = -1
    g.add(lw, rw)
    g.userData = { lw, rw, cx: -80 + i * 31, cz: 150 + (i % 3) * 26, cy: 26 + (i % 3) * 5, r: 18 + (i % 4) * 5, sp: 0.28 + (i % 3) * 0.05, ph: i * 1.3 }
    g.scale.setScalar(1.1)
    scene.add(g)
    gulls.push(g)
  }

  return {
    sky, ocean, sun, hemi,
    update(dt, t, camera) {
      sky.position.copy(camera.position)
      skyUniforms.time.value = t
      oceanMat.uniforms.time.value = t
      for (const b of boats.children) {
        b.position.y = 0.2 + Math.sin(t * 0.9 + b.userData.phase) * 0.14
        b.rotation.z = Math.sin(t * 0.7 + b.userData.phase) * 0.045
      }
      for (const g of gulls) {
        const u = g.userData
        const a = t * u.sp + u.ph
        g.position.set(u.cx + Math.cos(a) * u.r, u.cy + Math.sin(t * 0.6 + u.ph) * 1.3, u.cz + Math.sin(a) * u.r)
        g.rotation.y = -a
        const flap = Math.sin(t * 7 + u.ph) * 0.55
        u.lw.rotation.x = flap
        u.rw.rotation.x = -flap
      }
    },
  }
}
