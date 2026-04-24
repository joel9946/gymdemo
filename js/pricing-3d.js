// Three.js Pricing Section
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('pricing-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: window.innerWidth > 768, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Dense particle nebula
  const isMobile = window.matchMedia("(pointer: coarse)").matches;
  const count = isMobile ? 1000 : 5000;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const colorLeft = new THREE.Color(0xFF2D2D);
  const colorCenter = new THREE.Color(0xFFD700);
  const colorRight = new THREE.Color(0x3D0000);

  for (let i = 0; i < count * 3; i += 3) {
    const x = (Math.random() - 0.5) * 80;
    const y = (Math.random() - 0.5) * 20; // Horizontal band
    const z = (Math.random() - 0.5) * 20 - 10;

    positions[i] = x;
    positions[i + 1] = y;
    positions[i + 2] = z;

    // Gradient logic based on X position
    let mixedColor = colorCenter.clone();
    if (x < -10) {
      mixedColor.lerp(colorLeft, Math.min(1, Math.abs(x + 10) / 30));
    } else if (x > 10) {
      mixedColor.lerp(colorRight, Math.min(1, (x - 10) / 30));
    }

    colors[i] = mixedColor.r;
    colors[i + 1] = mixedColor.g;
    colors[i + 2] = mixedColor.b;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.2,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
  });

  const nebula = new THREE.Points(geometry, material);
  scene.add(nebula);

  // Animation
  const clock = new THREE.Clock();

  const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    // Breathing effect
    nebula.position.y = Math.sin(elapsedTime * 0.5) * 2;
    
    // Slow drift
    const positions = nebula.geometry.attributes.position.array;
    for(let i = 0; i < count * 3; i += 3) {
        positions[i+1] += Math.sin(elapsedTime + positions[i]) * 0.01;
    }
    nebula.geometry.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  };

  tick();

  // Pricing Toggle Logic & GSAP Reveal
  window.addEventListener('load', () => {
    const toggles = document.querySelectorAll('.toggle-btn');
    const amounts = document.querySelectorAll('.amount');
    
    toggles.forEach(toggle => {
      toggle.addEventListener('click', () => {
        toggles.forEach(t => t.classList.remove('active'));
        toggle.classList.add('active');
        
        const period = toggle.getAttribute('data-period');
        
        amounts.forEach(amount => {
          const target = parseInt(amount.getAttribute(`data-${period}`));
          gsap.to(amount, {
            innerText: target,
            duration: 0.5,
            snap: { innerText: 1 },
            ease: "power2.out"
          });
        });
      });
    });

    // Reveal cards
    gsap.fromTo(".pricing-card", 
      { opacity: 0, y: 100 },
      {
        scrollTrigger: {
          trigger: "#pricing",
          start: "top 70%"
        },
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out"
      }
    );
  });

  // Handle Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });
});
