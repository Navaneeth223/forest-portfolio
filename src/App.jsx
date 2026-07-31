import { useEffect, useState } from 'react';
import { initScroll } from './lib/scroll';
import PlaceholderScrub from './components/footage/PlaceholderScrub';
// import VideoScrub from './components/footage/VideoScrub'; // Uncomment when footage is ready
import CornerCaption from './components/captions/CornerCaption';
import ScrollCue from './components/ui/ScrollCue';

/**
 * Main App - Cinematic Video-Scrub Portfolio
 * 
 * Structure: One continuous scroll-driven "film" with named beats
 * - Entry: Forest canopy descent
 * - Forest Floor: About section
 * - Rock: Interactive skills reveal (will add in Phase 3)
 * - Waterfall: Selected work part 1
 * - River: Selected work part 2
 * - Open Water: Contact
 */
function App() {
  const [scrollProgress, setScrollProgress] = useState({});

  useEffect(() => {
    // Initialize Lenis smooth scroll + GSAP ScrollTrigger sync
    const lenis = initScroll();
    
    // Cleanup on unmount
    return () => {
      if (lenis) lenis.destroy();
    };
  }, []);

  // Track progress for each beat
  const handleProgress = (beat) => (progress) => {
    setScrollProgress(prev => ({ ...prev, [beat]: progress }));
  };

  return (
    <div className="relative bg-forest-dark">
      {/* Scroll cue */}
      <ScrollCue />
      
      {/* BEAT 1: Entry - Forest Canopy Descent */}
      <section id="entry" className="relative">
        <PlaceholderScrub 
          theme="canopy"
          onProgress={handleProgress('entry')}
          className="h-[400vh]"
        />
        
        {/* Name + positioning caption */}
        <CornerCaption
          position="bottom-right"
          label="DEVELOPER / ENGINEER"
          title="Your Name"
          body="Full-stack developer crafting immersive digital experiences"
          trigger="#entry"
          start="top top+=20%"
          end="top top+=60%"
        />
      </section>

      {/* BEAT 2: Forest Floor - About */}
      <section id="forest-floor" className="relative">
        <PlaceholderScrub 
          theme="forest"
          onProgress={handleProgress('forest')}
          className="h-[450vh]"
        />
        
        {/* Bio caption - appears during natural pause */}
        <CornerCaption
          position="bottom-left"
          label="ABOUT"
          title="Kerala-based, globally minded"
          body="MERN full-stack developer with ~5 years building scalable applications. Currently at Druv360°, specializing in real-time systems, 3D web experiences, and cinematic interfaces."
          trigger="#forest-floor"
          start="top top+=30%"
          end="top top+=70%"
        />
      </section>

      {/* BEAT 3: The Rock - Skills Reveal (Interactive) */}
      {/* This will be built in Phase 3 with canvas sequence + drag interaction */}
      <section id="rock" className="relative">
        <PlaceholderScrub 
          theme="forest"
          onProgress={handleProgress('rock')}
          className="h-[300vh]"
        />
        
        {/* Skills preview caption (will be replaced by interactive reveal) */}
        <CornerCaption
          position="top-right"
          label="STACK"
          title="React · Node · MongoDB · Express"
          body="Django · PostgreSQL · Redis · WebSockets · AWS · Three.js · Flutter"
          trigger="#rock"
          start="top top+=35%"
          end="top top+=65%"
        />
      </section>

      {/* BEAT 4: Waterfall - Selected Work Part 1 */}
      <section id="waterfall" className="relative">
        <PlaceholderScrub 
          theme="waterfall"
          onProgress={handleProgress('waterfall')}
          className="h-[500vh]"
        />
        
        {/* Project 1: Real-time Job Portal */}
        <CornerCaption
          position="bottom-left"
          label="01 · REAL-TIME JOB PORTAL"
          title="Live on AWS"
          body="Django Channels + Redis WebSockets + JWT auth + Cloudinary. Real-time job matching with live notifications."
          trigger="#waterfall"
          start="top top+=20%"
          end="top top+=45%"
        />
        
        {/* Project 2: Bread Factory */}
        <CornerCaption
          position="bottom-right"
          label="02 · BREAD FACTORY"
          title="3D Product Configurator"
          body="Three.js + Firebase. Interactive 3D bread customization with real-time rendering and order management."
          trigger="#waterfall"
          start="top top+=55%"
          end="top top+=80%"
        />
      </section>

      {/* BEAT 5: River - Selected Work Part 2 */}
      <section id="river" className="relative">
        <PlaceholderScrub 
          theme="river"
          onProgress={handleProgress('river')}
          className="h-[550vh]"
        />
        
        {/* Project 3: Endless Forest */}
        <CornerCaption
          position="top-left"
          label="03 · ENDLESS FOREST"
          title="3D Open World"
          body="Unity/Unreal 3D exploration game. Procedural terrain generation with dynamic weather and day/night cycles."
          trigger="#river"
          start="top top+=15%"
          end="top top+=35%"
        />
        
        {/* Project 4: SnapPortfolio */}
        <CornerCaption
          position="top-right"
          label="04 · SNAPPORTFOLIO"
          title="Dynamic Portfolio Builder"
          body="React + Node + MongoDB. Drag-and-drop portfolio builder with live preview and custom domain support."
          trigger="#river"
          start="top top+=40%"
          end="top top+=60%"
        />
        
        {/* Project 5: StudySync */}
        <CornerCaption
          position="bottom-left"
          label="05 · STUDYSYNC"
          title="Collaborative Learning"
          body="MERN stack with WebSockets. Real-time study groups, shared whiteboards, and progress tracking."
          trigger="#river"
          start="top top+=65%"
          end="top top+=85%"
        />
      </section>

      {/* BEAT 6: Open Water - Contact */}
      <section id="open-water" className="relative">
        <PlaceholderScrub 
          theme="ocean"
          onProgress={handleProgress('ocean')}
          className="h-[350vh]"
        />
        
        {/* Contact CTA */}
        <div className="sticky top-0 h-screen flex items-center justify-center pointer-events-none">
          <div className="text-center z-10 pointer-events-auto opacity-0 animate-fade-in" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
            <h2 className="font-display text-4xl md:text-6xl font-semibold text-forest-light mb-6">
              Let's Build Something
            </h2>
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center font-mono text-sm">
              <a 
                href="mailto:your.email@example.com" 
                className="text-forest-mist hover:text-forest-light transition-colors underline decoration-forest-moss underline-offset-4"
              >
                your.email@example.com
              </a>
              <span className="hidden md:inline text-forest-moss">·</span>
              <a 
                href="https://github.com/yourusername" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-forest-mist hover:text-forest-light transition-colors underline decoration-forest-moss underline-offset-4"
              >
                GitHub
              </a>
              <span className="hidden md:inline text-forest-moss">·</span>
              <a 
                href="https://linkedin.com/in/yourprofile" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-forest-mist hover:text-forest-light transition-colors underline decoration-forest-moss underline-offset-4"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Debug progress indicator (remove in production) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 z-50 bg-forest-dark/90 backdrop-blur-sm px-4 py-3 rounded-lg border border-forest-moss/30 font-mono text-xs text-forest-mist">
          <div className="mb-1 text-forest-light font-semibold">Scroll Progress:</div>
          {Object.entries(scrollProgress).map(([beat, progress]) => (
            <div key={beat} className="flex justify-between gap-4">
              <span className="opacity-60">{beat}:</span>
              <span>{(progress * 100).toFixed(1)}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
