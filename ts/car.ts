import {
  ACESFilmicToneMapping, AmbientLight, Box3, CanvasTexture, CircleGeometry, Color, CylinderGeometry, DirectionalLight, Group, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, PMREMGenerator, RingGeometry, Scene, SRGBColorSpace, Vector3, WebGLRenderer
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

interface CarModel { src: string; turn?: number; shade?: number; }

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

export function showCar(box: HTMLElement, car: CarModel): Promise<void> {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new Scene();
  scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .75;
  scene.add(new AmbientLight(0xffffff, .25));
  const light = (colour: number, power: number, x: number, y: number, z: number) => {
    const l = new DirectionalLight(colour, power);
    l.position.set(x, y, z);
    scene.add(l);
  };
  light(0xffffff, 1.6, 3, 6, 5);
  light(0xc084fc, 1.7, -6, 3, -4);
  light(0xf472b6, 1.4, 6, 2, -5);

  const camera = new PerspectiveCamera(30, 2, .1, 60);
  camera.position.set(0, 1.55, 8.4);

  /* the turntable */
  const table = new Group();
  const plate = new Mesh(new CylinderGeometry(2.65, 2.75, .1, 96), new MeshStandardMaterial({ color: 0x120c1a, metalness: .3, roughness: .6 }));
  plate.position.y = -.05;
  table.add(plate);
  const flat = (mesh: Mesh, y: number) => { mesh.rotation.x = -Math.PI / 2; mesh.position.y = y; table.add(mesh); };
  flat(new Mesh(new CircleGeometry(2.6, 96), new MeshBasicMaterial({ color: 0x1d1429 })), .002);
  flat(new Mesh(new RingGeometry(2.52, 2.57, 128), new MeshBasicMaterial({ color: new Color(0xc084fc) })), .004);
  const dark = new Mesh(new CircleGeometry(1, 48), new MeshBasicMaterial({ map: shadow(), transparent: true, depthWrite: false }));
  dark.scale.set(2.45, 1.35, 1);
  scene.add(table);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, .62, 0);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.minPolarAngle = Math.PI * .28;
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
    camera.fov = Math.min(55, Math.max(20, 2 * Math.atan(2.85 / 8.4 / camera.aspect) * 180 / Math.PI));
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
  const draw = () => { controls.update(); renderer.render(scene, camera); };
  new IntersectionObserver(es => {
    seen = es[es.length - 1].isIntersecting;
    renderer.setAnimationLoop(seen ? draw : null);
  }).observe(box);

  return new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(car.src).then(file => {
    const model = file.scene;
    /* darken the paint to gunmetal */
    model.traverse(o => {
      if (o instanceof Mesh && o.material instanceof MeshStandardMaterial) o.material.color.setScalar(car.shade || 1);
    });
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
