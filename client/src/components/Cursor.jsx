import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Cursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
      });
      gsap.to(followerRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3,
      });
    };

    window.addEventListener('mousemove', moveCursor);

    // Hover effect for interactive elements
    const handleMouseOver = () => {
      gsap.to(cursorRef.current, { scale: 0, opacity: 0 });
      gsap.to(followerRef.current, { scale: 2, backgroundColor: 'rgba(255, 255, 255, 0.2)', borderColor: 'transparent' });
    };

    const handleMouseOut = () => {
      gsap.to(cursorRef.current, { scale: 1, opacity: 1 });
      gsap.to(followerRef.current, { scale: 1, backgroundColor: 'transparent', borderColor: 'rgba(255, 255, 255, 0.5)' });
    };

    const interactiveElements = document.querySelectorAll('a, button, .interactive');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseover', handleMouseOver);
      el.addEventListener('mouseout', handleMouseOut);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseover', handleMouseOver);
        el.removeEventListener('mouseout', handleMouseOut);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        id="custom-cursor"
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none mix-blend-difference z-[99999]"
        style={{ transform: 'translate(-50%, -50%)' }}
      ></div>
      <div
        ref={followerRef}
        id="custom-cursor-outline"
        className="fixed top-0 left-0 w-8 h-8 border border-white/50 rounded-full pointer-events-none z-[99998]"
        style={{ transform: 'translate(-50%, -50%)' }}
      ></div>
    </>
  );
};

export default Cursor;
