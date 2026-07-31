import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * PlaceholderScrub - Animated placeholder for footage sections
 * 
 * Used during development before actual video assets are ready.
 * Simulates camera movement with gradient shifts and parallax layers.
 * 
 * @param {function} onProgress - Callback with current progress (0-1)
 * @param {string} theme - Visual theme: 'canopy', 'forest', 'waterfall', 'river', 'ocean'
 */
export default function PlaceholderScrub({ 
  onProgress,
  theme = 'forest',
  className = ''
}) {
  const containerRef = useRef(null);
  const layer1Ref = useRef(null);
  const layer2Ref = useRef(null);
  const layer3Ref = useRef(null);

  const themes = {
    canopy: {
      gradient: 'from-emerald-950 via-emerald-900 to-emerald-800',
      label: 'CANOPY DESCENT',
    },
    forest: {
      gradient: 'from-green-950 via-green-900 to-green-800',
      label: 'FOREST FLOOR',
    },
    waterfall: {
      gradient: 'from-cyan-950 via-blue-950 to-slate-900',
      label: 'WATERFALL',
    },
    river: {
      gradient: 'from-blue-950 via-slate-900 to-slate-800',
      label: 'RIVER GLIDE',
    },
    ocean: {
      gradient: 'from-slate-900 via-slate-800 to-slate-700',
      label: 'OPEN WATER',
    },
  };

  const currentTheme = themes[theme] || themes.forest;

  useEffect(() => {
    const container = containerRef.current;
    const layer1 = layer1Ref.current;
    const layer2 = layer2Ref.current;
    const layer3 = layer3Ref.current;
    
    if (!container || !layer1 || !layer2 || !layer3) return;

    // ScrollTrigger for parallax layers
    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        
        // Parallax movement - different speeds for depth
        gsap.set(layer1, { y: progress * -200 });
        gsap.set(layer2, { y: progress * -400 });
        gsap.set(layer3, { y: progress * -600 });
        
        // Rotation for camera movement feel
        gsap.set(layer1, { rotation: progress * 5 - 2.5 });
        gsap.set(layer2, { rotation: progress * -3 });
        
        // Opacity shift for depth fade
        gsap.set(layer1, { opacity: 1 - progress * 0.3 });
        gsap.set(layer3, { opacity: 0.6 + progress * 0.4 });
        
        if (onProgress) {
          onProgress(progress);
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [onProgress]);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full ${className}`}
      style={{ height: '500vh' }}
    >
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden film-grain">
        {/* Parallax layers */}
        <div className={`absolute inset-0 bg-gradient-to-b ${currentTheme.gradient}`}>
          {/* Layer 3 - Background */}
          <div
            ref={layer3Ref}
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage: `radial-gradient(circle at 30% 50%, rgba(255,255,255,0.03) 0%, transparent 50%)`,
            }}
          />
          
          {/* Layer 2 - Midground */}
          <div
            ref={layer2Ref}
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: `radial-gradient(circle at 70% 30%, rgba(255,255,255,0.05) 0%, transparent 40%)`,
            }}
          />
          
          {/* Layer 1 - Foreground */}
          <div
            ref={layer1Ref}
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `radial-gradient(ellipse at 50% 80%, rgba(0,0,0,0.3) 0%, transparent 60%)`,
            }}
          />
          
          {/* Theme label watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
            <div className="font-mono text-xs tracking-widest text-forest-mist/20 mb-4">
              DEMO MODE
            </div>
            <h3 className="font-display text-4xl md:text-6xl font-bold text-forest-mist/10">
              {currentTheme.label}
            </h3>
            <div className="font-mono text-xs tracking-wide text-forest-mist/20 mt-4 max-w-sm">
              Add footage to <code>/public/footage/</code> and replace with VideoScrub component
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
