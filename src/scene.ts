import * as THREE from "three";
import {
  planetVertex,
  planetFragment,
  atmosphereVertex,
  atmosphereFragment,
} from "./shaders";

export class CosmicScene {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private clock = new THREE.Clock();

  private group = new THREE.Group(); // наклоняется к курсору
  private planet!: THREE.Mesh;
  private planetMat!: THREE.ShaderMaterial;
  private moonOrbit = new THREE.Group();
  private ring!: THREE.Mesh;
  private stars!: THREE.Points;

  private pointer = new THREE.Vector2(0, 0);
  private targetTilt = new THREE.Vector2(0, 0);
  private scrollProgress = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    this.camera.position.set(0, 0, 4.4);

    this.scene.add(this.group);
    this.buildLights();
    this.buildPlanet();
    this.buildAtmosphere();
    this.buildRing();
    this.buildMoon();
    this.buildStars();

    this.bindEvents();
  }

  private buildLights() {
    this.scene.add(new THREE.AmbientLight(0x404a6b, 1.2));
    const key = new THREE.DirectionalLight(0xa9c7ff, 2.0);
    key.position.set(3, 2, 4);
    this.scene.add(key);
  }

  private buildPlanet() {
    const geometry = new THREE.IcosahedronGeometry(1.2, 64);
    this.planetMat = new THREE.ShaderMaterial({
      vertexShader: planetVertex,
      fragmentShader: planetFragment,
      uniforms: {
        uTime: { value: 0 },
        uAmplitude: { value: 0.22 },
        uColorA: { value: new THREE.Color("#3a2d7c") },
        uColorB: { value: new THREE.Color("#19b6c9") },
        uColorRim: { value: new THREE.Color("#7df9ff") },
      },
    });
    this.planet = new THREE.Mesh(geometry, this.planetMat);
    this.group.add(this.planet);
  }

  private buildAtmosphere() {
    const geometry = new THREE.IcosahedronGeometry(1.5, 24);
    const material = new THREE.ShaderMaterial({
      vertexShader: atmosphereVertex,
      fragmentShader: atmosphereFragment,
      uniforms: { uColor: { value: new THREE.Color("#4fd2ff") } },
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false,
    });
    this.group.add(new THREE.Mesh(geometry, material));
  }

  private buildRing() {
    const geometry = new THREE.TorusGeometry(2.1, 0.02, 16, 160);
    const material = new THREE.MeshBasicMaterial({
      color: 0x7df9ff,
      transparent: true,
      opacity: 0.35,
    });
    this.ring = new THREE.Mesh(geometry, material);
    this.ring.rotation.x = Math.PI * 0.5;
    this.ring.rotation.y = 0.35;
    this.group.add(this.ring);
  }

  private buildMoon() {
    const geometry = new THREE.SphereGeometry(0.18, 32, 32);
    const material = new THREE.MeshStandardMaterial({
      color: 0xcfd8ff,
      roughness: 0.7,
      metalness: 0.1,
      emissive: 0x223055,
      emissiveIntensity: 0.5,
    });
    const moon = new THREE.Mesh(geometry, material);
    moon.position.set(2.3, 0, 0);
    this.moonOrbit.add(moon);
    this.moonOrbit.rotation.x = 0.4;
    this.group.add(this.moonOrbit);
  }

  private buildStars() {
    const count = 1800;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Распределяем точки в сферической оболочке вокруг сцены.
      const r = 14 + Math.random() * 26;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.08,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.9,
    });
    this.stars = new THREE.Points(geometry, material);
    this.scene.add(this.stars);
  }

  private bindEvents() {
    window.addEventListener("resize", this.onResize);
    window.addEventListener("pointermove", this.onPointerMove);
    window.addEventListener("scroll", this.onScroll, { passive: true });
  }

  private onResize = () => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  };

  private onPointerMove = (e: PointerEvent) => {
    this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    this.targetTilt.set(this.pointer.y * 0.3, this.pointer.x * 0.4);
  };

  private onScroll = () => {
    const max = document.body.scrollHeight - window.innerHeight;
    this.scrollProgress = max > 0 ? window.scrollY / max : 0;
  };

  start() {
    this.renderer.setAnimationLoop(this.animate);
  }

  private animate = () => {
    const t = this.clock.getElapsedTime();
    const dt = this.clock.getDelta();

    this.planetMat.uniforms.uTime.value = t;

    // Лёгкое самовращение планеты.
    this.planet.rotation.y += dt * 0.05;
    this.ring.rotation.z += dt * 0.05;

    // Луна по орбите.
    this.moonOrbit.rotation.y += dt * 0.5;

    // Звёзды медленно плывут.
    this.stars.rotation.y += dt * 0.01;

    // Плавный наклон группы к курсору.
    this.group.rotation.x += (this.targetTilt.x - this.group.rotation.x) * 0.04;
    this.group.rotation.y += (this.targetTilt.y - this.group.rotation.y) * 0.04;

    // Камера реагирует на скролл: отъезжает и приподнимается.
    const p = this.scrollProgress;
    this.camera.position.z = 4.4 + p * 2.2;
    this.camera.position.y = p * 1.2;
    this.camera.lookAt(0, 0, 0);

    this.renderer.render(this.scene, this.camera);
  };
}
