import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  TextureLoader,
  RepeatWrapping,
  Vector3,
  ShaderMaterial,
  DoubleSide,
  AdditiveBlending,
  Group,
  MeshBasicMaterial,
  Mesh,
  TorusGeometry,
  CircleGeometry,
  CanvasTexture,
  CylinderGeometry,
  BufferGeometry,
  BufferAttribute,
} from "three";

const HV = `varying vec3 vN;varying vec3 vV;varying vec2 vUv;varying float vY;varying float vGl;uniform float uTime;uniform float uMo;
void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.0);
float trig=step(0.99,sin(uTime*2.4));
float g=trig*sin(w.y*40.0+uTime*22.0)*0.038*uMo;w.x+=g;vY=w.y;vGl=trig*uMo;
vec4 mv=viewMatrix*w;vV=-mv.xyz;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*mv;}`;

const HF = `uniform sampler2D uMap;uniform vec3 uC;uniform vec3 uG;uniform vec3 uR;uniform float uTime;uniform float uBust;uniform float uMo;
varying vec3 vN;varying vec3 vV;varying vec2 vUv;varying float vY;varying float vGl;
void main(){vec3 n=normalize(vN);vec3 v=normalize(vV);float f=pow(1.0-abs(dot(n,v)),2.25);
vec3 t=texture2D(uMap,vUv).rgb;float l=dot(t,vec3(0.299,0.587,0.114));float T=uTime*uMo;
float scan=0.60+0.40*sin(vY*125.0-T*3.2);float sweep=smoothstep(0.935,1.0,sin(vY*2.2-T*0.75));
float footDamp=0.45+0.55*smoothstep(-0.92,-0.52,vY);
vec3 col=uC*(0.18+l*0.92)+uC*f*1.32+uG*sweep*0.95+uR*(vGl*f*0.85);
col=min(col*footDamp,vec3(0.88,0.98,0.90));
float a=(0.15+l*0.52+f*0.78+sweep*0.38)*scan*footDamp;a*=0.95+0.05*sin(T*31.0);
a*=mix(1.0,smoothstep(-0.28,0.12,vY),uBust);gl_FragColor=vec4(col,a);}`;

const BF = `uniform vec3 uC;varying float vH;void main(){gl_FragColor=vec4(uC,pow(1.0-vH,1.75)*0.085);}`;
const BV = `varying float vH;void main(){vH=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`;

async function decodeRobotBuffer() {
  const res = await fetch("/assets/robot.bin.gz");
  if (!res.ok) throw new Error(`Mesh HTTP ${res.status}`);
  const buf = await res.arrayBuffer();
  const bytes = new Uint8Array(buf);

  const isGzipped = bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b;
  if (!isGzipped) return buf;

  if (typeof DecompressionStream === "undefined") {
    throw new Error("DecompressionStream unavailable");
  }
  return new Response(
    new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))
  ).arrayBuffer();
}

let cachedRobotMeshPromise = null;
function getRobotMesh() {
  if (!cachedRobotMeshPromise) {
    cachedRobotMeshPromise = decodeRobotBuffer().catch((err) => {
      cachedRobotMeshPromise = null;
      throw err;
    });
  }
  return cachedRobotMeshPromise;
}

export async function mountHologram({ el, full, isDead, onReady }) {
  const scene = new Scene();
  const cam = new PerspectiveCamera(30, 1, 0.1, 50);
  cam.position.set(0, full ? 0 : 0.55, full ? 4.9 : 2.7);

  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  el.appendChild(renderer.domElement);

  const still = window.matchMedia("(prefers-reduced-motion:reduce)").matches;

  const loader = new TextureLoader();
  const loadTex = (url) =>
    new Promise((resolve, reject) =>
      loader.load(url, resolve, undefined, reject)
    );

  let map;
  try {
    map = await loadTex("/assets/robot-tex.webp");
  } catch {
    map = await loadTex("/assets/robot-tex.jpg");
  }

  if (isDead()) {
    map.dispose();
    renderer.dispose();
    if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    return () => {};
  }

  map.flipY = false;
  map.anisotropy = 4;
  map.wrapS = map.wrapT = RepeatWrapping;

  const mintVec = new Vector3(0x2e / 255, 0xe6 / 255, 0xa8 / 255);
  const acidYellowVec = new Vector3(0xfc / 255, 0xee / 255, 0x0a / 255);
  const crimsonVec = new Vector3(0xff / 255, 0x2a / 255, 0x55 / 255);

  const U = {
    uTime: { value: 0 },
    uMap: { value: map },
    uC: { value: mintVec },
    uG: { value: acidYellowVec },
    uR: { value: crimsonVec },
    uBust: { value: full ? 0 : 1 },
    uMo: { value: still ? 0 : 1 },
  };

  const holo = new ShaderMaterial({
    uniforms: U,
    vertexShader: HV,
    fragmentShader: HF,
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    blending: AdditiveBlending,
  });

  const root = new Group();
  const headG = new Group();
  const extra = [];
  const geos = [];
  headG.position.set(0, 0.62, -0.03);
  root.add(headG);
  scene.add(root);

  if (full) {
    const add = (m) => {
      scene.add(m);
      extra.push(m);
    };
    const ringMat = (hex, o) =>
      new MeshBasicMaterial({
        color: hex,
        transparent: true,
        opacity: o,
        blending: AdditiveBlending,
        depthWrite: false,
      });
    [
      [0.85, 0x2ee6a8, 0.85],
      [0.6, 0xfcee0a, 0.38],
    ].forEach(([r, hex, o]) => {
      const m = new Mesh(new TorusGeometry(r, 0.012, 8, 64), ringMat(hex, o));
      m.rotation.x = Math.PI / 2;
      m.position.y = -0.945;
      add(m);
    });

    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const x = c.getContext("2d");
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(46,230,168,.75)");
    g.addColorStop(1, "rgba(46,230,168,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);

    const pool = new Mesh(
      new CircleGeometry(1.0, 48),
      new MeshBasicMaterial({
        map: new CanvasTexture(c),
        transparent: true,
        opacity: 0.32,
        blending: AdditiveBlending,
        depthWrite: false,
      })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = -0.94;
    add(pool);

    const beam = new Mesh(
      new CylinderGeometry(0.55, 0.85, 2.0, 40, 1, true),
      new ShaderMaterial({
        uniforms: { uC: { value: mintVec } },
        vertexShader: BV,
        fragmentShader: BF,
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
        blending: AdditiveBlending,
      })
    );
    beam.position.y = 0.055;
    add(beam);
  }

  const ab = await getRobotMesh();
  if (isDead()) {
    extra.forEach((o) => {
      o.geometry.dispose();
      if (o.material.map) o.material.map.dispose();
      o.material.dispose();
    });
    map.dispose();
    holo.dispose();
    renderer.dispose();
    if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    return () => {};
  }

  const f = new Float32Array(ab, 0, 6);
  const u = new Uint32Array(ab, 24, 3);
  const nv = u[0],
    ni = u[1],
    nb = u[2];
  const p4 = (n) => (n + 3) & ~3;
  const o1 = 36;
  const o2 = o1 + p4(nv * 6);
  const o3 = o2 + p4(nv * 3);
  const o4 = o3 + nv * 4;

  const q = new Int16Array(ab, o1, nv * 3);
  const qn = new Int8Array(ab, o2, nv * 3);
  const qu = new Uint16Array(ab, o3, nv * 2);
  const idx = new Uint32Array(ab, o4, ni);

  const pos = new Float32Array(nv * 3);
  const nor = new Float32Array(nv * 3);
  const uv = new Float32Array(nv * 2);

  for (let i = 0; i < nv; i++) {
    for (let k = 0; k < 3; k++) {
      pos[i * 3 + k] = f[k] + (q[i * 3 + k] / 32767) * f[3 + k];
      nor[i * 3 + k] = qn[i * 3 + k] / 127;
    }
    uv[i * 2] = qu[i * 2] / 65535;
    uv[i * 2 + 1] = qu[i * 2 + 1] / 65535;
  }

  const mk = (a, b) => {
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(pos, 3));
    g.setAttribute("normal", new BufferAttribute(nor, 3));
    g.setAttribute("uv", new BufferAttribute(uv, 2));
    g.setIndex(new BufferAttribute(idx.slice(a, b), 1));
    geos.push(g);
    return g;
  };

  root.add(new Mesh(mk(0, nb), holo));
  const hm = new Mesh(mk(nb, ni), holo);
  hm.position.set(0, -0.62, 0.03);
  headG.add(hm);

  const m = { x: 0, y: 0 };
  const cur = { hy: 0, hx: 0, by: 0 };
  const pt = { x: null, y: 0 };
  const hv = new Vector3();

  const onMove = (e) => {
    pt.x = e.clientX;
    pt.y = e.clientY;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  const resize = () => {
    const w = el.clientWidth;
    const h = el.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  };

  const ro = new ResizeObserver(resize);
  ro.observe(el);
  resize();

  let raf = 0;
  let visible = true;

  const loop = () => {
    if (isDead() || !visible) {
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(loop);
    U.uTime.value += 0.016;
    if (pt.x !== null) {
      headG.getWorldPosition(hv);
      hv.y += 0.3;
      hv.project(cam);
      const r = el.getBoundingClientRect();
      const sx = r.left + (hv.x * 0.5 + 0.5) * r.width;
      const sy = r.top + (0.5 - hv.y * 0.5) * r.height;
      m.x = Math.max(-1, Math.min(1, (pt.x - sx) / (window.innerWidth * 0.35)));
      m.y = Math.max(-1, Math.min(1, (pt.y - sy) / (window.innerHeight * 0.35)));
    }
    cur.hy += (m.x * 0.7 - cur.hy) * 0.08;
    cur.hx += (m.y * 0.35 - cur.hx) * 0.08;
    cur.by += (m.x * 0.25 - cur.by) * 0.05;
    headG.rotation.y = cur.hy;
    headG.rotation.x = cur.hx;
    root.rotation.y = cur.by;
    renderer.render(scene, cam);
  };

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible && !raf && !isDead()) loop();
    },
    { threshold: 0.02 }
  );
  io.observe(el);

  onReady();
  loop();

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onMove);
    ro.disconnect();
    io.disconnect();
    geos.forEach((g) => g.dispose());
    extra.forEach((o) => {
      o.geometry.dispose();
      if (o.material.map) o.material.map.dispose();
      o.material.dispose();
    });
    map.dispose();
    holo.dispose();
    renderer.dispose();
    if (renderer.domElement.parentNode === el) {
      el.removeChild(renderer.domElement);
    }
  };
}
