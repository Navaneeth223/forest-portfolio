# Setup Guide — Getting Started with Footage

## Quick Start (Current Demo Mode)

The app is ready to run in demo mode with animated placeholders:

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` to see the scroll-scrubbing mechanic with gradient placeholders.

---

## Adding Real Footage (Production Mode)

### Step 1: Generate or Source Footage

You need 5 video clips, each 8-15 seconds:

| Clip | Description | Mood |
|------|-------------|------|
| `entry.mp4` | Drone descending through forest canopy | Opening, mysterious |
| `forest-floor.mp4` | Low glide through trees | Intimate, grounded |
| `waterfall.mp4` | Descent alongside waterfall | Dynamic, energetic |
| `river.mp4` | Glide along creek → river | Flowing, meditative |
| `open-water.mp4` | Pull back over water mouth | Resolution, expansive |

#### Option A: AI Video Generation (Recommended for Speed)

Use **Runway**, **Luma**, **Pika**, **Kling**, or **Stable Video Diffusion**.

**Example prompt for Runway Gen-3:**
```
Cinematic drone footage flying through a misty forest at dawn, 
handheld camera movement with slight altitude drift, gentle 
banking on turns, natural imperfections, film grain, color 
grade: teal and orange, 4K resolution, 10 seconds
```

**Tips:**
- Request "handheld" or "drone operator" feel, not locked-off renders
- Add "film grain" and "color graded" to the prompt
- Generate multiple takes and pick the best
- Cost: ~$0.50-2.00 per 10-second clip depending on service

#### Option B: Stock Footage (Free or Paid)

**Free:**
- [Pexels](https://www.pexels.com/search/videos/forest%20drone/)
- [Pixabay](https://pixabay.com/videos/search/forest%20aerial/)

**Paid:**
- [Artgrid](https://artgrid.io/) — $299/year unlimited
- [Filmsupply](https://www.filmsupply.com/)

Search for: "forest drone POV", "aerial forest flythrough", "waterfall descent"

#### Option C: Self-Shot with Drone

If you have a DJI Mini or similar:
- Shoot in 4K 30fps, D-Log if available
- Handheld mode or add subtle gimbal imperfection in post
- Keep shots 10-15 seconds
- Grade footage for continuity before export

---

### Step 2: Transcode for Web

Your source footage likely needs optimization. Use **ffmpeg**:

#### Install ffmpeg:
- **Windows:** [Download from ffmpeg.org](https://ffmpeg.org/download.html) or `choco install ffmpeg`
- **macOS:** `brew install ffmpeg`
- **Linux:** `sudo apt install ffmpeg`

#### Transcode Commands:

**MP4 (H.264) — Primary format:**
```bash
ffmpeg -i input.mov -c:v libx264 -preset slow -crf 20 -vf scale=1920:1080 -r 30 -an entry.mp4
```

**WebM (VP9) — Fallback for better compression:**
```bash
ffmpeg -i input.mov -c:v libvpx-vp9 -b:v 2M -vf scale=1920:1080 -r 30 -an entry.webm
```

**Settings explained:**
- `-crf 20` — Quality (18-23 is ideal, lower = higher quality/size)
- `-vf scale=1920:1080` — Resize to 1080p (use `3840:2160` for 4K)
- `-r 30` — Frame rate (24-30fps recommended)
- `-an` — Remove audio (not needed for scroll-scrub)
- `-preset slow` — Slower encode for better compression

**Target file sizes:**
- 1080p, 10 seconds: 5-10 MB
- 4K, 10 seconds: 15-25 MB

Run this for all 5 clips, naming them `entry.mp4`, `forest-floor.mp4`, etc.

---

### Step 3: Add Files to Project

```bash
# Place all transcoded videos in public/footage/
public/footage/
├── entry.mp4
├── entry.webm
├── forest-floor.mp4
├── forest-floor.webm
├── waterfall.mp4
├── waterfall.webm
├── river.mp4
├── river.webm
├── open-water.mp4
└── open-water.webm
```

**Optional:** Create poster images (first frame of each video):
```bash
ffmpeg -i entry.mp4 -vframes 1 -q:v 2 entry-poster.jpg
```

---

### Step 4: Update App.jsx

Replace `PlaceholderScrub` components with `VideoScrub`:

**Before (Demo Mode):**
```jsx
<PlaceholderScrub 
  theme="canopy"
  onProgress={handleProgress('entry')}
  className="h-[400vh]"
/>
```

**After (Production Mode):**
```jsx
import VideoScrub from './components/footage/VideoScrub';

<VideoScrub 
  src="/footage/entry.mp4"
  poster="/footage/entry-poster.jpg"
  onProgress={handleProgress('entry')}
  className="h-[400vh]"
/>
```

Do this for all 5 sections (entry, forest-floor, waterfall, river, open-water).

**Full replacement example:**
```jsx
// At top of App.jsx
import VideoScrub from './components/footage/VideoScrub';

// In JSX (repeat for each section)
<section id="entry" className="relative">
  <VideoScrub 
    src="/footage/entry.mp4"
    poster="/footage/entry-poster.jpg"
    onProgress={handleProgress('entry')}
    className="h-[400vh]"
  />
  {/* Captions remain the same */}
</section>
```

---

### Step 5: Test Scrubbing

```bash
npm run dev
```

1. Visit `http://localhost:5173`
2. Scroll slowly — video should scrub frame-by-frame
3. Scroll fast — should remain smooth (no stutter)
4. Check console for `✓ Video loaded: X.XXs duration`

**Troubleshooting:**
- **Video doesn't scrub:** Check browser console for errors, verify file paths
- **Stutter on fast scroll:** Reduce `lerp` factor in `VideoScrub.jsx` (line 95: try `0.05`)
- **Video loads but stays black:** Check codec compatibility, re-encode with `-pix_fmt yuv420p`

---

### Step 6: Tune Scroll Distance

Each beat's `className="h-[XXXvh]"` controls how much scroll = full video playback.

- **Too fast scrub?** Increase vh value (e.g., `h-[600vh]`)
- **Too slow scrub?** Decrease vh value (e.g., `h-[300vh]`)

**Rule of thumb:** 400-500vh per 10-second clip feels natural.

---

## Optional: Generate Poster Images

Posters load instantly while video buffers:

```bash
# Extract first frame as poster
ffmpeg -i entry.mp4 -vframes 1 -q:v 2 entry-poster.jpg

# Do for all clips
for file in entry forest-floor waterfall river open-water; do
  ffmpeg -i ${file}.mp4 -vframes 1 -q:v 2 ${file}-poster.jpg
done
```

Then add to `VideoScrub`:
```jsx
<VideoScrub 
  src="/footage/entry.mp4"
  poster="/footage/entry-poster.jpg"  // ← Add this
  ...
/>
```

---

## Performance Tips

### For Mobile:
- Use 720p versions for mobile (detect via viewport width)
- Reduce scroll distance (lower vh values)
- Test on mid-range Android (Chrome) for currentTime seeking performance

### For 4K:
- Only use if targeting high-DPI displays
- Ensure hosting can handle bandwidth (Vercel supports this)
- Test on slower connections

### Lazy Loading:
The `preload="auto"` attribute in `VideoScrub.jsx` loads all videos upfront. For more beats:
- Change to `preload="metadata"` to only load on scroll proximity
- Or implement Intersection Observer to load per-section

---

## Next Phase: Canvas Image Sequence (Phase 2)

For pixel-exact interactive sections (like the rock), you'll extract frame sequences.

**Quick preview:**
```bash
# Extract 120 frames from a 4-second clip at 30fps
ffmpeg -i rock-clip.mp4 -vf fps=30 public/footage/rock/frame_%04d.webp -quality 85
```

Then use `FrameSequence.jsx` component (to be built in Phase 2).

---

## Ready to Deploy?

Once footage is in place and scrubbing feels perfect:

```bash
npm run build
vercel
```

---

**Questions?** See `README.md` for full documentation or open an issue.
