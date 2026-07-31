import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lerp } from '../../lib/scroll';

gsap.registerPlugin(ScrollTrigger);

/**
 * VideoScrub - Scroll-scrubbed video component (Option A)
 * 
 * Maps scroll position to video.currentTime with smooth interpolation.
 * This is the technique most award-site "scroll to scrub video" builds use.
 * 
 * Core technique:
 * - On scroll, calculate target currentTime = (scrollProgress * video.duration)
 * - Use RAF loop to lerp currentTime toward target (prevents stutter on fast scroll)
 * - Use video.requestVideoFrameCallback where supported for precise frame timing
 * 
 * @param {string} src - Video source URL (.mp4 or .webm)
 * @param {string} poster - Poster image URL
 * @param {function} onProgress - Callback with current progress (0-1)
 * @param {object} scrollTriggerConfig - ScrollTrigger configuration override
 */
export default function VideoScrub({ 
  src, 
  poster,
  onProgress,
  scrollTriggerConfig = {},
  className = ''
}) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(null);
  
  // Animation state refs (don't trigger re-renders)
  const targetTimeRef = useRef(0);
  const currentTimeRef = useRef(0);
  const rafIdRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    
    if (!video || !container) return;

    // Video loaded handler
    const handleLoadedMetadata = () => {
      console.log(`✓ Video loaded: ${video.duration.toFixed(2)}s duration`);
      setIsLoaded(true);
      
      // Seek to first frame
      video.currentTime = 0;
    };

    const handleError = (e) => {
      console.error('Video load error:', e);
      setError('Failed to load video');
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('error', handleError);

    // Wait for video to be loaded before setting up ScrollTrigger
    if (!isLoaded) {
      return () => {
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
        video.removeEventListener('error', handleError);
      };
    }

    // ScrollTrigger setup - drives the scrubbing
    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      ...scrollTriggerConfig,
      onUpdate: (self) => {
        // Update target time based on scroll progress
        targetTimeRef.current = self.progress * video.duration;
        
        // Call progress callback if provided
        if (onProgress) {
          onProgress(self.progress);
        }
      },
    });

    // RAF loop for smooth currentTime interpolation
    // This prevents stutter on fast scroll by lerping toward the target
    const updateVideoTime = () => {
      if (!video) return;
      
      const target = targetTimeRef.current;
      const current = currentTimeRef.current;
      
      // Lerp factor: higher = snappier response, lower = smoother
      // 0.1 is a good balance for scroll-scrubbing
      const newTime = lerp(current, target, 0.1);
      currentTimeRef.current = newTime;
      
      // Only update if there's a meaningful difference
      // Reduces unnecessary seeks
      if (Math.abs(video.currentTime - newTime) > 0.016) { // ~1 frame at 60fps
        video.currentTime = newTime;
      }
      
      rafIdRef.current = requestAnimationFrame(updateVideoTime);
    };

    // Use requestVideoFrameCallback for precise frame timing where supported
    // Fallback to RAF loop on browsers that don't support it
    if ('requestVideoFrameCallback' in HTMLVideoElement.prototype) {
      const updateWithFrameCallback = () => {
        video.requestVideoFrameCallback(() => {
          const target = targetTimeRef.current;
          const current = currentTimeRef.current;
          const newTime = lerp(current, target, 0.1);
          currentTimeRef.current = newTime;
          
          if (Math.abs(video.currentTime - newTime) > 0.016) {
            video.currentTime = newTime;
          }
          
          updateWithFrameCallback();
        });
      };
      updateWithFrameCallback();
      console.log('✓ Using requestVideoFrameCallback for frame-precise scrubbing');
    } else {
      rafIdRef.current = requestAnimationFrame(updateVideoTime);
      console.log('✓ Using RAF loop for video scrubbing');
    }

    // Cleanup
    return () => {
      trigger.kill();
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('error', handleError);
    };
  }, [isLoaded, onProgress, scrollTriggerConfig]);

  return (
    <div 
      ref={containerRef} 
      className={`relative w-full ${className}`}
      style={{ height: '500vh' }} // Default scroll distance - override via className
    >
      {/* Fixed video viewport */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden film-grain">
        <video
          ref={videoRef}
          className="absolute top-0 left-0 w-full h-full object-cover"
          poster={poster}
          preload="auto"
          playsInline
          muted
        >
          <source src={src} type="video/mp4" />
          <source src={src.replace('.mp4', '.webm')} type="video/webm" />
          Your browser does not support video scrubbing.
        </video>
        
        {/* Loading indicator */}
        {!isLoaded && !error && (
          <div className="absolute inset-0 flex items-center justify-center bg-forest-dark/80">
            <div className="text-center">
              <div className="w-12 h-12 border-2 border-forest-mist border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-forest-mist font-mono text-sm">Loading footage...</p>
            </div>
          </div>
        )}
        
        {/* Error state */}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-forest-dark">
            <div className="text-center max-w-md px-6">
              <p className="text-red-400 font-mono text-sm mb-2">⚠ {error}</p>
              <p className="text-forest-mist text-xs">
                Check that video files exist at: <code className="text-forest-light">{src}</code>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
