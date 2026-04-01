import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SectionWrapper = ({ children, className, id, title }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    gsap.fromTo(
      section.querySelectorAll('.fade-up'),
      {
        opacity: 0,
        y: 40,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id={id} className={`py-16 lg:py-24 ${className}`}>
      <div className="container mx-auto px-6">
        {/* {title && (
          <div className="mb-16">
            <h2 className="text-sm uppercase tracking-widest text-accent-cyan font-bold italic fade-up mb-4">
              [ {title} ]
            </h2>
            <div className="h-[1px] w-full bg-white/10" />
          </div>
        )} */}
        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;
