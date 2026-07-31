# Scroll Map — Beat-by-Beat Navigation

Visual guide to the scroll-driven narrative structure showing which content appears at which scroll positions.

---

## Overview

**Total Scroll Distance:** ~2,550vh (25.5× viewport heights)  
**Duration (at avg scroll speed):** ~90-120 seconds  
**Beats:** 6 distinct sections  
**Captions:** 10 timed text overlays

---

## Beat Map

```
┌────────────────────────────────────────────────────────────┐
│                                                            │
│  START (0vh)                                              │
│  ────────────────────────────────────────────────────────  │
│                                                            │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ BEAT 1: ENTRY — Forest Canopy Descent              │  │
│  │ Scroll Distance: 400vh                              │  │
│  │ Footage Theme: Canopy (emerald greens)              │  │
│  │                                                      │  │
│  │ [0-80vh]     Scroll cue: "Scroll to fly"           │  │
│  │ [80-240vh]   Caption appears (bottom-right):        │  │
│  │              Name + "Full-stack developer..."       │  │
│  │ [240-400vh]  Caption fades out, continue descent    │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  ────────────────────────────────────────────────────────  │
│  (400vh)                                                   │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ BEAT 2: FOREST FLOOR — About                       │  │
│  │ Scroll Distance: 450vh (total: 850vh)              │  │
│  │ Footage Theme: Forest floor (deep greens)          │  │
│  │                                                      │  │
│  │ [135-315vh]  Caption appears (bottom-left):         │  │
│  │              "ABOUT"                                 │  │
│  │              "Kerala-based, globally minded"         │  │
│  │              Bio text (MERN, ~5 years, Druv360°)    │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  ────────────────────────────────────────────────────────  │
│  (850vh)                                                   │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ BEAT 3: THE ROCK — Skills Reveal                   │  │
│  │ Scroll Distance: 300vh (total: 1,150vh)            │  │
│  │ Footage Theme: Forest floor (pause/hold)           │  │
│  │                                                      │  │
│  │ [105-195vh]  Caption appears (top-right):           │  │
│  │              "STACK"                                 │  │
│  │              React · Node · MongoDB · Express...     │  │
│  │                                                      │  │
│  │ [TBD Phase 3] Interactive drag-to-reveal rock       │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  ────────────────────────────────────────────────────────  │
│  (1,150vh)                                                 │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ BEAT 4: WATERFALL — Selected Work Part 1           │  │
│  │ Scroll Distance: 500vh (total: 1,650vh)            │  │
│  │ Footage Theme: Waterfall (cyan/blue tones)         │  │
│  │                                                      │  │
│  │ [100-225vh]  Caption 1 (bottom-left):               │  │
│  │              "01 · REAL-TIME JOB PORTAL"            │  │
│  │              Django Channels + Redis...              │  │
│  │                                                      │  │
│  │ [275-400vh]  Caption 2 (bottom-right):              │  │
│  │              "02 · BREAD FACTORY"                   │  │
│  │              Three.js + Firebase...                  │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  ────────────────────────────────────────────────────────  │
│  (1,650vh)                                                 │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ BEAT 5: RIVER — Selected Work Part 2               │  │
│  │ Scroll Distance: 550vh (total: 2,200vh)            │  │
│  │ Footage Theme: River (blue/slate tones)            │  │
│  │                                                      │  │
│  │ [82-192vh]   Caption 3 (top-left):                  │  │
│  │              "03 · ENDLESS FOREST"                  │  │
│  │              Unity/Unreal 3D...                      │  │
│  │                                                      │  │
│  │ [220-330vh]  Caption 4 (top-right):                 │  │
│  │              "04 · SNAPPORTFOLIO"                   │  │
│  │              React + Node...                         │  │
│  │                                                      │  │
│  │ [357-467vh]  Caption 5 (bottom-left):               │  │
│  │              "05 · STUDYSYNC"                       │  │
│  │              MERN + WebSockets...                    │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  ────────────────────────────────────────────────────────  │
│  (2,200vh)                                                 │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ BEAT 6: OPEN WATER — Contact                       │  │
│  │ Scroll Distance: 350vh (total: 2,550vh)            │  │
│  │ Footage Theme: Ocean (slate/gray tones)            │  │
│  │                                                      │  │
│  │ [All]        Centered contact CTA:                  │  │
│  │              "Let's Build Something"                 │  │
│  │              Email · GitHub · LinkedIn               │  │
│  │              (Fades in after reaching this beat)     │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  END (2,550vh)                                            │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

## Caption Timing Reference

| Caption | Beat | Position | Start | End | Content |
|---------|------|----------|-------|-----|---------|
| **Entry name** | Entry | bottom-right | 20% | 60% | Name + positioning |
| **About bio** | Forest Floor | bottom-left | 30% | 70% | Bio + experience |
| **Stack** | Rock | top-right | 35% | 65% | Tech stack list |
| **Project 1** | Waterfall | bottom-left | 20% | 45% | Real-time Job Portal |
| **Project 2** | Waterfall | bottom-right | 55% | 80% | Bread Factory |
| **Project 3** | River | top-left | 15% | 35% | Endless Forest |
| **Project 4** | River | top-right | 40% | 60% | SnapPortfolio |
| **Project 5** | River | bottom-left | 65% | 85% | StudySync |
| **Contact CTA** | Open Water | center | static | static | Email + links |

**Note:** Percentages are relative to each beat's scroll distance, not total scroll.

---

## Scroll Distance Per Beat

| Beat | vh Distance | % of Total | Footage Type |
|------|-------------|------------|--------------|
| Entry | 400vh | 15.7% | Video/Placeholder |
| Forest Floor | 450vh | 17.6% | Video/Placeholder |
| Rock | 300vh | 11.8% | Video/Canvas (Phase 3) |
| Waterfall | 500vh | 19.6% | Video/Placeholder |
| River | 550vh | 21.6% | Video/Placeholder |
| Open Water | 350vh | 13.7% | Video/Placeholder |
| **Total** | **2,550vh** | **100%** | — |

---

## Tuning Scroll Distances

To adjust how fast/slow a beat scrubs:

**File:** `src/App.jsx`

```jsx
<VideoScrub className="h-[400vh]" />  // ← Change this value
```

**Guidelines:**
- **Faster scrub:** Lower vh (e.g., `h-[300vh]`)
- **Slower scrub:** Higher vh (e.g., `h-[600vh]`)
- **Rule of thumb:** 400-500vh per 10-second clip feels natural

**Example:** If your waterfall clip is 8 seconds and feels too fast at 500vh, increase to 650vh.

---

## Caption Positioning

### Corner System

```
┌──────────────────────────────┐
│  top-left       top-right    │
│                              │
│                              │
│                              │
│                              │
│  bottom-left    bottom-right │
└──────────────────────────────┘
```

**Usage in `App.jsx`:**
```jsx
<CornerCaption
  position="bottom-left"  // or top-left, top-right, bottom-right
  trigger="#section-id"   // Which beat to track
  start="top top+=30%"    // When caption appears (30% into beat)
  end="top top+=70%"      // When caption disappears (70% into beat)
  ...
/>
```

### Timing Format

GSAP ScrollTrigger uses this format for `start` and `end`:

```
"trigger-position scroller-position"
```

**Examples:**
- `"top top"` — Caption appears when beat enters viewport top
- `"top top+=50%"` — Caption appears when beat is 50% scrolled through
- `"bottom bottom"` — Caption appears when beat exits viewport

**Common patterns:**
- **Early reveal:** `start="top top+=20%"`, `end="top top+=50%"`
- **Mid-beat:** `start="top top+=35%"`, `end="top top+=65%"`
- **Late reveal:** `start="top top+=60%"`, `end="top top+=90%"`

---

## Scroll Progress Debugging

### Development Panel (Bottom-Right)

Shows real-time progress for each beat:

```
┌─────────────────────┐
│ Scroll Progress:    │
│ entry: 45.2%        │
│ forest: 0.0%        │
│ rock: 0.0%          │
│ waterfall: 0.0%     │
│ river: 0.0%         │
│ ocean: 0.0%         │
└─────────────────────┘
```

**To enable ScrollTrigger markers:**

**File:** `src/components/captions/CornerCaption.jsx` (line ~40)

```jsx
scrollTrigger: {
  trigger,
  start,
  end,
  scrub: true,
  markers: true,  // ← Uncomment this line
}
```

**Result:** Visual markers show trigger start/end points on page.

---

## Navigation Shortcuts (Future Enhancement)

**Potential addition (not yet implemented):**

```jsx
// Jump to beat programmatically
scrollTo('#waterfall', { duration: 1.5 })

// Keyboard shortcuts
ArrowDown/Space → Scroll forward
ArrowUp → Scroll backward
Home → Jump to Entry
End → Jump to Contact
```

**To implement:** Use `scrollTo()` from `lib/scroll.js` with keyboard event listeners.

---

## Mobile Considerations

### Scroll Distances
- **Desktop:** Full distances (400-550vh)
- **Mobile (optional optimization):** Reduce by 20-30%
  - Shorter scroll = faster scrub
  - Compensates for smaller screens

**Implementation:**
```jsx
<VideoScrub 
  className={`${isMobile ? 'h-[320vh]' : 'h-[400vh]'}`} 
/>
```

### Caption Timing
- Keep caption windows slightly longer on mobile (harder to read while scrolling)
- Adjust `start`/`end` ranges: `30-70%` → `25-75%`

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
    position="top-left"
    label="NEW SECTION"
    title="Beat Title"
    body="Description..."
    trigger="#new-beat"
    start="top top+=30%"
    end="top top+=70%"
  />
</section>
```

2. **Update total scroll distance** in this document
3. **Add footage** to `/public/footage/new-beat.mp4`
4. **Test caption timing** with markers enabled

---

## Performance Impact

### Scroll Distance vs Performance

**Longer scroll distances** (higher vh):
- ✅ Smoother scrubbing (more scroll = slower video playback)
- ✅ Easier to read captions (on screen longer)
- ⚠️ Longer total page (may feel too slow on fast connections)

**Shorter scroll distances** (lower vh):
- ✅ Faster-paced experience
- ✅ Shorter total page (less scrolling required)
- ⚠️ Harder to scrub precisely (fast scroll = jumpy video)
- ⚠️ Captions harder to read (less time on screen)

**Sweet spot:** 400-500vh per 10-second clip

---

## Example User Journey

**Typical scroll session:**

1. **[0s]** Land on Entry beat, see scroll cue
2. **[10s]** Scroll down, canopy descent begins, name appears
3. **[25s]** Reach Forest Floor, bio caption appears
4. **[40s]** Continue to Rock beat, skills caption
5. **[50s]** Enter Waterfall, project 1 appears
6. **[65s]** Project 2 appears
7. **[80s]** River glide, projects 3-5
8. **[105s]** Open Water, contact CTA
9. **[110s]** Finish scroll, can scroll up to "rewind"

**Total scroll time:** ~90-120 seconds (varies by scroll speed)

---

**For implementation details, see `PROJECT_STRUCTURE.md`**  
**For tuning scroll feel, see `README.md` Configuration section**
