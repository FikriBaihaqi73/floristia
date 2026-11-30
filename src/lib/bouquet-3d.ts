import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { WRAPS, RIBBONS, type BouquetState } from './bouquet';

interface Slot3D {
  x: number;
  y: number;
  z: number;
  rx: number;
  rz: number;
  scale: number;
}

const FLOWER_SLOTS_3D: Slot3D[] = (() => {
  const slots: Slot3D[] = [];
  // 1: Center peak
  slots.push({ x: 0, y: 1.62, z: 0.02, rx: 0.08, rz: 0, scale: 1.08 });

  // 2-7: Inner ring (6 flowers)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.25;
    const r = 0.44;
    slots.push({
      x: Math.cos(a) * r,
      y: 1.44 + (i % 2) * 0.05,
      z: Math.sin(a) * r,
      rx: Math.sin(a) * 0.38,
      rz: -Math.cos(a) * 0.38,
      scale: 0.98,
    });
  }

  // 8-19: Outer ring (12 flowers)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r = 0.84;
    slots.push({
      x: Math.cos(a) * r,
      y: 1.15 + (i % 2) * 0.07,
      z: Math.sin(a) * r,
      rx: Math.sin(a) * 0.62,
      rz: -Math.cos(a) * 0.62,
      scale: 0.92,
    });
  }

  return slots;
})();

function createPetalGeometry(width = 0.28, height = 0.38, cup = 0.08): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(-width * 0.7, height * 0.25, -width * 0.6, height * 0.85, 0, height);
  shape.bezierCurveTo(width * 0.6, height * 0.85, width * 0.7, height * 0.25, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 10);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const ny = y / height;
    // Cupping along X and gentle outward curl near top
    const z = -cup * Math.sin(ny * Math.PI) + (x * x) * 1.4 + Math.pow(ny, 3) * 0.05;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function createRose(colorHex: string, darkHex: string): THREE.Group {
  const group = new THREE.Group();
  const outerMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.55,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  const innerMat = new THREE.MeshStandardMaterial({
    color: darkHex,
    roughness: 0.45,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });

  // Inner tight bud
  const bud = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), innerMat);
  bud.scale.set(1, 1.3, 1);
  bud.position.y = 0.12;
  group.add(bud);

  const petalGeo = createPetalGeometry(0.24, 0.34, 0.09);

  // 3 concentric layers of petals
  const layers = [
    { count: 5, radius: 0.07, tilt: 0.32, scale: 0.72, y: 0.04, mat: innerMat },
    { count: 7, radius: 0.13, tilt: 0.58, scale: 0.92, y: 0.02, mat: outerMat },
    { count: 9, radius: 0.18, tilt: 0.88, scale: 1.08, y: 0.0, mat: outerMat },
  ];

  layers.forEach((layer, lIdx) => {
    for (let i = 0; i < layer.count; i++) {
      const angle = (i / layer.count) * Math.PI * 2 + lIdx * 0.45;
      const petal = new THREE.Mesh(petalGeo, layer.mat);
      petal.scale.setScalar(layer.scale);
      petal.position.set(
        Math.cos(angle) * layer.radius,
        layer.y,
        Math.sin(angle) * layer.radius
      );
      petal.rotation.order = 'YXZ';
      petal.rotation.y = -angle + Math.PI / 2;
      petal.rotation.x = layer.tilt;
      petal.castShadow = true;
      group.add(petal);
    }
  });

  // Calyx base
  const calyxMat = new THREE.MeshStandardMaterial({ color: '#3f6212', roughness: 0.7 });
  const calyx = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.16, 6), calyxMat);
  calyx.rotation.x = Math.PI;
  calyx.position.y = -0.05;
  group.add(calyx);

  return group;
}

function createTulip(): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: '#facc15',
    roughness: 0.4,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  const petalGeo = createPetalGeometry(0.26, 0.46, 0.12);

  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const isInner = i % 2 === 0;
    const petal = new THREE.Mesh(petalGeo, mat);
    const r = isInner ? 0.08 : 0.11;
    petal.position.set(Math.cos(angle) * r, 0, Math.sin(angle) * r);
    petal.rotation.order = 'YXZ';
    petal.rotation.y = -angle + Math.PI / 2;
    petal.rotation.x = isInner ? 0.22 : 0.34;
    petal.castShadow = true;
    group.add(petal);
  }
  return group;
}

function createSunflower(): THREE.Group {
  const group = new THREE.Group();
  const centerMat = new THREE.MeshStandardMaterial({ color: '#451a03', roughness: 0.9 });
  const disc = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 12), centerMat);
  disc.scale.set(1, 0.45, 1);
  disc.position.y = 0.04;
  group.add(disc);

  const ringMat = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.85 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 8, 20), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.04;
  group.add(ring);

  const petalMat = new THREE.MeshStandardMaterial({
    color: '#f59e0b',
    roughness: 0.5,
    side: THREE.DoubleSide,
  });
  const petalGeo = createPetalGeometry(0.11, 0.32, 0.03);

  for (let ringIdx = 0; ringIdx < 2; ringIdx++) {
    const count = 14;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + ringIdx * 0.22;
      const petal = new THREE.Mesh(petalGeo, petalMat);
      petal.position.set(Math.cos(angle) * 0.17, 0.02 + ringIdx * 0.015, Math.sin(angle) * 0.17);
      petal.rotation.order = 'YXZ';
      petal.rotation.y = -angle + Math.PI / 2;
      petal.rotation.x = 1.25 + ringIdx * 0.15;
      petal.castShadow = true;
      group.add(petal);
    }
  }
  return group;
}

function createLily(): THREE.Group {
  const group = new THREE.Group();
  const petalMat = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    roughness: 0.35,
    side: THREE.DoubleSide,
  });
  const petalGeo = createPetalGeometry(0.19, 0.5, 0.07);

  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const petal = new THREE.Mesh(petalGeo, petalMat);
    petal.position.set(Math.cos(angle) * 0.05, 0, Math.sin(angle) * 0.05);
    petal.rotation.order = 'YXZ';
    petal.rotation.y = -angle + Math.PI / 2;
    petal.rotation.x = i % 2 === 0 ? 0.75 : 0.95;
    petal.castShadow = true;
    group.add(petal);
  }

  // Stamens
  const stamenMat = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.5 });
  const stemMat = new THREE.MeshStandardMaterial({ color: '#fde047', roughness: 0.6 });
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const fil = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.24, 6), stemMat);
    fil.position.set(Math.cos(angle) * 0.05, 0.12, Math.sin(angle) * 0.05);
    fil.rotation.z = -Math.cos(angle) * 0.25;
    fil.rotation.x = Math.sin(angle) * 0.25;
    group.add(fil);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), stamenMat);
    tip.position.set(Math.cos(angle) * 0.08, 0.24, Math.sin(angle) * 0.08);
    group.add(tip);
  }
  return group;
}

function createLavender(): THREE.Group {
  const group = new THREE.Group();
  const stemMat = new THREE.MeshStandardMaterial({ color: '#65a30d', roughness: 0.7 });
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.022, 0.55, 8), stemMat);
  stalk.position.y = 0.25;
  group.add(stalk);

  const budMat1 = new THREE.MeshStandardMaterial({ color: '#a855f7', roughness: 0.6 });
  const budMat2 = new THREE.MeshStandardMaterial({ color: '#7e22ce', roughness: 0.6 });

  for (let tier = 0; tier < 7; tier++) {
    const y = 0.12 + tier * 0.065;
    const count = tier > 4 ? 4 : 5;
    const radius = 0.045 * (1 - tier * 0.08);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + tier * 0.5;
      const bud = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 8, 8),
        (tier + i) % 2 === 0 ? budMat1 : budMat2
      );
      bud.scale.set(0.8, 1.35, 0.8);
      bud.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      group.add(bud);
    }
  }
  return group;
}

function createDaisy(): THREE.Group {
  const group = new THREE.Group();
  const centerMat = new THREE.MeshStandardMaterial({ color: '#fbbf24', roughness: 0.75 });
  const center = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), centerMat);
  center.scale.set(1, 0.5, 1);
  center.position.y = 0.03;
  group.add(center);

  const petalMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.4,
    side: THREE.DoubleSide,
  });
  const petalGeo = createPetalGeometry(0.08, 0.28, 0.02);

  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    const petal = new THREE.Mesh(petalGeo, petalMat);
    petal.position.set(Math.cos(angle) * 0.11, 0.02, Math.sin(angle) * 0.11);
    petal.rotation.order = 'YXZ';
    petal.rotation.y = -angle + Math.PI / 2;
    petal.rotation.x = 1.35;
    petal.castShadow = true;
    group.add(petal);
  }
  return group;
}

function createBabysBreath(): THREE.Group {
  const group = new THREE.Group();
  const twigMat = new THREE.MeshStandardMaterial({ color: '#84cc16', roughness: 0.7 });
  const bloomMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.5 });

  const offsets = [
    [0, 0.22, 0],
    [-0.14, 0.18, 0.08],
    [0.14, 0.16, -0.06],
    [-0.08, 0.28, -0.1],
    [0.1, 0.26, 0.11],
    [0, 0.12, 0.14],
    [-0.12, 0.1, -0.08],
  ];

  offsets.forEach(([ox, oy, oz]) => {
    const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.008, 0.22, 5), twigMat);
    twig.position.set(ox * 0.5, oy * 0.5, oz * 0.5);
    twig.lookAt(ox, oy, oz);
    twig.rotateX(Math.PI / 2);
    group.add(twig);

    const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), bloomMat);
    bloom.position.set(ox, oy, oz);
    group.add(bloom);
  });

  return group;
}

function createFlowerMesh(id: string): THREE.Group {
  switch (id) {
    case 'rose-red':
      return createRose('#e11d48', '#881337');
    case 'rose-pink':
      return createRose('#f472b6', '#be185d');
    case 'tulip-yellow':
      return createTulip();
    case 'sunflower':
      return createSunflower();
    case 'lily-white':
      return createLily();
    case 'lavender':
      return createLavender();
    case 'daisy':
      return createDaisy();
    case 'babys-breath':
    default:
      return createBabysBreath();
  }
}

export class Bouquet3DViewer {
  private container: HTMLElement;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private controls: OrbitControls;
  private bouquetGroup: THREE.Group;
  private animId = 0;
  private resizeObserver: ResizeObserver;

  constructor(container: HTMLElement) {
    this.container = container;
    this.scene = new THREE.Scene();

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 360;

    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    this.camera.position.set(0, 1.5, 4.4);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);

    // Lighting
    const hemi = new THREE.HemisphereLight('#fffbf5', '#d6c3b8', 1.15);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#ffffff', 1.35);
    keyLight.position.set(3, 5, 4);
    keyLight.castShadow = true;
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#ffe4e6', 0.65);
    rimLight.position.set(-3, 2, -3);
    this.scene.add(rimLight);

    // Controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.target.set(0, 0.55, 0);
    this.controls.minDistance = 2.6;
    this.controls.maxDistance = 6.8;
    this.controls.maxPolarAngle = Math.PI * 0.68;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.9;

    this.bouquetGroup = new THREE.Group();
    this.scene.add(this.bouquetGroup);

    this.resizeObserver = new ResizeObserver(() => this.onResize());
    this.resizeObserver.observe(container);

    this.animate();
  }

  private onResize() {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  private animate = () => {
    this.animId = requestAnimationFrame(this.animate);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  public update(state: BouquetState) {
    // Clear previous meshes
    while (this.bouquetGroup.children.length > 0) {
      this.bouquetGroup.remove(this.bouquetGroup.children[0]);
    }

    const wrap = WRAPS.find((w) => w.id === state.wrap) || WRAPS[0];
    const ribbon = RIBBONS.find((r) => r.id === state.ribbon) || RIBBONS[0];

    // 1. Korean-Style Multi-Layer Florist Wrapping Paper
    const wrapMat = new THREE.MeshStandardMaterial({
      color: wrap.mainColor,
      roughness: 0.72,
      side: THREE.DoubleSide,
    });
    const innerWrapMat = new THREE.MeshStandardMaterial({
      color: wrap.innerColor,
      roughness: 0.8,
      side: THREE.DoubleSide,
    });

    // Helper for a crisp, slightly curved florist paper sheet
    const createPaperSheet = (w: number, h: number, curve = 0.14) => {
      const shape = new THREE.Shape();
      shape.moveTo(-w * 0.28, 0);
      shape.lineTo(-w * 0.5, h * 0.82);
      shape.quadraticCurveTo(0, h * 1.05, w * 0.5, h * 0.82);
      shape.lineTo(w * 0.28, 0);
      shape.closePath();

      const geo = new THREE.ShapeGeometry(shape, 12);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = -curve * (x * x) + Math.sin((y / h) * Math.PI) * 0.06;
        pos.setZ(i, z);
      }
      geo.computeVertexNormals();
      return geo;
    };

    // Fan of 5 tall back/side sheets behind the flowers
    const backSheetGeo = createPaperSheet(1.35, 2.35, 0.18);
    const fanAngles = [-0.55, -0.28, 0, 0.28, 0.55];
    fanAngles.forEach((ang, idx) => {
      const sheet = new THREE.Mesh(backSheetGeo, idx % 2 === 0 ? wrapMat : innerWrapMat);
      sheet.position.set(Math.sin(ang) * 0.22, -0.15, -0.32 - Math.abs(ang) * 0.15);
      sheet.rotation.z = -ang;
      sheet.rotation.x = -0.14;
      this.bouquetGroup.add(sheet);
    });

    // Two diagonal overlapping front/side folds
    const frontFoldGeo = createPaperSheet(1.15, 1.55, 0.25);
    const leftFold = new THREE.Mesh(frontFoldGeo, innerWrapMat);
    leftFold.position.set(-0.22, -0.18, 0.22);
    leftFold.rotation.set(0.28, 0.42, 0.35);
    this.bouquetGroup.add(leftFold);

    const rightFold = new THREE.Mesh(frontFoldGeo, wrapMat);
    rightFold.position.set(0.22, -0.18, 0.25);
    rightFold.rotation.set(0.28, -0.42, -0.35);
    this.bouquetGroup.add(rightFold);

    // Flared lower skirt below the ribbon waist (hourglass silhouette)
    const skirtGeo = new THREE.CylinderGeometry(0.32, 0.78, 0.85, 24, 1, true);
    const skirt = new THREE.Mesh(skirtGeo, wrapMat);
    skirt.position.y = -0.58;
    this.bouquetGroup.add(skirt);

    const innerSkirt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.72, 0.82, 24, 1, true),
      innerWrapMat
    );
    innerSkirt.position.y = -0.59;
    this.bouquetGroup.add(innerSkirt);

    // 2. Ribbon Band & Bow
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: ribbon.color,
      roughness: 0.35,
      metalness: 0.15,
    });
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.36, 0.14, 24), ribbonMat);
    band.position.y = -0.2;
    this.bouquetGroup.add(band);

    // Bow loops
    const bowGroup = new THREE.Group();
    bowGroup.position.set(0, -0.2, 0.4);
    const loopGeo = new THREE.TorusGeometry(0.14, 0.045, 10, 20);
    const leftLoop = new THREE.Mesh(loopGeo, ribbonMat);
    leftLoop.position.set(-0.14, 0.03, 0);
    leftLoop.rotation.z = 0.35;
    leftLoop.scale.set(1.2, 0.75, 0.6);
    bowGroup.add(leftLoop);

    const rightLoop = new THREE.Mesh(loopGeo, ribbonMat);
    rightLoop.position.set(0.14, 0.03, 0);
    rightLoop.rotation.z = -0.35;
    rightLoop.scale.set(1.2, 0.75, 0.6);
    bowGroup.add(rightLoop);

    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), ribbonMat);
    bowGroup.add(knot);

    // Flowing ribbon tails
    const tailGeo = new THREE.PlaneGeometry(0.09, 0.72, 4, 8);
    const tailPos = tailGeo.attributes.position;
    for (let i = 0; i < tailPos.count; i++) {
      const y = tailPos.getY(i);
      tailPos.setZ(i, Math.sin(y * 5) * 0.04);
    }
    tailGeo.computeVertexNormals();

    const leftTail = new THREE.Mesh(tailGeo, ribbonMat);
    leftTail.position.set(-0.11, -0.36, 0.04);
    leftTail.rotation.z = -0.18;
    bowGroup.add(leftTail);

    const rightTail = new THREE.Mesh(tailGeo, ribbonMat);
    rightTail.position.set(0.11, -0.38, 0.04);
    rightTail.rotation.z = 0.18;
    bowGroup.add(rightTail);

    this.bouquetGroup.add(bowGroup);

    // 3. Lush Eucalyptus Greenery Leaves (16 leaves around collar)
    const leafMat = new THREE.MeshStandardMaterial({
      color: '#4d7c0f',
      roughness: 0.65,
      side: THREE.DoubleSide,
    });
    const leafGeo = createPetalGeometry(0.18, 0.48, 0.05);
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      leaf.position.set(Math.cos(angle) * 0.92, 0.98 + (i % 2) * 0.08, Math.sin(angle) * 0.88);
      leaf.rotation.order = 'YXZ';
      leaf.rotation.y = -angle + Math.PI / 2;
      leaf.rotation.x = 0.78;
      this.bouquetGroup.add(leaf);
    }

    // 4. Stems & Flowers (up to 19)
    const stemMat = new THREE.MeshStandardMaterial({ color: '#3f6212', roughness: 0.75 });
    const flowers = state.flowers.slice(0, 19);

    flowers.forEach((flowerId, idx) => {
      const slot = FLOWER_SLOTS_3D[idx];
      if (!slot) return;

      // Stem from base (0, 0.1, 0) to flower position
      const start = new THREE.Vector3(0, 0.1, 0);
      const end = new THREE.Vector3(slot.x, slot.y, slot.z);
      const dist = start.distanceTo(end);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, dist, 8), stemMat);
      stem.position.copy(start).lerp(end, 0.5);
      stem.lookAt(end);
      stem.rotateX(Math.PI / 2);
      this.bouquetGroup.add(stem);

      // Flower head
      const flowerHead = createFlowerMesh(flowerId);
      flowerHead.position.set(slot.x, slot.y, slot.z);
      flowerHead.rotation.set(slot.rx, 0, slot.rz);
      flowerHead.scale.setScalar(slot.scale);
      this.bouquetGroup.add(flowerHead);
    });
  }

  public dispose() {
    cancelAnimationFrame(this.animId);
    this.resizeObserver.disconnect();
    this.controls.dispose();
    this.renderer.dispose();
  }
}
