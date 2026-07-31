# Quick Start — 5 Minute Test Drive

Get the portfolio running in demo mode in under 5 minutes.

## 1. Install Dependencies

```bash
npm install
```

**Time:** ~30 seconds

---

## 2. Start Dev Server

```bash
npm run dev
```

**Opens:** `http://localhost:5173`

**Time:** ~5 seconds

---

## 3. What You'll See

### Demo Mode (Current State)
- ✅ Smooth scroll with Lenis inertia
- ✅ 6 animated gradient "placeholder" sections (canopy → forest → waterfall → river → ocean)
- ✅ Parallax layers simulate camera movement
- ✅ Corner captions fade in/out at scroll positions
- ✅ Film grain overlay
- ✅ Custom scrollbar
- ✅ Debug panel (bottom-right) showing scroll progress per beat

**What's missing:** Actual video footage (currently using `PlaceholderScrub` components)

---

## 4. Test the Core Mechanic

### Scroll Behavior
1. **Slow scroll** — Notice how the gradient layers move at different speeds (parallax)
2. **Fast scroll** — Should feel smooth with inertia, not instant stop
3. **Mouse wheel** — Amplified scroll for cinematic feel
4. **Scroll up** — "Rewinds" the experience

### Captions
- Watch for text appearing in corners as you scroll
- Each caption is timed to a specific scroll range
- Notice the subtle slide + fade animation

### Debug Panel (Bottom-Right)
Shows scroll progress (0-100%) for each beat in development mode.

---

## 5. What to Check

### ✅ Working Correctly If:
- Scroll feels smooth and has inertia (not janky)
- Parallax layers move independently
- Captions appear/disappear cleanly
- No console errors
- Film grain is subtle and animating

### ⚠️ Issues If:
- Scroll is instant/no smoothing → Check Lenis initialized (`✓ Lenis smooth scroll initialized` in console)
- Captions don't appear → Check ScrollTrigger markers (uncomment `markers: true` in `CornerCaption.jsx`)
- Layout is broken → Check Tailwind loaded (inspect element, classes should have styles)

---

## 6. Next Steps

### Option A: Add Real Footage (Production Mode)
**Time:** 30-60 minutes

Follow **`SETUP.md`** to:
1. Generate/source 5 video clips (AI gen, stock, or self-shot)
2. Transcode with ffmpeg
3. Replace `PlaceholderScrub` with `VideoScrub` in `App.jsx`

**Result:** Full scroll-scrubbed video experience like Apple product pages.

---

### Option B: Customize Content (Keep Demo Mode)
**Time:** 10 minutes

Edit `src/App.jsx` to:
1. Change name, bio, project descriptions
2. Update contact links (email, GitHub, LinkedIn)
3. Adjust scroll distances (`h-[XXXvh]` values)

**Result:** Personalized demo-mode portfolio.

---

### Option C: Experiment with Scroll Feel
**Time:** 5 minutes

Edit `src/lib/scroll.js`:
```js
lenis = new Lenis({
  duration: 1.2,        // ← Try 0.8 (faster) or 1.8 (slower)
  wheelMultiplier: 1,   // ← Try 1.5 (amplified scroll)
});
```

Refresh browser to see changes.

---

## 7. Build for Production

Test the production build locally:

```bash
npm run build
npm run preview
```

**Opens:** `http://localhost:4173` (production preview)

**Check:**
- No console errors
- File size: dist/assets/index-[hash].js should be ~330 KB (112 KB gzipped)
- Scroll still feels smooth

---

## 8. Deploy to Vercel

```bash
# Install Vercel CLI (first time only)
npm install -g vercel

# Deploy
vercel
```

Follow prompts → Site will be live in ~30 seconds.

**Alternative:** Connect GitHub repo to Vercel dashboard for auto-deploy on push.

---

## Quick Reference

| Command | Action |
|---------|--------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run linter |

---

## Troubleshooting

### Port 5173 already in use?
```bash
# Kill the process or use a different port
npm run dev -- --port 3000
```

### Blank screen?
1. Check browser console for errors
2. Verify `npm install` completed successfully
3. Try clearing browser cache (Ctrl+Shift+R)

### Scroll not smooth?
1. Check console for `✓ Lenis smooth scroll initialized`
2. If missing, verify `lenis` package installed (`npm list lenis`)
3. Try hard refresh (Ctrl+Shift+R)

### Styles look broken?
1. Check Tailwind CSS loaded (inspect element, classes should have styles)
2. Verify `@tailwindcss/postcss` installed (`npm list @tailwindcss/postcss`)
3. Check `postcss.config.js` exists

---

## File You'll Edit Most

**`src/App.jsx`** — Add/remove sections, change content, tune scroll distances

**`src/index.css`** — Change colors, fonts, film grain

**`src/lib/scroll.js`** — Tune scroll feel

---

## Resources

- **Full docs:** `README.md`
- **Footage setup:** `SETUP.md`
- **Project structure:** `PROJECT_STRUCTURE.md`
- **GSAP docs:** https://greensock.com/docs/
- **Lenis docs:** https://github.com/darkroomengineering/lenis
- **Tailwind v4 docs:** https://tailwindcss.com/

---

**Ready to build? Start with `npm install && npm run dev` 🚀**
