// Modelo agropecuária — "a balança do balcão".
// Balança de prato esmaltada em vermelho: o milho cai no prato, o monte cresce e o
// ponteiro sobe até o peso. O botão "mais um punhado" chama pour(); a rolagem gira a balança.
import * as THREE from 'three';
import { BaseScene, damp } from '../_kit/scene-base.js?v=20261116';

const MAX_KG = 10;
const PAN_Y = 2.62; // fundo do prato
const PILE_R = 1.16;
const PILE_H = 0.76;
const FALL = 0.5; // segundos de queda de cada grão

/** Altura do fundo do prato no raio r: o monte se apoia nele e não atravessa o metal. */
const fundo = (r) => (r < 0.6 ? 0.04 : r < 1.03 ? THREE.MathUtils.mapLinear(r, 0.6, 1.03, 0.04, 0.13) : THREE.MathUtils.mapLinear(r, 1.03, 1.33, 0.13, 0.33));

const lathe = (pts, segs = 72) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), segs);

/** Mostrador impresso: marcas a cada 100 g, números a cada quilo. */
function dialTexture() {
  const S = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#fdfaf0';
  g.fillRect(0, 0, S, S);
  g.translate(S / 2, S / 2);
  g.strokeStyle = g.fillStyle = '#12301f';
  for (let i = 0; i < MAX_KG * 10; i++) {
    const a = (i / (MAX_KG * 10)) * Math.PI * 2;
    const major = i % 10 === 0;
    const mid = i % 5 === 0;
    g.save();
    g.rotate(a);
    g.lineWidth = major ? 11 : 4;
    g.beginPath();
    g.moveTo(0, -470);
    g.lineTo(0, major ? -410 : mid ? -425 : -443);
    g.stroke();
    g.restore();
  }
  g.font = "800 92px 'Archivo Variable', Arial, sans-serif";
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (let k = 0; k < MAX_KG; k++) {
    const a = (k / MAX_KG) * Math.PI * 2 - Math.PI / 2;
    g.fillText(String(k), Math.cos(a) * 338, Math.sin(a) * 338 + 6);
  }
  g.fillStyle = '#c42a14';
  g.font = "900 104px 'Archivo Variable', Arial, sans-serif";
  g.fillText('kg', 0, 172);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Caixa com cantos arredondados no plano XY, extrudada em Z. */
function slab(w, h, d, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = 0;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 12 });
  g.translate(0, 0, -d / 2);
  return g;
}

export class BalancaScene extends BaseScene {
  constructor(canvas, opts) {
    super(canvas, opts);
    this.level = 0; // fração do monte (0 a 1)
    this.target = 0;
    this.needleV = 0;
    this.needleA = 0;
    this.start();
    this.pour(0.42, 0.5);
  }

  layoutFor(aspect) {
    if (aspect < 0.8) return { x: 0, y: -1.95, scale: 1.24 };
    if (aspect < 1.25) return { x: 1.7, y: -1.5, scale: 0.85 };
    return { x: 3.05, y: -2.0, scale: 1.14 };
  }

  build() {
    // sem ACES: ele desbota o vermelho do esmalte e o amarelo do milho
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.scene.environmentIntensity = 0.5;
    const key = new THREE.DirectionalLight(0xfff6e0, 1.7);
    key.position.set(-4, 7, 6);
    const rim = new THREE.DirectionalLight(0xffffff, 1.1);
    rim.position.set(5, 3, -4);
    this.scene.add(key, rim, new THREE.HemisphereLight(0xffffff, 0xe0a010, 0.5));

    const enamel = new THREE.MeshPhysicalMaterial({ color: 0xc42a14, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.35, envMapIntensity: 0.45 });
    const steel = new THREE.MeshStandardMaterial({ color: 0xdfe3e2, metalness: 0.85, roughness: 0.28, side: THREE.DoubleSide, envMapIntensity: 1.9 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x1b2a21, roughness: 0.6 });

    this.scale = new THREE.Group();
    this.stage.add(this.scale);

    // base, pés e corpo
    const base = new THREE.Mesh(slab(2.3, 0.26, 1.3, 0.12), enamel);
    base.position.y = 0.1;
    this.scale.add(base);
    for (const [x, z] of [[-0.95, 0.5], [0.95, 0.5], [-0.95, -0.5], [0.95, -0.5]]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.12, 24), dark);
      foot.position.set(x, 0.02, z);
      this.scale.add(foot);
    }
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.72, 96), enamel);
    drum.rotation.x = Math.PI / 2;
    drum.position.y = 1.3;
    const neck = new THREE.Mesh(slab(1.25, 0.7, 0.44, 0.08), enamel);
    neck.position.y = 0.32;
    this.scale.add(drum, neck);

    // mostrador
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.86, 96), new THREE.MeshStandardMaterial({ map: dialTexture(), roughness: 0.7, envMapIntensity: 0.4 }));
    face.position.set(0, 1.3, 0.372);
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.055, 20, 96), steel);
    bezel.position.set(0, 1.3, 0.375);
    this.scale.add(face, bezel);
    this.needle = new THREE.Group();
    this.needle.position.set(0, 1.3, 0.4);
    const arm = new THREE.Shape();
    arm.moveTo(-0.035, -0.2);
    arm.lineTo(0.035, -0.2);
    arm.lineTo(0.012, 0.72);
    arm.lineTo(-0.012, 0.72);
    const armMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(arm, { depth: 0.015, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: 0xc42a14, roughness: 0.5 }));
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 32), dark);
    hub.rotation.x = Math.PI / 2;
    hub.position.z = 0.02;
    this.needle.add(armMesh, hub);
    this.scale.add(this.needle);

    // haste + prato (descem juntos com o peso)
    this.pan = new THREE.Group();
    this.scale.add(this.pan);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.6, 32), steel);
    stem.position.y = 2.38;
    const saucer = new THREE.Mesh(lathe([[0.001, 0], [0.42, 0], [0.42, 0.05], [0.001, 0.05]]), steel);
    saucer.position.y = PAN_Y - 0.06;
    const bowl = new THREE.Mesh(lathe([[0.001, 0], [0.6, 0.01], [1.05, 0.1], [1.35, 0.3], [1.45, 0.42], [1.5, 0.43], [1.5, 0.46], [1.43, 0.45], [1.33, 0.33], [1.03, 0.13], [0.6, 0.04], [0.001, 0.03]], 96), steel);
    bowl.position.y = PAN_Y;
    this.pan.add(stem, saucer, bowl);

    // milho: um miolo liso cresce por baixo e os grãos cobrem a superfície
    const corn = new THREE.MeshStandardMaterial({ color: 0xf2a20c, roughness: 0.42, envMapIntensity: 0.7 });
    this.core = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xd08408, roughness: 0.9 }));
    this.pan.add(this.core);

    const geo = new THREE.SphereGeometry(0.075, 10, 8);
    const p = geo.getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      const k = 1 + y * 4.2; // grão mais largo em cima, afinando na ponta
      p.setXYZ(i, p.getX(i) * k, y * 1.15, p.getZ(i) * k * 0.58);
    }
    geo.computeVertexNormals();
    const N = this.isMobile ? 1500 : 2200;
    this.grains = new THREE.InstancedMesh(geo, corn, N);
    this.grains.frustumCulled = false;
    this.pan.add(this.grains);
    const tint = new THREE.Color();
    this.seeds = [];
    for (let i = 0; i < N; i++) {
      const born = (i + 1) / N;
      const s = Math.cbrt(born); // o monte cresce em volume
      const r = Math.sqrt(Math.random());
      const a = Math.random() * Math.PI * 2;
      this.seeds.push({
        born,
        start: Infinity,
        pos: new THREE.Vector3(Math.cos(a) * r * PILE_R * s, PAN_Y + 0.06 + fundo(PILE_R * s) + PILE_H * s * Math.sqrt(Math.max(0, 1 - r * r)) * (0.94 + Math.random() * 0.1), Math.sin(a) * r * PILE_R * s),
        quat: new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28)),
        ox: (Math.random() - 0.5) * 0.3,
        oz: (Math.random() - 0.5) * 0.3,
      });
      // a cor varia um pouco, como milho de verdade
      this.grains.setColorAt(i, tint.setHSL(0.105 + Math.random() * 0.025, 0.92, 0.72 + Math.random() * 0.24));
    }
    this.m = new THREE.Matrix4();
    this.v = new THREE.Vector3();
    this.one = new THREE.Vector3(1, 1, 1);
    this.zero = new THREE.Vector3(0, 0, 0);
    this.scale.rotation.y = -0.28;
  }

  /** Despeja mais milho; com o prato cheio, esvazia e recomeça. Devolve o peso final em kg. */
  pour(amount = 0.14, delay = 0) {
    if (this.target >= 0.98) {
      this.target = 0;
      this.level = 0;
      this.seeds.forEach((s) => (s.start = Infinity));
    }
    const from = this.target;
    this.target = Math.min(1, from + amount);
    const dur = 1.1 + amount * 3.2;
    for (const s of this.seeds) {
      if (s.start === Infinity && s.born <= this.target) s.start = this.time + delay + ((s.born - from) / (this.target - from)) * dur;
    }
    if (!this.running) this.renderOnce();
    return this.kg(this.target);
  }

  kg(level = this.level) {
    return Math.round(level * 95) / 10;
  }

  update(delta) {
    let landed = 0;
    const still = !this.animate;
    this.seeds.forEach((s, i) => {
      const k = still ? (s.start === Infinity ? -1 : 1) : (this.time - s.start) / FALL;
      if (k <= 0) this.m.compose(s.pos, s.quat, this.zero);
      else {
        const f = Math.min(k, 1);
        if (k >= 1) landed = Math.max(landed, s.born);
        const x = Math.min(1, f * f * 1.1);
        this.v.set(THREE.MathUtils.lerp(s.ox, s.pos.x, x), s.pos.y + (1 - f * f) * 3.6, THREE.MathUtils.lerp(s.oz, s.pos.z, x));
        this.m.compose(this.v, s.quat, this.one);
      }
      this.grains.setMatrixAt(i, this.m);
    });
    this.grains.instanceMatrix.needsUpdate = true;
    this.level = landed;
    const s = Math.max(0.001, Math.cbrt(landed));
    this.core.position.y = PAN_Y + 0.02 + fundo(PILE_R * s);
    this.core.scale.set(PILE_R * s * 0.97, PILE_H * s * 0.94, PILE_R * s * 0.97);

    // ponteiro com mola: passa um pouco do peso e assenta
    const goal = -(this.kg(landed) / MAX_KG) * Math.PI * 2;
    if (still) {
      this.needleA = goal;
      this.needleV = 0;
    } else {
      const dt = Math.min(delta, 0.033);
      this.needleV += ((goal - this.needleA) * 60 - this.needleV * 7) * dt;
      this.needleA += this.needleV * dt;
    }
    this.needle.rotation.z = this.needleA;
    this.pan.position.y = this.needleA * 0.018;
    this.scale.rotation.y = damp(this.scale.rotation.y, -0.28 + this.pointer.x * 0.3 + this.scroll * 0.9, 3, delta);
    this.scale.rotation.x = 0.24; // inclina para mostrar o milho dentro do prato
  }
}
