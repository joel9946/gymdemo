document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  const counter = document.querySelector('.preloader-counter');
  const bar = document.querySelector('.preloader-bar');
  const logo = document.querySelector('.preloader-logo');
  
  // Basic preloader styles
  Object.assign(preloader.style, {
    position: 'fixed',
    top: '0', left: '0',
    width: '100%', height: '100vh',
    backgroundColor: '#050505',
    zIndex: '99999',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: '#fff',
    fontFamily: 'var(--font-display)'
  });

  document.querySelector('.preloader-content').style.textAlign = 'center';
  counter.style.fontSize = '4rem';
  
  document.querySelector('.preloader-bar-wrapper').style.cssText = 'width: 200px; height: 2px; background: rgba(255,255,255,0.1); margin: 20px auto; overflow: hidden;';
  bar.style.cssText = 'width: 0%; height: 100%; background: #FF2D2D;';
  logo.style.cssText = 'font-size: 2rem; letter-spacing: 5px; color: #FFD700;';

  // Animate loading
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 10) + 5;
    if (progress > 100) progress = 100;
    
    counter.innerText = `${progress}%`;
    bar.style.width = `${progress}%`;
    
    if (progress > 60) {
      gsap.to(logo, { opacity: 1, duration: 0.5 });
    }
    
    if (progress === 100) {
      clearInterval(interval);
      completePreloader();
    }
  }, 100);

  function completePreloader() {
    const tl = gsap.timeline();
    
    tl.to(preloader, {
      yPercent: -100,
      duration: 1,
      ease: 'power3.inOut',
      delay: 0.2,
      onComplete: () => {
        document.body.classList.remove('loading');
        // Dispatch event for hero animation to start
        window.dispatchEvent(new Event('preloaderComplete'));
      }
    });
  }
});
