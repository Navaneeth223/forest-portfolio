import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * ScrollCue - Subtle indicator prompting user to scroll
 * Fades out once user starts scrolling
 */
export default function ScrollCue() {
  const cueRef = useRef(null);

  useEffect(() => {
    const cue = cueRef.current;
    if (!cue) return;

    // Pulse animation
    gsap.to(cue, {
      opacity: 0.4,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Hide on first scroll
    const handleScroll = () => {
      gsap.to(cue, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power2.in',
        onComplete: () => {
          cue.style.display = 'none';
        }
      });
      window.removeEventListener('scroll', handleScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      ref={cueRef}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
    >
      <div className="flex flex-col items-center gap-2">
        <span className="font-mono text-xs tracking-widest uppercase text-forest-mist">
          Scroll to fly
        </span>
        <svg
          className="w-6 h-6 text-forest-mist"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
