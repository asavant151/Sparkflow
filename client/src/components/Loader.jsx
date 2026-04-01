import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import logo from '../assets/images/footer_logo.png';

const Loader = ({ setLoading }) => {
  const loaderRef = useRef(null);
  const progressRef = useRef(null);
  const textRef = useRef(null);
  const percentRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => setLoading(false),
    });

    const percentObj = { value: 0 };
    tl.to(percentObj, {
      value: 100,
      duration: 2.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (percentRef.current) {
          percentRef.current.innerText = Math.round(percentObj.value);
        }
      },
    }, 0);

    tl.to(progressRef.current, {
      width: '100%',
      duration: 2.5,
      ease: 'power2.inOut',
    }, 0)
      .to([textRef.current, percentRef.current?.parentElement], {
        opacity: 0,
        y: -20,
        duration: 0.5,
        stagger: 0.1,
      })
      .to(loaderRef.current, {
        y: '-100%',
        duration: 0.8,
        ease: 'power4.inOut',
      });
  }, [setLoading]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[200] bg-primary flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="relative mb-5 text-center" ref={textRef}>
        <img src={logo} alt="Logo" className="w-32 md:w-48" />
      </div>

      <div className="flex flex-col items-center">
        <div className="text-accent-gold font-black italic text-6xl md:text-8xl mb-8 flex items-end">
          <span ref={percentRef}>0</span>
          <span className="text-2xl md:text-3xl mb-2 ml-1">%</span>
        </div>

        <div className="w-64 md:w-96 h-[2px] bg-white/5 relative overflow-hidden">
          <div
            ref={progressRef}
            className="absolute h-full w-0 bg-accent-gold shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          />
        </div>
        
        <p className="text-white/20 uppercase tracking-[0.4em] text-[8px] mt-6 font-black italic">
          Building Digital Excellence
        </p>
      </div>
    </div>
  );
};

export default Loader;
