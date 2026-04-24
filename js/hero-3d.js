// Three.js Hero 3D Gym Elements System
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050505, 0.04);

  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 12;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: window.innerWidth > 768, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lighting for the 3D shapes
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
  dirLight.position.set(10, 20, 10);
  scene.add(dirLight);

  const redLight = new THREE.PointLight(0xFF2D2D, 2.5, 50);
  redLight.position.set(-10, 0, -5);
  scene.add(redLight);

  const shapesGroup = new THREE.Group();
  scene.add(shapesGroup);

  const isMobile = window.matchMedia("(pointer: coarse)").matches;
  const count = isMobile ? 30 : 70;

  // Materials
  const matRed = new THREE.MeshStandardMaterial({ color: 0xFF2D2D, roughness: 0.3, metalness: 0.8 });
  const matDark = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.8, metalness: 0.2 });
  const matGold = new THREE.MeshStandardMaterial({ color: 0xFFD700, roughness: 0.4, metalness: 0.9 });
  const materials = [matRed, matDark, matGold, matDark]; // Weighted towards dark

  for (let i = 0; i < count; i++) {
    const type = Math.floor(Math.random() * 4);
    const material = materials[Math.floor(Math.random() * materials.length)];
    let mesh;

    if (type === 0) {
      // Gym Ball / Medicine Ball
      mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), material);
    } else if (type === 1) {
      // Weight Disc (flat cylinder)
      mesh = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.4, 32), material);
    } else if (type === 2) {
      // Gym Ring
      mesh = new THREE.Mesh(new THREE.TorusGeometry(1, 0.15, 16, 50), material);
    } else {
      // Dumbbell (Group of handle + two weights)
      mesh = new THREE.Group();
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 2, 16), material);
      const weight1 = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.6, 32), material);
      const weight2 = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.6, 32), material);
      
      handle.rotation.z = Math.PI / 2;
      weight1.rotation.z = Math.PI / 2;
      weight2.rotation.z = Math.PI / 2;
      
      weight1.position.set(1, 0, 0);
      weight2.position.set(-1, 0, 0);

      mesh.add(handle, weight1, weight2);
    }

    // Randomize position
    mesh.position.set(
      (Math.random() - 0.5) * 40,
      (Math.random() - 0.5) * 40,
      (Math.random() - 0.5) * 40 - 10
    );

    // Randomize rotation
    mesh.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );

    // Randomize scale for variety
    const scale = Math.random() * 0.4 + 0.3;
    mesh.scale.set(scale, scale, scale);

    // Store custom random rotation speeds
    mesh.userData = {
      rx: (Math.random() - 0.5) * 0.015,
      ry: (Math.random() - 0.5) * 0.015,
      rz: (Math.random() - 0.5) * 0.015,
      yOffset: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.5 + 0.5
    };

    shapesGroup.add(mesh);
  }

  // Mouse interaction variables
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  const windowHalfX = window.innerWidth / 2;
  const windowHalfY = window.innerHeight / 2;

  if (!isMobile) {
    document.addEventListener('mousemove', (event) => {
      mouseX = (event.clientX - windowHalfX);
      mouseY = (event.clientY - windowHalfY);
    });
  } else {
    window.addEventListener('deviceorientation', (event) => {
      mouseX = event.gamma * 10;
      mouseY = event.beta * 10;
    });
  }

  // Animation Loop
  const clock = new THREE.Clock();

  const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    targetX = mouseX * 0.001;
    targetY = mouseY * 0.001;

    // Slowly rotate the entire group
    shapesGroup.rotation.y += 0.001;
    shapesGroup.rotation.x += 0.0005;

    // Animate each shape individually
    shapesGroup.children.forEach(child => {
      child.rotation.x += child.userData.rx;
      child.rotation.y += child.userData.ry;
      child.rotation.z += child.userData.rz;
      // Gentle floating bob
      child.position.y += Math.sin(elapsedTime * child.userData.speed + child.userData.yOffset) * 0.005;
    });

    // Mouse parallax for camera
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (-targetY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  };

  tick();

  // Handle Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });
});
