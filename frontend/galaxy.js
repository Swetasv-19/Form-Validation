const canvas = document.getElementById("galaxy");

/* ================= SCENE ================= */
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

/* ================= CAMERA ================= */
const camera = new THREE.PerspectiveCamera(
  70,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 9;

/* ================= RENDERER ================= */
const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
/* ================= REALISTIC TWINKLING DOT STARS ================= */
const bgStarCount = 9000;

const bgStarGeometry = new THREE.BufferGeometry();
const bgStarPositions = new Float32Array(bgStarCount * 3);
const bgStarAlphas = new Float32Array(bgStarCount);
const bgStarTwinkleSpeed = new Float32Array(bgStarCount);

for (let i = 0; i < bgStarCount; i++) {
  bgStarPositions[i * 3]     = (Math.random() - 0.5) * 160;
  bgStarPositions[i * 3 + 1] = (Math.random() - 0.5) * 160;
  bgStarPositions[i * 3 + 2] = -60 - Math.random() * 180; // far behind

  bgStarAlphas[i] = Math.random();               // random brightness
  bgStarTwinkleSpeed[i] = 0.002 + Math.random() * 0.004; // slow & varied
}

bgStarGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(bgStarPositions, 3)
);

bgStarGeometry.setAttribute(
  "alpha",
  new THREE.BufferAttribute(bgStarAlphas, 1)
);

/* Custom shader for per-star twinkle */
const bgStarMaterial = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  uniforms: {
    time: { value: 0 }
  },
  vertexShader: `
    attribute float alpha;
    varying float vAlpha;
    void main() {
      vAlpha = alpha;
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = 1.5;
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    varying float vAlpha;
    void main() {
      gl_FragColor = vec4(1.0, 1.0, 1.0, vAlpha);
    }
  `
});

const bgStars = new THREE.Points(bgStarGeometry, bgStarMaterial);
scene.add(bgStars);



/* ================= SATURN RING GALAXY ================= */
const geometry = new THREE.BufferGeometry();
const starCount = 9000;
const positions = new Float32Array(starCount * 3);
const colors = new Float32Array(starCount * 3);

for (let i = 0; i < starCount; i++) {
  // Ring shape
  const radius = 3 + Math.random() * 3.5;
  const angle = Math.random() * Math.PI * 2;
  const height = (Math.random() - 0.5) * 0.15;

  const x = Math.cos(angle) * radius;
  const y = height;
  const z = Math.sin(angle) * radius;

  positions[i * 3] = x;
  positions[i * 3 + 1] = y;
  positions[i * 3 + 2] = z;

  // Purple galaxy gradient
  const mix = Math.random();
  colors[i * 3]     = 0.6 + mix * 0.4; // R
  colors[i * 3 + 1] = 0.3 + mix * 0.2; // G
  colors[i * 3 + 2] = 1.0;            // B
}

geometry.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3)
);

geometry.setAttribute(
  "color",
  new THREE.BufferAttribute(colors, 3)
);

/* ================= MATERIAL ================= */
const material = new THREE.PointsMaterial({
  size: 0.025,
  vertexColors: true,
  transparent: true,
  opacity: 0.85,
  depthWrite: false
});

const saturnRing = new THREE.Points(geometry, material);
scene.add(saturnRing);

/* ================= MOUSE CONTROL ================= */
let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;

document.addEventListener("mousemove", (e) => {
  targetX = (e.clientX / window.innerWidth - 0.5) * 0.6;
  targetY = (e.clientY / window.innerHeight - 0.5) * 0.4;
});
let time = 0;

function animate() {
  requestAnimationFrame(animate);

  // Saturn ring motion (unchanged)
  currentX += (targetX - currentX) * 0.025;
  currentY += (targetY - currentY) * 0.025;

  saturnRing.rotation.y = currentX;
  saturnRing.rotation.x = currentY;

  // ⭐ REAL PER-STAR TWINKLING
  time += 0.01;
  const alphaArray = bgStarGeometry.attributes.alpha.array;

  for (let i = 0; i < bgStarCount; i++) {
    alphaArray[i] =
      0.3 +
      Math.sin(time * bgStarTwinkleSpeed[i] * 1000 + i) * 0.35;
  }

  bgStarGeometry.attributes.alpha.needsUpdate = true;

  renderer.render(scene, camera);
}


animate();

/* ================= RESIZE ================= */
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
