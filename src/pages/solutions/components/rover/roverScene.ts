/**
 * Rover assembly, driven by a number from 0 (parts apart) to 1 (assembled). The meshes are
 * derived from an Apache-2.0 model, see public/models/turtlebot3. Loaded on demand.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

interface Entry { name: string; vertices: number; indices: number; wide: boolean; v: number; i: number }

/** When each group travels (start, end) and where it comes from, in centimetres (Z up). */
const MOVES: Record<string, { from: number; to: number; offset: [number, number, number]; colour: number; rough: number; metal: number }> = {
  chassis: { from: -0.18, to: 0.2, offset: [0, 0, -9], colour: 0x565f6e, rough: 0.45, metal: 0.55 },
  driveLeft: { from: 0.24, to: 0.42, offset: [0, 11, 0], colour: 0x2a2f39, rough: 0.5, metal: 0.4 },
  driveRight: { from: 0.24, to: 0.42, offset: [0, -11, 0], colour: 0x2a2f39, rough: 0.5, metal: 0.4 },
  tyresLeft: { from: 0.32, to: 0.5, offset: [0, 13, 0], colour: 0x1c1f25, rough: 0.85, metal: 0.05 },
  tyresRight: { from: 0.32, to: 0.5, offset: [0, -13, 0], colour: 0x1c1f25, rough: 0.85, metal: 0.05 },
  boardPlates: { from: 0.52, to: 0.72, offset: [17, 0, 3], colour: 0xffc502, rough: 0.5, metal: 0.15 },
  boards: { from: 0.52, to: 0.72, offset: [17, 0, 3], colour: 0xb8bdc7, rough: 0.35, metal: 0.75 },
  sensors: { from: 0.76, to: 0.95, offset: [0, 0, 11], colour: 0x3a414d, rough: 0.3, metal: 0.6 },
};

const ease = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);

async function loadGroups(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Rover model: ${response.status}`);
  const buffer = await response.arrayBuffer();
  const headLength = new DataView(buffer).getUint32(0, true);
  const head: Entry[] = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, headLength)));
  const start = 4 + headLength;
  return head.map((entry) => {
    const quantised = new Int16Array(buffer, start + entry.v, entry.vertices * 3);
    // 0.01 mm steps to centimetres.
    const positions = Float32Array.from(quantised, (n) => n / 1000);
    const Index = entry.wide ? Uint32Array : Uint16Array;
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setIndex(new THREE.BufferAttribute(new Index(buffer, start + entry.i, entry.indices), 1));
    const creased = toCreasedNormals(geometry, THREE.MathUtils.degToRad(38));
    geometry.dispose();
    return { name: entry.name, geometry: creased };
  });
}

export interface RoverScene {
  setProgress(progress: number): void;
  resize(width: number, height: number): void;
  dispose(): void;
}

export async function createRoverScene(canvas: HTMLCanvasElement, modelUrl: string): Promise<RoverScene> {
  const groups = await loadGroups(modelUrl);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;
  scene.environmentIntensity = 0.9;

  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(18, 34, 14);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 6;
  key.shadow.bias = -0.0005;
  Object.assign(key.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 5, far: 80 });
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffc502, 0.7);
  rim.position.set(-24, 14, -18);
  scene.add(rim);

  const floor = new THREE.Mesh(new THREE.CircleGeometry(11.5, 96), new THREE.ShadowMaterial({ opacity: 0.4 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1;
  floor.receiveShadow = true;
  scene.add(floor);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(11.4, 11.5, 96),
    new THREE.MeshBasicMaterial({ color: 0xffc502, transparent: true, opacity: 0.4, toneMapped: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = -1;
  scene.add(ring);

  // The model is Z-up with its front along +X.
  const rover = new THREE.Group();
  rover.rotation.x = -Math.PI / 2;
  const turn = new THREE.Group();
  turn.add(rover);
  scene.add(turn);

  const parts = groups.map(({ name, geometry }) => {
    const move = MOVES[name];
    const material = new THREE.MeshStandardMaterial({
      color: move.colour, roughness: move.rough, metalness: move.metal, transparent: true,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    rover.add(mesh);
    return { mesh, material, move };
  });

  const camera = new THREE.PerspectiveCamera(26, 4 / 3, 1, 300);
  const target = new THREE.Vector3(0, 8.5, 0);
  const view = new THREE.Vector3(0.72, 0.46, 0.62).normalize();

  let progress = 0;
  const draw = () => {
    for (const { mesh, material, move } of parts) {
      const k = THREE.MathUtils.clamp((progress - move.from) / (move.to - move.from), 0, 1);
      const away = 1 - ease(k);
      mesh.position.set(move.offset[0] * away, move.offset[1] * away, move.offset[2] * away);
      material.opacity = Math.min(1, k * 2.5);
      material.depthWrite = material.opacity > 0.5;
      mesh.visible = material.opacity > 0.01;
    }
    // A quarter of a turn over the whole assembly, so every side is seen.
    turn.rotation.y = -0.7 + progress * 0.9;
    renderer.render(scene, camera);
  };

  return {
    setProgress(next) {
      progress = next;
      draw();
    },
    resize(width, height) {
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const distance = 16 / Math.tan(THREE.MathUtils.degToRad(13)) / Math.min(1.2, camera.aspect);
      camera.position.copy(target).addScaledVector(view, distance);
      camera.lookAt(target);
      camera.updateProjectionMatrix();
      draw();
    },
    dispose() {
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
