/**
 * Hero scene: a Franka FR3 arm (Apache-2.0 model, see public/models/franka-fr3) moving a yellow
 * block between two pads. Loaded on demand, so three.js stays out of the main bundle.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** One pick-and-place, in seconds. The next one carries the block back. */
export const CYCLE = 9;
/** The loop starts on the pose used for the still image, so the swap to live 3D is invisible. */
export const POSTER_TIME = 5.3;

// Joint origins from franka_description/robots/fr3/kinematics.yaml: [x, y, z, roll].
const JOINTS: [number, number, number, number][] = [
  [0, 0, 0.333, 0],
  [0, 0, 0, -Math.PI / 2],
  [0, -0.316, 0, Math.PI / 2],
  [0.0825, 0, 0, Math.PI / 2],
  [-0.0825, 0.384, 0, -Math.PI / 2],
  [0, 0, 0, Math.PI / 2],
  [0.088, 0, 0, Math.PI / 2],
];
const FLANGE = 0.107;
const TOOL_CENTRE = 0.1034;

const BLOCK = 0.064;
const OPEN = 0.04;
const GRIP = BLOCK / 2;
const PAD_ANGLE = 0.9;
const PAD_RADIUS = 0.48;
const LOW = 0.036;
const HIGH = 0.24;

/** Tool position in cylindrical coordinates around the base, plus finger half-opening. */
interface Pose { t: number; angle: number; radius: number; height: number; grip: number }

function keyframes(from: number, to: number): Pose[] {
  const home = { angle: 0, radius: 0.4, height: 0.46, grip: OPEN };
  const at = (angle: number, height: number, grip: number) => ({ angle, radius: PAD_RADIUS, height, grip });
  return [
    { t: 0, ...home },
    { t: 1.1, ...home, height: 0.475 },
    { t: 2.5, ...at(from, HIGH, OPEN) },
    { t: 3.3, ...at(from, LOW, OPEN) },
    { t: 3.8, ...at(from, LOW, GRIP) },
    { t: 4.5, ...at(from, HIGH, GRIP) },
    { t: 6.1, ...at(to, HIGH, GRIP) },
    { t: 6.9, ...at(to, LOW, GRIP) },
    { t: 7.4, ...at(to, LOW, OPEN) },
    { t: 8.0, ...at(to, HIGH, OPEN) },
    { t: CYCLE, ...home },
  ];
}

const PICKED = 3.8;
const RELEASED = 6.95;
const ease = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);

function poseAt(frames: Pose[], t: number): Pose {
  const i = Math.max(1, frames.findIndex((f) => f.t >= t));
  const a = frames[i - 1];
  const b = frames[i];
  const k = ease(THREE.MathUtils.clamp((t - a.t) / (b.t - a.t), 0, 1));
  const mix = (key: 'angle' | 'radius' | 'height' | 'grip') => a[key] + (b[key] - a[key]) * k;
  return { t, angle: mix('angle'), radius: mix('radius'), height: mix('height'), grip: mix('grip') };
}

function creased(root: THREE.Object3D) {
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    // Positions arrive quantised and without normals. toCreasedNormals hashes to 0.01 units,
    // so work at a larger scale and scale back.
    const source = o.geometry as THREE.BufferGeometry;
    const attr = source.getAttribute('position');
    const positions = new Float32Array(attr.count * 3);
    for (let i = 0; i < attr.count; i++) {
      positions.set([attr.getX(i) * 1000, attr.getY(i) * 1000, attr.getZ(i) * 1000], i * 3);
    }
    const wide = new THREE.BufferGeometry();
    wide.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    wide.setIndex(source.getIndex());
    const result = toCreasedNormals(wide, THREE.MathUtils.degToRad(38));
    result.scale(0.001, 0.001, 0.001);
    o.geometry = result;
    o.castShadow = true;
    o.receiveShadow = true;
    source.dispose();
    wide.dispose();
  });
}

function radialShadow() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d')!;
  const fill = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  fill.addColorStop(0, 'rgba(0,0,0,0.75)');
  fill.addColorStop(0.55, 'rgba(0,0,0,0.35)');
  fill.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = fill;
  g.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

export interface RobotScene {
  /** Draws the frame for a given time, in seconds. */
  renderAt(time: number): void;
  setRunning(running: boolean): void;
  /** Horizontal cursor position, from -1 (left edge of the window) to 1. */
  setPointer(x: number): void;
  resize(width: number, height: number): void;
  dispose(): void;
}

export async function createRobotScene(
  canvas: HTMLCanvasElement,
  { modelUrl, onTooSlow }: { modelUrl: string; onTooSlow?: () => void },
): Promise<RobotScene> {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(modelUrl);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  // Studio lighting: soft room reflections, a shadowing key light and a warm rim.
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;
  scene.environmentIntensity = 0.55;

  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(1.4, 2.6, -0.6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 6;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.012;
  Object.assign(key.shadow.camera, { left: -1, right: 1, top: 1, bottom: -1, near: 0.5, far: 6 });
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffc502, 1.6);
  rim.position.set(-2, 1.2, 1.6);
  scene.add(rim);

  // Everything that turns towards the cursor together.
  const stage = new THREE.Group();
  scene.add(stage);

  // A flat disc plus a shadow catcher, so the warm rim light cannot tint the floor.
  const disc = (material: THREE.Material, height: number) => {
    const mesh = new THREE.Mesh(new THREE.CircleGeometry(0.68, 96), material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = height;
    stage.add(mesh);
    return mesh;
  };
  disc(new THREE.MeshBasicMaterial({ color: 0x161b24, toneMapped: false }), -0.002);
  disc(new THREE.ShadowMaterial({ opacity: 0.45 }), -0.001).receiveShadow = true;

  const ring = (inner: number, outer: number, opacity: number) => {
    const mesh = new THREE.Mesh(
      new THREE.RingGeometry(inner, outer, 96),
      new THREE.MeshBasicMaterial({ color: 0xffc502, transparent: true, opacity, toneMapped: false }),
    );
    mesh.rotation.x = -Math.PI / 2;
    return mesh;
  };
  stage.add(ring(0.676, 0.68, 0.45));
  for (const angle of [PAD_ANGLE, -PAD_ANGLE]) {
    const pad = ring(0.062, 0.069, 0.7);
    pad.position.set(Math.cos(angle) * PAD_RADIUS, 0.001, -Math.sin(angle) * PAD_RADIUS);
    stage.add(pad);
  }

  const contact = new THREE.Mesh(
    new THREE.PlaneGeometry(0.55, 0.55),
    new THREE.MeshBasicMaterial({ map: radialShadow(), transparent: true, depthWrite: false }),
  );
  contact.rotation.x = -Math.PI / 2;
  contact.position.y = 0.002;
  stage.add(contact);

  // Robot. The model and Franka's joint frames are Z-up.
  const part = (name: string) => {
    const found = gltf.scene.getObjectByName(name);
    if (!found) throw new Error(`Robot model is missing ${name}`);
    return found;
  };
  creased(gltf.scene);
  const links = Array.from({ length: 8 }, (_, i) => part(`link${i}`));
  const hand = part('hand');
  const finger = part('finger');

  const base = new THREE.Group();
  base.rotation.x = -Math.PI / 2;
  stage.add(base);
  base.add(links[0]);
  const joints: THREE.Group[] = [];
  let parent: THREE.Object3D = base;
  JOINTS.forEach(([x, y, z, roll], i) => {
    const frame = new THREE.Group();
    frame.position.set(x, y, z);
    frame.rotation.x = roll;
    const motor = new THREE.Group();
    frame.add(motor);
    motor.add(links[i + 1]);
    parent.add(frame);
    joints.push(motor);
    parent = motor;
  });

  const wrist = new THREE.Group();
  wrist.position.z = FLANGE;
  wrist.rotation.z = -Math.PI / 4;
  parent.add(wrist);
  wrist.add(hand);
  const fingers = [0, Math.PI].map((turn) => {
    const holder = new THREE.Group();
    holder.position.z = 0.0584;
    holder.rotation.z = turn;
    holder.add(finger.clone());
    wrist.add(holder);
    return holder;
  });
  const tool = new THREE.Object3D();
  tool.position.z = TOOL_CENTRE;
  wrist.add(tool);

  const block = new THREE.Mesh(
    new THREE.BoxGeometry(BLOCK, BLOCK, BLOCK),
    new THREE.MeshStandardMaterial({ color: 0xffc502, roughness: 0.42, metalness: 0.05 }),
  );
  block.castShadow = true;
  block.receiveShadow = true;
  stage.add(block);

  // Inverse kinematics. With joints 3 and 5 held at zero the arm moves in one vertical plane,
  // and q6 = q2 - q4 keeps the gripper pointing straight down. That leaves q2 and q4.
  let q2 = 0.2;
  let q4 = -2.2;
  const probe = new THREE.Vector3();
  const setArm = (angle: number) => {
    const q = [angle, q2, 0, q4, 0, q2 - q4, Math.PI / 4];
    joints.forEach((joint, i) => (joint.rotation.z = q[i]));
  };
  const toolInBase = () => {
    stage.updateMatrixWorld(true);
    return base.worldToLocal(tool.getWorldPosition(probe));
  };
  const reach = (angle: number, radius: number, height: number) => {
    for (let step = 0; step < 6; step++) {
      setArm(angle);
      const p = toolInBase();
      const r = Math.hypot(p.x, p.y);
      const er = radius - r;
      const ez = height - p.z;
      if (Math.abs(er) + Math.abs(ez) < 1e-4) return;
      const h = 1e-3;
      q2 += h;
      setArm(angle);
      const a = toolInBase();
      const j11 = (Math.hypot(a.x, a.y) - r) / h;
      const j21 = (a.z - (height - ez)) / h;
      q2 -= h;
      q4 += h;
      setArm(angle);
      const b = toolInBase();
      const j12 = (Math.hypot(b.x, b.y) - r) / h;
      const j22 = (b.z - (height - ez)) / h;
      q4 -= h;
      const det = j11 * j22 - j12 * j21;
      if (Math.abs(det) < 1e-9) return;
      q2 = THREE.MathUtils.clamp(q2 + (er * j22 - ez * j12) / det, -1.7, 1.7);
      q4 = THREE.MathUtils.clamp(q4 + (ez * j11 - er * j21) / det, -3.0, -0.2);
    }
    setArm(angle);
  };

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
  const target = new THREE.Vector3(0.02, 0.31, 0);
  const view = new THREE.Vector3(0.76, 0.42, -0.62).normalize();
  const resize = (width: number, height: number) => {
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Fit a 1.5 m square around the workspace whatever the aspect ratio.
    const distance = 0.74 / Math.tan(THREE.MathUtils.degToRad(15)) / Math.min(1, camera.aspect);
    camera.position.copy(target).addScaledVector(view, distance);
    camera.lookAt(target);
    camera.updateProjectionMatrix();
  };

  let pointer = 0;
  let turn = 0;
  const draw = (time: number) => {
    const cycle = Math.floor(time / CYCLE);
    const t = time - cycle * CYCLE;
    const from = cycle % 2 === 0 ? PAD_ANGLE : -PAD_ANGLE;
    const pose = poseAt(keyframes(from, -from), t);
    stage.rotation.y = turn;
    reach(pose.angle, pose.radius, pose.height);
    fingers.forEach((f, i) => f.position.set(0, i === 0 ? pose.grip : -pose.grip, 0.0584));

    if (t >= PICKED && t < RELEASED) {
      const p = toolInBase();
      block.position.set(p.x, p.z, -p.y);
      block.rotation.y = pose.angle;
    } else {
      const angle = t < PICKED ? from : -from;
      block.position.set(Math.cos(angle) * PAD_RADIUS, BLOCK / 2, -Math.sin(angle) * PAD_RADIUS);
      block.rotation.y = angle;
    }
    renderer.render(scene, camera);
  };

  let running = false;
  let frame = 0;
  let time = POSTER_TIME;
  let last = 0;
  let measured = 0;
  let slow = 0;
  const loop = (now: number) => {
    const delta = last ? Math.min((now - last) / 1000, 0.1) : 0;
    last = now;
    // A device that cannot hold about 20 fps gets the still image instead.
    if (measured < 90 && delta) {
      measured++;
      if (delta > 0.05) slow++;
      if (measured === 90 && slow > 60) return onTooSlow?.();
    }
    time += delta;
    turn += (pointer * 0.14 - turn) * Math.min(1, delta * 3);
    draw(time);
    if (running) frame = requestAnimationFrame(loop);
  };

  return {
    renderAt: draw,
    setRunning(next) {
      if (next === running) return;
      running = next;
      cancelAnimationFrame(frame);
      last = 0;
      if (running) frame = requestAnimationFrame(loop);
    },
    setPointer: (x) => (pointer = x),
    resize,
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
      });
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
