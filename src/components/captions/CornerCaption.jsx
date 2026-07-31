import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * CornerCaption - Diegetic text overlay that appears at specific scroll positions
 * 
 * Designed to feel like it belongs INSIDE the footage, not floating over it.
 * Appears near the thing it describes with subtle animation.
 * 
 * @param {string} position - Corner position: 'top-left', 'top-right', 'bottom-left', 'bottom-right'
 * @param {string} label - Small eyebrow label (e.g., "ABOUT", "01")
 * @param {string} title - Main heading
 * @param {string} body - Body text (optional)
 * @param {string} trigger - ScrollTrigger element selector
 * @param {string} start - ScrollTrigger start position
 * @param {string} end - ScrollTrigger end position
 */
export default function CornerCaption({
  position = 'bottom-left',
  label,
  title,
  body,
  trigger,
  start = 'top center',
  end = 'bottom center',
  className = ''
}) {
  const captionRef = useRef(null);

  // Position classes mapping
  const positionClasses = {
    'top-left': 'top-12 left-8 md:left-12 items-start',
    'top-right': 'top-12 right-8 md:right-12 items-end text-right',
    'bottom-left': 'bottom-12 left-8 md:left-12 items-start',
    'bottom-right': 'bottom-12 right-8 md:right-12 items-end text-right',
  };

  useEffect(() => {
    const caption = captionRef.current;
    if (!caption || !trigger) return;

    // Initial state - invisible and slightly offset
    gsap.set(caption, {
      opacity: 0,
      y: position.includes('top') ? -12 : 12,
    });

    // ScrollTrigger animation - fade in/out with subtle slide
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger,
        start,
        end,
        scrub: true,
        // markers: true, // Uncomment for debugging
      }
    });

    tl.to(caption, {
      opacity: 1,
      y: 0,
      duration: 0.3,
      ease: 'power2.out',
    })
    .to(caption, {
      opacity: 1,
      duration: 0.4, // Hold visible
    })
    .to(caption, {
      opacity: 0,
      y: position.includes('top') ? -12 : 12,
      duration: 0.3,
      ease: 'power2.in',
    });

    return () => {
      tl.kill();
    };
  }, [trigger, start, end, position]);

  return (
    <div
      ref={captionRef}
      className={`fixed z-10 flex flex-col max-w-sm pointer-events-none ${positionClasses[position]} ${className}`}
    >
      {/* Label / Eyebrow */}
      {label && (
        <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase text-forest-mist mb-1 md:mb-2 opacity-60">
          {label}
        </span>
      )}
      
      {/* Title */}
      {title && (
        <h2 className="font-display text-xl md:text-3xl lg:text-4xl font-semibold text-forest-light leading-tight mb-2 md:mb-3">
          {title}
        </h2>
      )}
      
      {/* Body */}
      {body && (
        <p className="font-sans text-sm md:text-base text-forest-mist leading-relaxed max-w-xs">
          {body}
        </p>
      )}
      
      {/* Subtle connector line - adds to diegetic feel */}
      <div 
        className={`absolute w-px h-8 bg-gradient-to-b from-forest-mist/20 to-transparent ${
          position.includes('top') ? '-bottom-10' : '-top-10'
        } ${
          position.includes('left') ? 'left-0' : 'right-0'
        }`}
      />
    </div>
  );
}
