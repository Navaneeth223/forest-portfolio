# Deployment Guide

Complete guide for deploying the Forest Portfolio to Vercel and GitHub.

---

## Prerequisites

- [x] Node.js 20+ installed
- [x] Git installed
- [ ] GitHub account
- [ ] Vercel account (free tier is fine)

---

## Method 1: Deploy via Vercel CLI (Fastest)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

Follow the prompts to authenticate.

### Step 3: Deploy

From the `forest-portfolio` directory:

```bash
vercel
```

**First deployment prompts:**
1. Set up and deploy? → `Y`
2. Which scope? → Choose your account
3. Link to existing project? → `N`
4. What's your project's name? → `forest-portfolio` (or custom name)
5. In which directory is your code located? → `./` (press Enter)

**Settings detected automatically:**
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### Step 4: Deploy to Production

After the initial deploy, run:

```bash
vercel --prod
```

**Result:** Your site will be live at `https://forest-portfolio-<hash>.vercel.app`

---

## Method 2: Deploy via Vercel Dashboard (Recommended for GitHub Integration)

### Step 1: Push to GitHub

See [GitHub Setup](#github-setup) section below first.

### Step 2: Connect to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your GitHub repo
4. Configure project:
   - **Framework Preset:** Vite
   - **Root Directory:** `./` (or leave default)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
5. Click **"Deploy"**

### Step 3: Automatic Deployments

Every push to `main` branch will trigger:
- ✅ Automatic build
- ✅ Automatic deployment
- ✅ Unique preview URL

**Branch deployments:**
- `main` → Production (`yoursite.vercel.app`)
- Other branches → Preview (`yoursite-<branch>.vercel.app`)

---

## GitHub Setup

### Step 1: Initialize Git (if not already)

```bash
cd forest-portfolio
git init
```

### Step 2: Create Repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `forest-portfolio` (or custom)
3. Description: "Cinematic scroll-driven portfolio with video scrubbing"
4. Visibility: Public or Private
5. **DO NOT** initialize with README (we already have one)
6. Click **"Create repository"**

### Step 3: Connect Local Repo to GitHub

```bash
# Add remote
git remote add origin https://github.com/YOUR_USERNAME/forest-portfolio.git

# Verify
git remote -v
```

### Step 4: Initial Commit and Push

```bash
# Add all files
git add .

# Commit
git commit -m "Initial commit: Phase 1 complete - Core infrastructure"

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note:** If you have a `.git` directory already, skip `git init`.

---

## Environment Variables (if needed)

### For Analytics or External Services

If you add analytics (Plausible, Fathom, etc.) or other services requiring API keys:

**File:** Create `.env.local` (already in `.gitignore`)

```bash
VITE_ANALYTICS_ID=your-id-here
VITE_API_ENDPOINT=https://api.example.com
```

**In Vercel Dashboard:**
1. Go to Project Settings → Environment Variables
2. Add each variable
3. Choose environment: Production, Preview, or Both
4. Save

**Access in code:**
```js
const analyticsId = import.meta.env.VITE_ANALYTICS_ID
```

**Important:** Prefix all env vars with `VITE_` to expose them to the browser.

---

## Custom Domain Setup

### Step 1: Add Domain in Vercel

1. Go to Project Settings → Domains
2. Enter your domain (e.g., `yourname.com`)
3. Click **"Add"**

### Step 2: Configure DNS

Vercel will show DNS records to add. Two options:

**Option A: Use Vercel Nameservers (Recommended)**
1. Copy nameservers from Vercel
2. Update at your domain registrar (GoDaddy, Namecheap, etc.)
3. Wait for DNS propagation (5 mins - 48 hours)

**Option B: CNAME Record**
1. Add CNAME record: `www` → `cname.vercel-dns.com`
2. Add A record: `@` → `76.76.21.21`
3. Wait for DNS propagation

### Step 3: Enable HTTPS

Vercel automatically provisions SSL certificates. No action needed.

---

## Build Configuration

### Vercel Settings (vercel.json)

Already configured in `vercel.json`:

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "headers": [
    // Cache footage and assets for 1 year
    { "source": "/footage/(.*)", "Cache-Control": "max-age=31536000" },
    { "source": "/assets/(.*)", "Cache-Control": "max-age=31536000" }
  ]
}
```

### Node Version

Specified in `.nvmrc`: Node 20

Vercel will automatically use this version.

---

## Pre-Deployment Checklist

### ✅ Before Pushing to GitHub

- [ ] Remove any sensitive data (API keys, emails, etc.)
- [ ] Test build locally: `npm run build`
- [ ] Test production preview: `npm run preview`
- [ ] Update `package.json` metadata (name, description, author)
- [ ] Replace placeholder content in `App.jsx` (name, bio, contact links)
- [ ] Update favicon (`public/favicon.svg`)
- [ ] Update meta tags in `index.html`

### ✅ Before Deploying to Vercel

- [ ] Verify `.gitignore` excludes `node_modules`, `dist`, `.env.local`
- [ ] Add footage files (or keep demo mode)
- [ ] Test all links (email, GitHub, LinkedIn)
- [ ] Check responsive design (mobile, tablet)
- [ ] Test scroll performance on different browsers

---

## Deployment Commands

### Local Testing

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

### Vercel Deployment

```bash
# Deploy to preview (staging)
vercel

# Deploy to production
vercel --prod

# Check deployment status
vercel ls

# View logs
vercel logs <deployment-url>
```

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-beat

# Make changes, then commit
git add .
git commit -m "Add new beat: Mountain descent"

# Push to GitHub
git push origin feature/new-beat

# Merge to main (via PR or locally)
git checkout main
git merge feature/new-beat
git push origin main
```

---

## Post-Deployment

### Step 1: Verify Live Site

1. Check all beats load correctly
2. Test scroll scrubbing
3. Verify captions appear at correct positions
4. Test on mobile devices
5. Check all links work

### Step 2: Performance Audit

Run Lighthouse in Chrome DevTools:

```
1. Open site in Chrome
2. Press F12 (DevTools)
3. Go to Lighthouse tab
4. Click "Analyze page load"
```

**Target scores:**
- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+

### Step 3: Share & Monitor

- Share URL on social media (test Open Graph preview)
- Monitor Vercel Analytics (free tier available)
- Watch for errors in Vercel dashboard

---

## Troubleshooting

### Build Fails on Vercel

**Error:** `Module not found` or `Cannot find package`

**Fix:**
```bash
# Ensure package-lock.json is committed
git add package-lock.json
git commit -m "Add package-lock.json"
git push
```

### Footage Not Loading

**Error:** 404 on video files

**Fix:** Ensure footage files are in `public/footage/`, not `src/`

```bash
# Correct structure
public/
  footage/
    entry.mp4
    forest-floor.mp4
    ...
```

### Environment Variables Not Working

**Error:** `undefined` when accessing `import.meta.env.VITE_*`

**Fix:**
1. Verify variable is prefixed with `VITE_`
2. Check it's added in Vercel dashboard
3. Redeploy after adding env vars

### Custom Domain Not Working

**Error:** DNS resolution failing

**Fix:**
1. Wait 24-48 hours for DNS propagation
2. Verify DNS records at [whatsmydns.net](https://www.whatsmydns.net/)
3. Try incognito mode / clear DNS cache

### Slow Video Loading

**Issue:** Videos take too long to load

**Fix:**
1. Transcode to lower bitrate (see `SETUP.md`)
2. Reduce resolution (1080p → 720p)
3. Enable Vercel Edge Network (automatic)
4. Add `preload="metadata"` instead of `"auto"`

---

## Vercel Project Settings

### Recommended Settings

**General:**
- Framework: Vite
- Node Version: 20.x (from `.nvmrc`)
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`

**Environment Variables:**
- None required for demo mode
- Add analytics keys if using third-party services

**Domains:**
- Production: `yoursite.vercel.app` (or custom domain)
- Preview: Auto-generated for each branch

**Git:**
- Production Branch: `main`
- Preview Branches: All branches
- Ignored Branches: None (or specify)

---

## GitHub Repository Settings

### Recommended Settings

**Repository Name:** `forest-portfolio`

**Description:** 
```
Cinematic scroll-driven portfolio with video scrubbing. Built with React, GSAP, and Lenis.
```

**Topics (tags):**
```
portfolio scroll-scrubbing gsap lenis vite react video cinematic
```

**Branch Protection (optional):**
- Require pull request reviews before merging
- Require status checks (CI) to pass

**GitHub Pages (optional):**
Can also deploy to GitHub Pages as alternative to Vercel (see below).

---

## Alternative: Deploy to GitHub Pages

### Setup

1. Install `gh-pages`:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json` scripts:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

3. Add `base` to `vite.config.js`:
```js
export default defineConfig({
  base: '/forest-portfolio/',
  // ... rest of config
})
```

4. Deploy:
```bash
npm run deploy
```

**Result:** Site at `https://YOUR_USERNAME.github.io/forest-portfolio/`

**Note:** Vercel is recommended over GitHub Pages for better caching and edge performance.

---

## Monitoring & Analytics

### Vercel Analytics (Free)

Enable in Vercel dashboard:
1. Go to Project → Analytics
2. Enable Web Analytics
3. Add to `index.html`:
```html
<script defer src="/_vercel/insights/script.js"></script>
```

### Plausible (Privacy-focused)

```bash
npm install plausible-tracker
```

Add to `main.jsx`:
```js
import Plausible from 'plausible-tracker'
const plausible = Plausible({ domain: 'yoursite.com' })
plausible.trackPageview()
```

---

## Rollback / Revert

### Revert to Previous Deployment

In Vercel dashboard:
1. Go to Deployments
2. Find previous working deployment
3. Click "..." → Promote to Production

### Revert Git Commit

```bash
# View commit history
git log --oneline

# Revert to specific commit
git revert <commit-hash>

# Push
git push origin main
```

---

## Cost Estimate

### Vercel Free Tier (Hobby)

- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ✅ Automatic HTTPS
- ✅ Edge Network (CDN)
- ✅ Preview deployments
- ⚠️ Commercial use requires Pro ($20/month)

### GitHub Free Tier

- ✅ Unlimited public repos
- ✅ 2,000 CI/CD minutes/month
- ✅ GitHub Actions
- ⚠️ 1GB storage for private repos

**Total cost for hobby project:** $0/month

---

## Security Best Practices

### ✅ Do's

- Use environment variables for secrets
- Keep dependencies updated: `npm audit`
- Enable Vercel password protection for staging
- Use HTTPS (automatic on Vercel)
- Review `.gitignore` before committing

### ❌ Don'ts

- Don't commit `.env` files
- Don't commit large video files to Git (use CDN or Git LFS)
- Don't expose API keys in client-side code
- Don't disable Vercel's security headers

---

## Quick Reference

| Task | Command |
|------|---------|
| Deploy to Vercel | `vercel --prod` |
| Preview deployment | `vercel` |
| Build locally | `npm run build` |
| Test build | `npm run preview` |
| Push to GitHub | `git push origin main` |
| Create branch | `git checkout -b feature/name` |
| Check deployment | `vercel ls` |
| View logs | `vercel logs` |

---

**Next Steps:**
1. Follow GitHub setup above
2. Deploy to Vercel using Method 2
3. Configure custom domain (optional)
4. Add analytics (optional)
5. Share your site! 🚀

**Questions?** See main `README.md` or open an issue on GitHub.
