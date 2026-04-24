// GSAP Hero Reveal and Parallax
window.addEventListener('preloaderComplete', () => {
  
  // Create timeline for Hero reveal
  const tl = gsap.timeline({ delay: 0.1 });

  // Use SplitType instead of SplitText
  let splitChars;
  try {
    const textSplit = new SplitType(".hero-title", { types: "chars" });
    splitChars = textSplit.chars;
  } catch (e) {
    // Fallback
    splitChars = [".hero-title .line1", ".hero-title .line2"];
  }

  // Reveal animations
  tl.from(".hero-badge", {
    y: 30, opacity: 0, duration: 0.8, ease: "power3.out"
  })
  .from(splitChars, {
    opacity: 0, y: 80, rotateX: -90, stagger: 0.02, 
    duration: 0.8, ease: "expo.out"
  }, "-=0.4")
  .from(".hero-subtitle", {
    y: 40, opacity: 0, duration: 0.8, ease: "power3.out"
  }, "-=0.6")
  .from(".hero-ctas a", {
    y: 50, opacity: 0, scale: 0.9, stagger: 0.1, duration: 0.8, ease: "back.out(1.7)"
  }, "-=0.6")
  .from(".scroll-indicator", {
    opacity: 0, duration: 1
  }, "-=0.4");

  // Parallax Scroll (Hero section)
  gsap.to(".hero-content", {
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: 1.5
    },
    y: window.innerHeight * 0.4,
    opacity: 0,
    scale: 0.8
  });

  // Hero canvas particles implode effect on scroll
  gsap.to("#hero-canvas", {
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: 1
    },
    scale: 1.5,
    opacity: 0,
    ease: "power1.inOut"
  });
});
