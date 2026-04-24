// Three.js Contact Section
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('contact-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 20;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: window.innerWidth > 768, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Geometric floating shapes
  const shapes = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({ 
    color: 0x3D0000,
    roughness: 0.2,
    metalness: 0.8,
    wireframe: true,
    transparent: true,
    opacity: 0.3
  });

  const geo1 = new THREE.IcosahedronGeometry(3, 0);
  const geo2 = new THREE.OctahedronGeometry(4, 0);

  const mesh1 = new THREE.Mesh(geo1, material);
  mesh1.position.set(-10, 5, -5);
  shapes.add(mesh1);

  const mesh2 = new THREE.Mesh(geo2, material);
  mesh2.position.set(10, -5, -10);
  shapes.add(mesh2);

  scene.add(shapes);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xFF2D2D, 1);
  directionalLight.position.set(5, 5, 5);
  scene.add(directionalLight);

  // Animation
  const clock = new THREE.Clock();
  let mouseX = 0, mouseY = 0;
  
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    mesh1.rotation.x = elapsedTime * 0.2;
    mesh1.rotation.y = elapsedTime * 0.3;
    
    mesh2.rotation.x = -elapsedTime * 0.1;
    mesh2.rotation.y = -elapsedTime * 0.2;

    // Mouse parallax
    shapes.position.x += (mouseX * 2 - shapes.position.x) * 0.05;
    shapes.position.y += (mouseY * 2 - shapes.position.y) * 0.05;

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  };

  tick();

  // Contact GSAP reveals
  gsap.fromTo(".info-item",
    { opacity: 0, x: -50 },
    {
      scrollTrigger: {
        trigger: "#contact",
        start: "top 70%"
      },
      x: 0,
      opacity: 1,
      stagger: 0.1,
      duration: 0.8,
      ease: "power2.out"
    }
  );

  gsap.fromTo(".form-group, .btn-submit",
    { opacity: 0, y: 30 },
    {
      scrollTrigger: {
        trigger: ".contact-form",
        start: "top 80%"
      },
      y: 0,
      opacity: 1,
      stagger: 0.1,
      duration: 0.8,
      ease: "power2.out"
    }
  );
  
  // Footer reveal
  gsap.fromTo("#footer .footer-col",
    { opacity: 0, y: 50 },
    {
      scrollTrigger: {
        trigger: "#footer",
        start: "top 90%"
      },
      y: 0,
      opacity: 1,
      stagger: 0.1,
      duration: 0.8
    }
  );
  
  // Back to top button
  const backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });
  
  backToTop.addEventListener('click', () => {
    window.lenis.scrollTo(0, { duration: 1.5 });
  });

  // Handle Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });
});
