import {
  ACESFilmicToneMapping, AdditiveBlending, AmbientLight, Box3, BoxGeometry, BufferGeometry, CanvasTexture, CircleGeometry, Color,
  CylinderGeometry, DoubleSide, Group, InstancedMesh, Material, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PerspectiveCamera,
  PMREMGenerator, RingGeometry, Scene, ShaderMaterial, SpotLight, SRGBColorSpace, TorusGeometry, Vector3, WebGLRenderer
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

interface CarModel { src: string; turn?: number; }

/* soft shadow under the car */
function shadow(): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const f = g.createRadialGradient(128, 128, 10, 128, 128, 126);
  f.addColorStop(0, 'rgba(0,0,0,.95)');
  f.addColorStop(.55, 'rgba(0,0,0,.6)');
  f.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = f;
  g.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

/* soft beam of light coming out of a lamp */
function beam(colour: number, length: number): Mesh {
  const shape = new CylinderGeometry(.2, .95, length, 40, 1, true);
  shape.translate(0, -length / 2, 0);
  shape.rotateX(-Math.PI / 2);
  return new Mesh(shape, new ShaderMaterial({
    uniforms: { colour: { value: new Color(colour) }, size: { value: length } },
    vertexShader: `varying vec3 n; varying vec3 v; varying float d; uniform float size;
      void main() { vec4 p = modelViewMatrix * vec4(position, 1.); n = normalMatrix * normal; v = -p.xyz; d = position.z / size; gl_Position = projectionMatrix * p; }`,
    fragmentShader: `varying vec3 n; varying vec3 v; varying float d; uniform vec3 colour;
      void main() { float edge = pow(abs(dot(normalize(n), normalize(v))), 2.); gl_FragColor = vec4(colour, edge * pow(1. - d, 1.6) * .3); }`,
    transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending
  }));
}

/* truss with stage lamps, hangs above the car */
function lightRig(): Group {
  const rig = new Group();
  const black = new MeshStandardMaterial({ color: 0x3d344b, metalness: .6, roughness: .45, envMapIntensity: 2.2 });
  const add = (to: Group, shape: BufferGeometry, x = 0, y = 0, z = 0, material: Material = black) => {
    const m = new Mesh(shape, material);
    m.position.set(x, y, z);
    to.add(m);
    return m;
  };
  const top = 2.82, depth = -.6, half = .13, length = 9;

  const pipe = new CylinderGeometry(.028, .028, length, 10).rotateZ(Math.PI / 2);
  for (const y of [-half, half]) for (const z of [-half, half]) add(rig, pipe, 0, top + y, depth + z);
  const step = .3, count = length / step;
  const bars = new InstancedMesh(new CylinderGeometry(.013, .013, Math.hypot(step, half * 2), 6), black, count * 2);
  const spot = new Object3D();
  for (let i = 0; i < count * 2; i++) {
    const n = i % count;
    spot.position.set(-length / 2 + (n + .5) * step, top, depth + (i < count ? half : -half));
    spot.rotation.z = (n % 2 ? 1 : -1) * Math.atan(step / (half * 2));
    spot.updateMatrix();
    bars.setMatrixAt(i, spot.matrix);
  }
  rig.add(bars);

  /* where each lamp hangs, where it points and its colour */
  const lamps: [number, number, number, number][] = [
    [-2.3, -1.3, 0xc084fc, 2.2], [-1.15, -.6, 0xffffff, 2.4], [0, 0, 0xffffff, 2.6], [1.15, .6, 0xffffff, 2.4], [2.3, 1.3, 0xf472b6, 2.2]
  ];
  for (const [x, aim, colour, power] of lamps) {
    const y = top - .55;
    const yoke = new Group();
    yoke.position.set(x, y, depth);
    rig.add(yoke);
    add(yoke, new TorusGeometry(.27, .02, 8, 28, Math.PI));
    add(yoke, new CylinderGeometry(.025, .025, .16, 10), 0, .34);
    add(yoke, new BoxGeometry(.1, .1, .36), 0, .43);
    for (const side of [-.27, .27]) add(yoke, new CylinderGeometry(.045, .045, .07, 14).rotateZ(Math.PI / 2), side, 0);

    const head = new Group();
    yoke.add(head);
    add(head, new CylinderGeometry(.2, .17, .4, 32).rotateX(Math.PI / 2), 0, 0, 0);
    add(head, new CylinderGeometry(.235, .235, .1, 32).rotateX(Math.PI / 2), 0, 0, .22);
    add(head, new CylinderGeometry(.12, .16, .09, 24).rotateX(Math.PI / 2), 0, 0, -.24);
    add(head, new CircleGeometry(.195, 32), 0, 0, .275, new MeshBasicMaterial({ color: new Color(0xffffff).lerp(new Color(colour), .35), toneMapped: false }));
    const glow = beam(colour, 2.9);
    glow.position.z = .28;
    head.add(glow);
    head.lookAt(aim, .3, .65);

    const light = new SpotLight(colour, power, 0, .55, .8, 0);
    light.position.set(x, y + .3, 1.1);
    light.target.position.set(aim, .3, -.1);
    rig.add(light, light.target);
  }
  return rig;
}

export function showCar(box: HTMLElement, car: CarModel): Promise<void> {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new Scene();
  scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .4;
  scene.add(new AmbientLight(0xffffff, .3));
  const camera = new PerspectiveCamera(30, 2, .1, 60);
  camera.position.set(0, 1.9, 12);

  /* the turntable */
  const table = new Group();
  const plate = new Mesh(new CylinderGeometry(2.65, 2.75, .1, 96), new MeshStandardMaterial({ color: 0x120c1a, metalness: .3, roughness: .6 }));
  plate.position.y = -.05;
  table.add(plate);
  const flat = (mesh: Mesh, y: number) => { mesh.rotation.x = -Math.PI / 2; mesh.position.y = y; table.add(mesh); };
  flat(new Mesh(new CircleGeometry(2.6, 96), new MeshStandardMaterial({ color: 0x1d1429, roughness: 1, envMapIntensity: 0 })), .002);
  flat(new Mesh(new RingGeometry(2.52, 2.57, 128), new MeshBasicMaterial({ color: new Color(0xc084fc) })), .004);
  const dark = new Mesh(new CircleGeometry(1, 48), new MeshBasicMaterial({ map: shadow(), transparent: true, depthWrite: false }));
  dark.scale.set(2.45, 1.35, 1);
  scene.add(table);
  const rig = lightRig();
  scene.add(rig);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 1.3, 0);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.minPolarAngle = Math.PI * .43;
  controls.maxPolarAngle = Math.PI * .49;
  controls.autoRotate = !still;
  controls.autoRotateSpeed = 1.1;
  /* let phones scroll the page up and down over it */
  renderer.domElement.style.touchAction = 'pan-y';

  let wait = 0;
  controls.addEventListener('start', () => { controls.autoRotate = false; clearTimeout(wait); });
  controls.addEventListener('end', () => { if (!still) wait = window.setTimeout(() => { controls.autoRotate = true; }, 3000); });

  const fit = () => {
    const w = box.clientWidth, h = box.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    /* step back on narrow screens so the whole turntable fits */
    camera.fov = Math.max(19.5, 2 * Math.atan(2.85 / 12 / camera.aspect) * 180 / Math.PI);
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(fit).observe(box);

  /* arrow keys turn it too */
  box.tabIndex = 0;
  box.addEventListener('keydown', e => {
    const by = e.key === 'ArrowLeft' ? -.2 : e.key === 'ArrowRight' ? .2 : 0;
    if (!by) return;
    e.preventDefault();
    camera.position.sub(controls.target).applyAxisAngle(new Vector3(0, 1, 0), by).add(controls.target);
  });

  /* only draw while it's on screen */
  let seen = false;
  const draw = () => {
    controls.update();
    /* the lights stay put while the car turns */
    rig.rotation.y = controls.getAzimuthalAngle();
    renderer.render(scene, camera);
  };
  new IntersectionObserver(es => {
    seen = es[es.length - 1].isIntersecting;
    renderer.setAnimationLoop(seen ? draw : null);
  }).observe(box);

  return new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(car.src).then(file => {
    const model = file.scene;
    /* same size and place whatever the file uses */
    const pivot = new Group();
    pivot.add(model);
    pivot.rotation.y = (car.turn || 0) * Math.PI / 180;
    pivot.updateMatrixWorld(true);
    let size = new Box3().setFromObject(pivot);
    const s = 4.4 / Math.max(size.max.x - size.min.x, size.max.z - size.min.z);
    pivot.scale.setScalar(s);
    pivot.updateMatrixWorld(true);
    size = new Box3().setFromObject(pivot);
    const mid = size.getCenter(new Vector3());
    pivot.position.set(-mid.x, -size.min.y, -mid.z);
    flat(dark, .008);
    dark.rotation.z = pivot.rotation.y;
    scene.add(pivot);
    box.appendChild(renderer.domElement);
    fit();
  });
}
