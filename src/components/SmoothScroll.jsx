import { createContext, useContext, useEffect, useState } from 'react';

const LenisContext = createContext(null);
export const useLenis = () => useContext(LenisContext);

/**
 * Smooth-scroll provider. Drives Lenis from GSAP's ticker and keeps
 * ScrollTrigger in sync. Exposes the Lenis instance via context so nav
 * links and route changes can scroll programmatically.
 */
export default function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let dispose;
    async function initialise() {
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('../lib/gsap'),
      ]);
      if (cancelled) return;
      const instance = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1.6,
        wheelMultiplier: 1,
      });

      setLenis(instance);
      instance.on('scroll', ScrollTrigger.update);

      const raf = (time) => instance.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      dispose = () => {
        gsap.ticker.remove(raf);
        instance.destroy();
      };
    }
    initialise();
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
