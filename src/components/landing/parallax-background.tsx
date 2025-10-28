"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-speed]').forEach(el => {
        gsap.to(el, {
          y: (i, target) => ScrollTrigger.maxScroll(window) * parseFloat(target.dataset.speed || '0'),
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
          }
        });
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
      <div 
        className="absolute top-[15%] left-[5%] w-32 h-32 bg-primary/20 rounded-full"
        data-speed="0.1"
      ></div>
       <div 
        className="absolute top-[50%] right-[-5%] w-48 h-48 bg-accent/20 rounded-full"
        data-speed="0.2"
      ></div>
       <div 
        className="absolute bottom-[5%] left-[20%] w-24 h-24 bg-primary/10 rounded-full"
        data-speed="-0.05"
      ></div>
       <div 
        className="absolute bottom-[25%] right-[10%] w-16 h-16 bg-accent/15 rounded-full"
        data-speed="0.08"
      ></div>
    </div>
  );
}
