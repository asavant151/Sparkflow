import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const MagneticButton = ({ children, className }) => {
  const buttonRef = useRef(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const moveBtn = (e) => {
      const rect = button.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      const x = (relX - rect.width / 2) * 0.3;
      const y = (relY - rect.height / 2) * 0.3;

      gsap.to(button, {
        x,
        y,
        duration: 0.3,
        ease: 'power3.out',
      });
    };

    const resetBtn = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.3,
        ease: 'elastic.out(1, 0.3)',
      });
    };

    button.addEventListener('mousemove', moveBtn);
    button.addEventListener('mouseleave', resetBtn);

    return () => {
      button.removeEventListener('mousemove', moveBtn);
      button.removeEventListener('mouseleave', resetBtn);
    };
  }, []);

  return (
    <div ref={buttonRef} className={`magnetic-btn ${className}`}>
      {children}
    </div>
  );
};

export default MagneticButton;
