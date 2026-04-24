// Three.js About Section
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('about-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 12;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: window.innerWidth > 768, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Wireframe Torus Knot
  const isMobile = window.matchMedia("(pointer: coarse)").matches;
  const geometry = new THREE.TorusKnotGeometry(4, 1.2, isMobile ? 50 : 200, isMobile ? 8 : 16);
  const material = new THREE.MeshStandardMaterial({
    color: 0xFFD700,
    emissive: 0xFFD700,
    emissiveIntensity: 0.2,
    wireframe: true,
    transparent: true,
    opacity: 0.15
  });

  const torusKnot = new THREE.Mesh(geometry, material);
  torusKnot.position.x = 4; // Positioned to the right
  scene.add(torusKnot);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const pointLight = new THREE.PointLight(0xFF2D2D, 2, 50);
  pointLight.position.set(5, 5, 5);
  scene.add(pointLight);

  // Animation
  const clock = new THREE.Clock();

  const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    torusKnot.rotation.y = elapsedTime * 0.2;
    torusKnot.rotation.x = elapsedTime * 0.1;

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  };

  tick();

  // Scroll Animations (GSAP)
  window.addEventListener('load', () => {
    // Stats counter animation
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'));
      gsap.to(stat, {
        scrollTrigger: {
          trigger: ".about-stats",
          start: "top 80%"
        },
        innerText: target,
        duration: 2,
        snap: { innerText: 1 },
        ease: "power2.out"
      });
    });

    // Content reveal
    gsap.from(".about-content > *", {
      scrollTrigger: {
        trigger: "#about",
        start: "top 70%"
      },
      x: -80,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: "power3.out"
    });

    gsap.from(".about-image-wrapper", {
      scrollTrigger: {
        trigger: "#about",
        start: "top 70%"
      },
      x: 80,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.3
    });
  });

  // Handle Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });
});
