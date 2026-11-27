
import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

// 1. Get HTML container
const container = document.getElementById("particles");

// 2. Create scene
const scene = new THREE.Scene();

// 3. Create camera
const camera = new THREE.PerspectiveCamera(
  75,
  container.clientWidth / container.clientHeight,
  0.1,
  1000
);

camera.position.z = 30;

// 4. Create renderer
const renderer = new THREE.WebGLRenderer({
  alpha: true,
  antialias: true
});

renderer.setSize(
  container.clientWidth,
  container.clientHeight
);

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

container.appendChild(renderer.domElement);

// 5. Create particle positions
const particleCount = 1000;

const positions = new Float32Array(particleCount * 3);

// 6. Give particles random positions
for (let i = 0; i < particleCount; i++) {

  const i3 = i * 3;

  positions[i3] = (Math.random() - 0.5) * 50;

  positions[i3 + 1] = (Math.random() - 0.5) * 50;

  positions[i3 + 2] = (Math.random() - 0.5) * 50;

}

// 7. Create particle geometry
const geometry = new THREE.BufferGeometry();

geometry.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3)
);

// 8. Create particle material
const material = new THREE.PointsMaterial({
  color: 0x8b5cf6,
  size: 0.08,
  transparent: true,
  opacity: 0.9
});

// 9. Create particle system
const particles = new THREE.Points(geometry, material);

scene.add(particles);

// 10. Animation
function animate() {

  requestAnimationFrame(animate);

  particles.rotation.y += 0.0008;

  particles.rotation.x += 0.0003;

  renderer.render(scene, camera);

}

// Start animation
animate();

// 11. Responsive screen
window.addEventListener("resize", () => {

  camera.aspect =
    container.clientWidth / container.clientHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    container.clientWidth,
    container.clientHeight
  );

});

