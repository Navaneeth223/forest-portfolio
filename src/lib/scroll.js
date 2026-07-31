import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis = null;

/**
 * Initialize Lenis smooth scroll and sync with GSAP ScrollTrigger
 * This is the backbone that keeps custom scroll and scrub perfectly locked
 */
export function initScroll() {
  // Initialize Lenis with cinematic easing
  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  });

  // Sync Lenis scroll with GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  // Update ScrollTrigger on Lenis scroll
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  // Lagsmooth to prevent jumps on tab switching
  gsap.ticker.lagSmoothing(0);

  // Log initialization for debugging
  console.log('✓ Lenis smooth scroll initialized');
  
  return lenis;
}

/**
 * Get the current Lenis instance
 */
export function getLenis() {
  return lenis;
}

/**
 * Calculate normalized scroll progress (0-1) for a given element
 * @param {HTMLElement} element - The element to track
 * @returns {number} Progress between 0 and 1
 */
export function getScrollProgress(element) {
  if (!element) return 0;
  
  const rect = element.getBoundingClientRect();
  const elementHeight = rect.height;
  const windowHeight = window.innerHeight;
  
  // Progress from element entering bottom of viewport to leaving top
  const scrolled = windowHeight - rect.top;
  const total = windowHeight + elementHeight;
  
  return Math.max(0, Math.min(1, scrolled / total));
}

/**
 * Smooth lerp function for interpolating values
 * Used to smooth currentTime updates and prevent stutter on fast scroll
 * @param {number} start - Start value
 * @param {number} end - End value
 * @param {number} factor - Interpolation factor (0-1), higher = faster
 */
export function lerp(start, end, factor) {
  return start + (end - start) * factor;
}

/**
 * Lock/unlock scroll for interactive moments (like the rock drag)
 * @param {boolean} locked - Whether scroll should be locked
 */
export function setScrollLock(locked) {
  if (!lenis) return;
  
  if (locked) {
    lenis.stop();
  } else {
    lenis.start();
  }
}

/**
 * Scroll to a specific target
 * @param {string|HTMLElement} target - Target selector or element
 * @param {object} options - Scroll options
 */
export function scrollTo(target, options = {}) {
  if (!lenis) return;
  
  lenis.scrollTo(target, {
    offset: 0,
    duration: 1.5,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    ...options,
  });
}

/**
 * Destroy Lenis instance (cleanup)
 */
export function destroyScroll() {
  if (lenis) {
    lenis.destroy();
    lenis = null;
    console.log('✓ Lenis scroll destroyed');
  }
}
