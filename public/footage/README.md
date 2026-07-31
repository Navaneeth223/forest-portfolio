# Footage Assets

This directory contains the video assets for the scroll-scrubbed portfolio.

## Required Assets

### Option A: Video Files (Recommended for most beats)
- `entry.mp4` - Forest canopy descent
- `forest-floor.mp4` - Forest floor glide
- `waterfall.mp4` - Waterfall descent with projects
- `river.mp4` - Creek and river glide
- `open-water.mp4` - Open water pullback

**Video Specs:**
- Codec: H.264 (MP4) or VP9/AV1 (WebM)
- Resolution: 1920x1080 or 3840x2160 for 4K
- Frame rate: 24-30fps
- Bitrate: 5-10 Mbps for 1080p, 15-25 Mbps for 4K
- Duration: 8-15 seconds per clip

**Transcode command (using ffmpeg):**
```bash
ffmpeg -i input.mp4 -c:v libx264 -preset slow -crf 20 -vf scale=1920:1080 -r 30 output.mp4
ffmpeg -i input.mp4 -c:v libvpx-vp9 -b:v 2M -vf scale=1920:1080 -r 30 output.webm
```

### Option B: Frame Sequences (For the rock interaction beat)
- `rock/frame_0001.webp` through `rock/frame_0120.webp`
- Rock overlay asset: `rock/rock-overlay.webp` (transparent PNG/WebP)
- Reveal asset: `rock/skills-reveal.webp`

**Extract frames command:**
```bash
ffmpeg -i rock-clip.mp4 -vf fps=30 rock/frame_%04d.webp -quality 85
```

## How to Generate/Source Footage

### Option 1: AI Video Generation (Runway, Luma, Pika, Kling)
Prompt example for forest flythrough:
> "Cinematic drone footage flying through a misty forest at dawn, handheld camera movement with slight altitude drift, gentle banking on turns, natural imperfections, film grain, color grade: teal and orange, 4K resolution"

### Option 2: Stock Footage
- Pexels (free): https://www.pexels.com/search/videos/forest%20drone/
- Pixabay (free): https://pixabay.com/videos/search/forest%20aerial/
- Artgrid (paid): https://artgrid.io/

### Option 3: Self-Shot Footage
Use a drone or gimbal-stabilized camera for authentic handheld/drone feel.

## Current Status
**⚠ DEMO MODE:** The app currently uses a solid color placeholder since no footage files are present. 

Add your video files to this directory and update the paths in `App.jsx` to activate video scrubbing.
