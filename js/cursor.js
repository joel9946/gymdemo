// Custom Magnetic Cursor
document.addEventListener('DOMContentLoaded', () => {
  // Only init if not on a touch device
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  
  // Create styles programmatically so we don't need a cursor.css
  Object.assign(cursorDot.style, {
    position: 'fixed',
    top: '0', left: '0',
    width: '8px', height: '8px',
    backgroundColor: '#fff',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: '9999',
    transform: 'translate(-50%, -50%)',
    transition: 'opacity 0.2s ease'
  });

  Object.assign(cursorRing.style, {
    position: 'fixed',
    top: '0', left: '0',
    width: '40px', height: '40px',
    border: '1px solid #FF2D2D',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: '9998',
    transform: 'translate(-50%, -50%)',
    transition: 'width 0.2s, height 0.2s, background-color 0.2s, border-color 0.2s'
  });

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Dot follows instantly
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  // Lerp function for the ring
  const lerp = (start, end, amt) => {
    return (1 - amt) * start + amt * end;
  };

  const render = () => {
    ringX = lerp(ringX, mouseX, 0.15);
    ringY = lerp(ringY, mouseY, 0.15);
    
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    
    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);

  // Hover states
  const magneticLinks = document.querySelectorAll('a, button, .magnetic-link');
  
  magneticLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      cursorRing.style.width = '60px';
      cursorRing.style.height = '60px';
      cursorRing.style.backgroundColor = 'rgba(255, 45, 45, 0.2)';
      cursorDot.style.opacity = '0';
    });
    
    link.addEventListener('mouseleave', () => {
      cursorRing.style.width = '40px';
      cursorRing.style.height = '40px';
      cursorRing.style.backgroundColor = 'transparent';
      cursorDot.style.opacity = '1';
    });
  });
});
