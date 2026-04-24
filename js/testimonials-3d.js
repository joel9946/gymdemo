// Three.js Testimonials Section
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('testimonials-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 15;
  camera.position.y = 5;
  camera.lookAt(0,0,0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: window.innerWidth > 768, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Orbiting Spheres
  const spheresGroup = new THREE.Group();
  const numSpheres = 8;
  const radius = 10;
  
  const sphereGeo = new THREE.SphereGeometry(0.3, 16, 16);
  const sphereMat = new THREE.MeshBasicMaterial({ 
    color: 0xFF2D2D,
    transparent: true,
    opacity: 0.8
  });

  for(let i = 0; i < numSpheres; i++) {
    const angle = (i / numSpheres) * Math.PI * 2;
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.position.x = Math.cos(angle) * radius;
    sphere.position.z = Math.sin(angle) * radius;
    
    // Scale randomly for variety
    const scale = Math.random() * 1.5 + 0.5;
    sphere.scale.set(scale, scale, scale);
    
    spheresGroup.add(sphere);
  }
  
  // Tilted ring orbit
  spheresGroup.rotation.x = Math.PI / 6;
  scene.add(spheresGroup);

  // Animation
  const clock = new THREE.Clock();

  const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    // Rotate spheres
    spheresGroup.rotation.y = elapsedTime * 0.2;

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  };

  tick();

  // Testimonial Carousel Logic
  gsap.fromTo(".testimonial-card",
    { opacity: 0, scale: 0.8, rotationY: -45 },
    {
      scrollTrigger: {
        trigger: "#testimonials",
        start: "top 70%"
      },
      opacity: 1,
      scale: 1,
      rotationY: 0,
      duration: 1,
      ease: "back.out(1.5)"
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
