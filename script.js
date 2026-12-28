import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.164/build/three.module.js";

const canvas = document.querySelector("#webgl");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const group = new THREE.Group();
scene.add(group);

const geometry = new THREE.IcosahedronGeometry(1.15, 2);
const wireMaterial = new THREE.MeshBasicMaterial({
  color: 0x9b5cff,
  wireframe: true,
  transparent: true,
  opacity: 0.38
});
const shape = new THREE.Mesh(geometry, wireMaterial);
shape.position.set(2.15, 0.15, 0);
group.add(shape);

const innerGeometry = new THREE.IcosahedronGeometry(0.72, 1);
const innerShape = new THREE.Mesh(
  innerGeometry,
  new THREE.MeshBasicMaterial({
    color: 0x9b5cff,
    wireframe: true,
    transparent: true,
    opacity: 0.18
  })
);
innerShape.rotation.set(0.35, 0.2, 0);
shape.add(innerShape);

const particleCount = 650;
const particlePositions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i += 1) {
  const radius = 2.1 + Math.random() * 4;
  const angle = Math.random() * Math.PI * 2;
  particlePositions[i * 3] = Math.cos(angle) * radius;
  particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
  particlePositions[i * 3 + 2] = Math.sin(angle) * radius;
}
const particleGeometry = new THREE.BufferGeometry();
particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
const particles = new THREE.Points(
  particleGeometry,
  new THREE.PointsMaterial({
    color: 0x9b5cff,
    size: 0.018,
    transparent: true,
    opacity: 0.28,
    depthWrite: false
  })
);
scene.add(particles);

const ring = new THREE.Mesh(
  new THREE.TorusGeometry(1.55, 0.015, 8, 180),
  new THREE.MeshBasicMaterial({
    color: 0x9b5cff,
    transparent: true,
    opacity: 0.3
  })
);
ring.position.copy(shape.position);
ring.rotation.set(1.08, 0.22, 0.12);
group.add(ring);

const secondRing = new THREE.Mesh(
  new THREE.TorusGeometry(1.82, 0.009, 8, 180),
  new THREE.MeshBasicMaterial({
    color: 0x9b5cff,
    transparent: true,
    opacity: 0.16
  })
);
secondRing.position.copy(shape.position);
secondRing.rotation.set(0.35, 1.15, -0.28);
group.add(secondRing);

const pointer = { x: 0, y: 0 };
window.addEventListener("pointermove", (event) => {
  pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
  pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
});

const clock = new THREE.Clock();

function animate() {
  const elapsed = clock.getElapsedTime();
  group.rotation.x += (pointer.y * 0.16 - group.rotation.x) * 0.025;
  group.rotation.y += (pointer.x * 0.22 - group.rotation.y) * 0.025;
  shape.rotation.x = elapsed * 0.09;
  shape.rotation.y = elapsed * 0.14;
  innerShape.rotation.x = -elapsed * 0.16;
  innerShape.rotation.y = elapsed * 0.21;
  shape.position.y = 0.15 + Math.sin(elapsed * 0.65) * 0.12;
  ring.position.y = shape.position.y;
  secondRing.position.y = shape.position.y;
  ring.rotation.z = elapsed * 0.07;
  secondRing.rotation.z = -elapsed * 0.045;
  particles.rotation.y = elapsed * 0.012;
  particles.rotation.x = Math.sin(elapsed * 0.08) * 0.08;
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();

function resize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  shape.position.x = window.innerWidth < 800 ? 1.25 : 2.15;
  ring.position.x = shape.position.x;
  secondRing.position.x = shape.position.x;
  group.scale.setScalar(window.innerWidth < 800 ? 0.72 : 1);
}

window.addEventListener("resize", resize);
resize();

const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach((element, index) => {
  element.style.transitionDelay = `${index * 120}ms`;
  revealObserver.observe(element);
});

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const header = document.querySelector(".header");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  header.classList.toggle("menu-open", isOpen);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    header.classList.remove("menu-open");
  });
});
