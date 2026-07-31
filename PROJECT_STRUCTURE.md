# Project Structure

Complete file tree with annotations for the cinematic video-scrub portfolio.

```
forest-portfolio/
│
├── public/                          # Static assets
│   ├── footage/                     # Video assets directory
│   │   └── README.md               # Footage specs & sourcing guide
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── components/                  # React components
│   │   ├── footage/                # Video/footage rendering
│   │   │   ├── VideoScrub.jsx     # Scroll-scrubbed <video> (Option A) ⭐
│   │   │   └── PlaceholderScrub.jsx  # Demo mode gradient placeholder
│   │   │   # Future: FrameSequence.jsx (canvas sequence, Phase 2)
│   │   │
│   │   ├── captions/               # Text overlay components
│   │   │   └── CornerCaption.jsx  # Diegetic corner text with scroll reveal
│   │   │
│   │   ├── beats/                  # Interactive beat components
│   │   │   # Future: RockInteraction.jsx (drag reveal, Phase 3)
│   │   │
│   │   └── ui/                     # UI elements
│   │       └── ScrollCue.jsx       # "Scroll to fly" indicator
│   │
│   ├── lib/                        # Core utilities
│   │   └── scroll.js              # Lenis + GSAP ScrollTrigger sync ⭐
│   │
│   ├── App.jsx                     # Main app orchestration ⭐
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global styles + Tailwind v4 config
│
├── index.html                      # HTML entry point
├── package.json                    # Dependencies
├── postcss.config.js               # PostCSS config for Tailwind v4
├── vite.config.js                  # Vite bundler config
│
├── README.md                       # Full documentation
├── SETUP.md                        # Footage setup guide
├── PROJECT_STRUCTURE.md            # This file
└── .gitignore                      # Git ignore rules (includes footage exclusion)
```

---

## Key Files Explained

### ⭐ Core Files (Start Here)

| File | Purpose | When to Edit |
|------|---------|-------------|
| **`src/App.jsx`** | Main orchestration — wires all beats together | Add/remove sections, change content, tune scroll distances |
| **`src/lib/scroll.js`** | Lenis + GSAP ScrollTrigger sync | Tune scroll feel (duration, easing, multipliers) |
| **`src/components/footage/VideoScrub.jsx`** | Scroll-to-video scrubbing component | Adjust lerp smoothing, debug scrubbing issues |
| **`src/index.css`** | Global styles + Tailwind v4 theme | Change colors, fonts, film grain intensity |

---

### Component Categories

#### 1. Footage Components (`src/components/footage/`)

Handle the "film" layer — full-bleed video rendering.

- **`VideoScrub.jsx`** — Production-ready scroll-scrubbed video (Option A)
  - Maps `scrollProgress` → `video.currentTime` with RAF lerping
  - Uses `video.requestVideoFrameCallback` where supported
  - Handles loading states, errors, poster images
  
- **`PlaceholderScrub.jsx`** — Demo mode placeholder
  - Animated gradients with parallax layers
  - Used when footage files aren't available yet
  - Simulates camera movement with transforms

**Future (Phase 2):**
- `FrameSequence.jsx` — Canvas-based frame-by-frame scrubbing (Option B)
  - For pixel-exact interactive sections like the rock
  - Preloads WebP/AVIF frame sequences
  - More expensive but frame-accurate

---

#### 2. Caption Components (`src/components/captions/`)

Diegetic text overlays that appear at specific scroll positions.

- **`CornerCaption.jsx`** — Main caption component
  - Positioned in viewport corners (top/bottom, left/right)
  - Animates in/out with GSAP ScrollTrigger
  - Includes label, title, body, and connector line
  - Timed to scroll progress windows (e.g., "20% - 60%")

**Usage:**
```jsx
<CornerCaption
  position="bottom-left"
  label="ABOUT"
  title="Kerala-based, globally minded"
  body="MERN full-stack developer..."
  trigger="#forest-floor"
  start="top top+=30%"
  end="top top+=70%"
/>
```

---

#### 3. Beat Components (`src/components/beats/`)

Interactive moments that break from passive scroll-scrubbing.

**Future (Phase 3):**
- `RockInteraction.jsx` — Draggable rock reveal
  - Canvas-rendered rock overlay
  - GSAP Draggable integration
  - Scroll lock during drag
  - Skills reveal underneath

---

#### 4. UI Components (`src/components/ui/`)

Non-diegetic interface elements.

- **`ScrollCue.jsx`** — Pulsing "scroll to fly" indicator
  - Appears on load
  - Fades out on first scroll
  - Pure visual affordance, no interaction

---

### Utility Files

#### `src/lib/scroll.js`

**Exports:**
- `initScroll()` — Initializes Lenis, syncs with ScrollTrigger
- `getLenis()` — Returns Lenis instance
- `getScrollProgress(element)` — Calculates 0-1 progress for element
- `lerp(start, end, factor)` — Smooth interpolation helper
- `setScrollLock(locked)` — Lock/unlock scroll (for interactions)
- `scrollTo(target, options)` — Programmatic scroll
- `destroyScroll()` — Cleanup

**Critical piece:** The `lenis.on('scroll', ScrollTrigger.update)` sync.

---

### Styling Files

#### `src/index.css`

**Structure:**
```css
@import "tailwindcss";

@theme { /* Tailwind v4 CSS variables */ }

@layer base { /* Global resets, scrollbar */ }

@layer utilities {
  .film-grain { /* Animated noise overlay */ }
  .cursor-grab-hover { /* Custom cursor */ }
  @keyframes grain { /* Film grain animation */ }
  @keyframes fade-in { /* Contact section fade */ }
  @media (prefers-reduced-motion) { /* Accessibility */ }
}
```

**Color palette (in `@theme`):**
- `--color-forest-dark`: #0a1612 (bg)
- `--color-forest-moss`: #2d4a3e (accents)
- `--color-forest-mist`: #8da899 (secondary text)
- `--color-forest-light`: #c4d4cc (primary text)

**Fonts:**
- Display: Fraunces (variable serif)
- Sans: Space Grotesk
- Mono: JetBrains Mono

---

### Config Files

#### `postcss.config.js`
```js
export default {
  plugins: {
    '@tailwindcss/postcss': {},  // Tailwind v4
    autoprefixer: {},
  },
}
```

#### `vite.config.js`
Default Vite + React config, no custom modifications needed.

---

## Build Output

```
dist/
├── index.html           # Minified HTML entry
├── assets/
│   ├── index-[hash].js   # Bundled React app
│   └── index-[hash].css  # Compiled Tailwind + custom CSS
└── footage/             # Copy of public/footage/ (if present)
```

**Build size (without footage):**
- JS: ~330 KB (112 KB gzipped) — includes React, GSAP, Lenis
- CSS: ~24 KB (5 KB gzipped)

**With footage (5 clips at 1080p):**
- Total: ~50-80 MB (videos dominate, JS/CSS negligible)

---

## Data Flow

### Scroll → Video Scrubbing

```
User scrolls
    ↓
Lenis smooth scroll updates
    ↓
ScrollTrigger.update() called
    ↓
ScrollTrigger onUpdate → targetTimeRef.current = progress * duration
    ↓
RAF loop → lerp(currentTime, targetTime, 0.1)
    ↓
video.currentTime = lerpedTime
    ↓
Browser seeks to frame
    ↓
requestVideoFrameCallback confirms frame painted (if supported)
```

**Key:** The lerp smoothing prevents stutter on fast scroll by gradually catching up to the target time instead of jumping directly.

---

## State Management

**No global state library needed.** Uses:
- React local state (`useState`) for loading/error states
- Refs (`useRef`) for animation values (don't trigger re-renders)
- GSAP for all scroll-linked animations

**Progress tracking:**
```jsx
const [scrollProgress, setScrollProgress] = useState({});

// In each beat:
<VideoScrub onProgress={(p) => setScrollProgress(prev => ({ ...prev, entry: p }))} />
```

Used only for debug panel in development mode.

---

## Naming Conventions

| Pattern | Example | Usage |
|---------|---------|-------|
| `PascalCase` | `VideoScrub.jsx` | React components |
| `camelCase` | `scroll.js` | Utilities, non-component files |
| `kebab-case` | `forest-floor.mp4` | Asset files |
| `SCREAMING_SNAKE` | `README.md` | Documentation |

---

## Adding a New Beat

1. **Add section in `App.jsx`:**
```jsx
<section id="new-beat" className="relative">
  <VideoScrub 
    src="/footage/new-beat.mp4"
    onProgress={handleProgress('newBeat')}
    className="h-[400vh]"
  />
  <CornerCaption
    position="bottom-left"
    label="NEW SECTION"
    title="Beat Title"
    body="Description..."
    trigger="#new-beat"
    start="top top+=30%"
    end="top top+=70%"
  />
</section>
```

2. **Add footage to `/public/footage/new-beat.mp4`**

3. **Tune scroll distance** (adjust `h-[XXXvh]`)

4. **Test scrubbing** and caption timing

---

## Performance Monitoring

**In development:**
- Debug panel (bottom-right) shows per-beat scroll progress
- Console logs: `✓ Video loaded`, `✓ Lenis initialized`, `✓ Using requestVideoFrameCallback`

**In production:**
- Remove `process.env.NODE_ENV === 'development'` checks
- Use Lighthouse to verify:
  - Largest Contentful Paint (LCP) < 2.5s
  - Cumulative Layout Shift (CLS) < 0.1
  - First Input Delay (FID) < 100ms

---

## Future Phases (Not Yet Implemented)

### Phase 2: Canvas Frame Sequence
- `src/components/footage/FrameSequence.jsx`
- Frame preloader with progress bar
- Handoff mechanism between video ↔ canvas modes

### Phase 3: Rock Interaction
- `src/components/beats/RockInteraction.jsx`
- GSAP Draggable setup
- Per-frame anchor table for rock positioning
- Skills reveal animation

### Phase 4-7: See `README.md` build phases

---

## Quick Reference Commands

```bash
# Development
npm run dev              # Start dev server (localhost:5173)

# Build
npm run build            # Production build to dist/
npm run preview          # Preview production build

# Linting
npm run lint             # Run oxlint

# Deployment
vercel                   # Deploy to Vercel (requires vercel CLI)
```

---

## Common Modification Scenarios

### Change Scroll Speed
**File:** `src/lib/scroll.js`
```js
lenis = new Lenis({
  duration: 1.2,  // ← Lower = faster scroll (try 0.8)
});
```

### Change Video Scrub Smoothness
**File:** `src/components/footage/VideoScrub.jsx` (line ~95)
```js
const newTime = lerp(current, target, 0.1);  // ← Higher = snappier (0.2)
```

### Change Color Palette
**File:** `src/index.css` (`@theme` block)
```css
--color-forest-dark: #0a1612;  /* Background */
--color-forest-light: #c4d4cc; /* Text */
```

### Change Scroll Distance Per Beat
**File:** `src/App.jsx`
```jsx
<VideoScrub className="h-[400vh]" />  // ← Increase for slower scrub
```

### Add New Caption
**File:** `src/App.jsx`
```jsx
<CornerCaption
  position="top-right"  // or bottom-left, etc.
  trigger="#section-id"
  start="top top+=20%"  // Caption appears
  end="top top+=80%"    // Caption disappears
  label="LABEL"
  title="Title Text"
  body="Body text..."
/>
```

---

**For full documentation, see `README.md`**  
**For footage setup, see `SETUP.md`**
