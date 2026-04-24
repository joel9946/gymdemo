/* Main entry: Lenis init, GSAP register, global ScrollTrigger */

document.addEventListener("DOMContentLoaded", () => {
  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger);
  
  // Init Lenis smooth scroll
  const lenis = new Lenis({
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutQuart
    smooth: true,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // Expose lenis globally if needed
  window.lenis = lenis;

  // Refresh ScrollTrigger after fonts/images load
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
});
