# Forest Portfolio — Cinematic Video-Scrub Portfolio

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)
[![Vercel](https://img.shields.io/badge/deploy-vercel-black)](https://vercel.com)
[![React](https://img.shields.io/badge/react-19.2-61dafb)](https://reactjs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02)](https://greensock.com/gsap/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

A scroll-driven cinematic portfolio built with React, GSAP, and Lenis. The entire experience is controlled by scroll position, mapping the scrollbar to video playback frame-by-frame with zero lag.

**Technique:** Scroll-scrubbed video/footage (like Apple product pages), not procedural 3D. The "camera movement" is baked into pre-rendered footage — scrolling down plays the film forward, scrolling up rewinds it.

**Status:** Phase 1 Complete ✅ — [View Changelog](./CHANGELOG.md)

---

## 🎬 What Makes This Different

- **Footage IS the site** — full-bleed video with UI composited into the scene, not stacked on top
- **Diegetic interactivity** — elements feel like they belong inside the footage, not floating widgets
- **Spatial information** — text appears near what it describes, timed to scroll position
- **Film-grade continuity** — grain, color grading, and typography borrow from the footage aesthetic
- **Scroll-locked responsiveness** — currentTime lerping prevents stutter on fast scroll

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 18 + Vite |
| Smooth Scroll | Lenis (studio-freight) |
| Animation | GSAP + ScrollTrigger |
| Styling | Tailwind CSS |
| Fonts | Fraunces (display) + Space Grotesk (sans) + JetBrains Mono |
| Video Prep | ffmpeg (offline transcoding) |

**100% free/open-source, no paid APIs required.**

---

## 📦 Installation

```bash
cd forest-portfolio
npm install
npm run dev
```

The dev server will start at `http://localhost:5173`

---

## 🎥 Footage Assets

**Current Status:** The app runs in **DEMO MODE** with animated gradient placeholders.

### To Use Real Footage:

1. **Add video files** to `/public/footage/`:
   - `entry.mp4` — Forest canopy descent
   - `forest-floor.mp4` — Forest floor glide
   - `waterfall.mp4` — Waterfall descent
   - `river.mp4` — River glide
   - `open-water.mp4` — Open water pullback

2. **Replace PlaceholderScrub with VideoScrub** in `App.jsx`:
   ```jsx
   import VideoScrub from './components/footage/VideoScrub';
   
   // Replace:
   <PlaceholderScrub theme="canopy" ... />
   
   // With:
   <VideoScrub 
     src="/footage/entry.mp4"
     poster="/footage/entry-poster.jpg"
     onProgress={handleProgress('entry')}
     className="h-[400vh]"
   />
   ```

3. **Video specs:**
   - Codec: H.264 (MP4) or VP9 (WebM)
   - Resolution: 1920x1080 (4K optional)
   - Frame rate: 24-30fps
   - Duration: 8-15 seconds per clip

### Transcode with ffmpeg:
```bash
# MP4
ffmpeg -i input.mp4 -c:v libx264 -preset slow -crf 20 -vf scale=1920:1080 -r 30 output.mp4

# WebM
ffmpeg -i input.mp4 -c:v libvpx-vp9 -b:v 2M -vf scale=1920:1080 -r 30 output.webm
```

### Where to Get Footage:
- **AI Generation:** Runway, Luma, Pika, Kling (prompt: "cinematic drone flythrough forest handheld")
- **Stock:** Pexels, Pixabay (free), Artgrid (paid)
- **Self-shot:** Drone or gimbal-stabilized camera

See `/public/footage/README.md` for detailed asset specs.

---

## 🏛️ Site Structure

The experience is structured as **one continuous scroll-driven film** with six named beats:

| Beat | Section | Scroll Distance | Content |
|------|---------|----------------|---------|
| 1 | **Entry** | 400vh | Forest canopy descent + name/title |
| 2 | **Forest Floor** | 450vh | About bio |
| 3 | **The Rock** | 300vh | Interactive skills reveal (Phase 3) |
| 4 | **Waterfall** | 500vh | Selected work (projects 1-2) |
| 5 | **River** | 550vh | Selected work (projects 3-5) |
| 6 | **Open Water** | 350vh | Contact CTA |

**Total scroll distance:** ~2550vh (25.5× viewport heights)

---

## 🧩 Component Architecture

```
src/
├── lib/
│   └── scroll.js              # Lenis + GSAP ScrollTrigger sync
├── components/
│   ├── footage/
│   │   ├── VideoScrub.jsx     # Scroll-scrubbed video (Option A)
│   │   ├── FrameSequence.jsx  # Canvas image sequence (Option B, Phase 2)
│   │   └── PlaceholderScrub.jsx  # Demo mode animated placeholder
│   ├── captions/
│   │   └── CornerCaption.jsx  # Diegetic text overlays
│   ├── beats/
│   │   └── RockInteraction.jsx  # Interactive drag reveal (Phase 3)
│   └── ui/
│       └── ScrollCue.jsx      # "Scroll to fly" indicator
└── App.jsx                    # Main orchestration
```

---

## 🎯 Build Phases

### ✅ Phase 1: Core Infrastructure (COMPLETE)
- ✅ Project scaffold with Vite + React + Tailwind
- ✅ Lenis smooth scroll + GSAP ScrollTrigger sync
- ✅ VideoScrub component with currentTime lerping
- ✅ PlaceholderScrub for demo mode
- ✅ CornerCaption for diegetic text
- ✅ All six beats wired with placeholders
- ✅ Film grain overlay + custom scrollbar
- ✅ Scroll progress debug panel

### 🚧 Phase 2: Canvas Image Sequence (Next)
- [ ] FrameSequence component for frame-accurate sections
- [ ] Preloader with progress indicator
- [ ] Rock beat frame sequence assets
- [ ] Smooth handoff between video ↔ canvas modes

### 🚧 Phase 3: Rock Interaction
- [ ] GSAP Draggable integration
- [ ] Rock overlay with per-frame anchor table
- [ ] Scroll lock during drag
- [ ] Skills reveal animation
- [ ] Custom cursor affordance

### 🚧 Phase 4: Content Pass
- [ ] Replace placeholder text with real bio/projects
- [ ] Add actual project links and metrics
- [ ] Update contact information

### 🚧 Phase 5: Polish
- [ ] Color grade matching between footage and UI
- [ ] Custom cursor globally
- [ ] Typography rhythm tuning
- [ ] Easing curve refinement
- [ ] Reduced-motion fallback testing

### 🚧 Phase 6: Performance & Mobile
- [ ] Mobile-specific frame reduction
- [ ] Responsive caption positioning
- [ ] Touch scroll testing (iOS Safari, Android Chrome)
- [ ] Lighthouse optimization

### 🚧 Phase 7: Deploy
- [ ] Vercel deployment
- [ ] Analytics integration (optional)
- [ ] Custom domain setup

---

## 🔧 Configuration

### Smooth Scroll Settings
Edit `src/lib/scroll.js` to tune the scroll feel:
```js
lenis = new Lenis({
  duration: 1.2,          // Scroll duration (higher = slower)
  easing: (t) => ...,     // Easing function
  wheelMultiplier: 1,     // Mouse wheel sensitivity
  touchMultiplier: 2,     // Touch scroll sensitivity
});
```

### Video Scrub Smoothness
Edit lerp factor in `VideoScrub.jsx`:
```js
const newTime = lerp(current, target, 0.1);
// Higher = snappier (0.2), Lower = smoother (0.05)
```

### Scroll Distances
Adjust in `App.jsx`:
```jsx
<PlaceholderScrub className="h-[400vh]" />
// Change vh value to control scroll distance per beat
```

---

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```js
colors: {
  forest: {
    dark: '#0a1612',
    moss: '#2d4a3e',
    mist: '#8da899',
    light: '#c4d4cc',
  }
}
```

### Typography
Already using Google Fonts (see `index.css`):
- **Display:** Fraunces (serif, variable)
- **Sans:** Space Grotesk
- **Mono:** JetBrains Mono

Change in `tailwind.config.js` `fontFamily` section.

### Film Grain
Adjust in `index.css` `.film-grain::after`:
```css
opacity: 0.08; /* Grain intensity */
animation: grain 8s steps(10) infinite; /* Speed/choppiness */
```

---

## 📱 Mobile Considerations

- **Scroll scrubbing** works on mobile but test currentTime seeking on mid-range Android
- **Reduce frame count** for canvas sequences on mobile (detect via user agent or viewport)
- **Touch scroll** is disabled by default in Lenis (`smoothTouch: false`) for native feel
- **Prefers-reduced-motion** respected — falls back to static stills

---

## 🐛 Debugging

### Video not scrubbing smoothly?
1. Check console for `✓ Video loaded` message
2. Verify video `duration` is not 0 or Infinity
3. Test with a shorter video (~5s) first
4. Check that Lenis is syncing: `lenis.on('scroll', ScrollTrigger.update)` is in place

### Captions not appearing?
1. Uncomment `markers: true` in ScrollTrigger config in `CornerCaption.jsx`
2. Verify trigger selector matches section `id`
3. Check scroll position overlaps with caption's `start`/`end` range

### Scroll feels laggy?
1. Reduce Lenis `duration` (try 0.8)
2. Increase lerp factor in VideoScrub (try 0.15)
3. Check for console errors blocking RAF loop

---

## 📖 References

This build extracts techniques from:
- **GSAP ScrollTrigger docs:** [scrub parameter](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- **Lenis GitHub:** [studio-freight/lenis](https://github.com/studio-freight/lenis)
- **Apple product pages:** View source / inspect network tab for canvas image-sequence pattern
- **Awwwards scroll-scrub examples:** Search "scroll scrub video GSAP" on CodePen/GitHub

---

## 📄 License

MIT — Free to use, modify, and deploy.

---

## 🚀 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to Vercel dashboard for automatic deployments.

---

## 💬 Questions?

This is a demo/template. Replace placeholder content with your own:
- Name, bio, project descriptions in `App.jsx`
- Contact links (email, GitHub, LinkedIn)
- Favicon and meta tags in `index.html`

**Have fun building! 🌲✨**
