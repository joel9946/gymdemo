// Three.js Services Section
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('services-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050505, 0.03);

  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 5, 20);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: window.innerWidth > 768, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Neon Grid Floor
  const gridHelper = new THREE.GridHelper(200, 100, 0xFF2D2D, 0x3D0000);
  gridHelper.position.y = -5;
  
  // Make grid lines glow using material
  const gridMaterial = gridHelper.material;
  gridMaterial.transparent = true;
  gridMaterial.opacity = 0.5;
  scene.add(gridHelper);

  // Floating Orbs
  const orbsGroup = new THREE.Group();
  const orbGeometry = new THREE.SphereGeometry(0.5, 16, 16);
  const orbMaterial = new THREE.MeshBasicMaterial({ color: 0xFFD700, transparent: true, opacity: 0.8 });
  
  for (let i = 0; i < 20; i++) {
    const orb = new THREE.Mesh(orbGeometry, orbMaterial);
    orb.position.set(
      (Math.random() - 0.5) * 100,
      Math.random() * 20,
      (Math.random() - 0.5) * 100
    );
    orbsGroup.add(orb);
  }
  scene.add(orbsGroup);

  // Animation
  const clock = new THREE.Clock();

  const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    // Move grid towards camera
    gridHelper.position.z = (elapsedTime * 2) % 2;

    // Bobbing orbs
    orbsGroup.children.forEach((orb, i) => {
      orb.position.y += Math.sin(elapsedTime * 2 + i) * 0.02;
    });

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  };

  tick();

  // GSAP Reveals
  gsap.fromTo(".service-card",
    { opacity: 0, y: 60 },
    {
      scrollTrigger: {
        trigger: "#services",
        start: "top 80%"
      },
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 0.7,
      ease: "power3.out"
    }
  );

  // Handle Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });
});
