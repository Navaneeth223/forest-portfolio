# Deployment Checklist

Quick checklist to ensure everything is ready for GitHub and Vercel deployment.

---

## Pre-Commit Checklist

### ✅ Code Quality
- [ ] Project builds without errors: `npm run build`
- [ ] No console errors in browser
- [ ] Linter passes: `npm run lint`
- [ ] All dependencies installed: `npm install`

### ✅ Content Updates
- [ ] Replace placeholder name in `App.jsx`
- [ ] Update bio/about text in `App.jsx`
- [ ] Update project descriptions in `App.jsx`
- [ ] Update contact links (email, GitHub, LinkedIn) in `App.jsx`
- [ ] Replace `package.json` author and repository URLs
- [ ] Update `LICENSE` file with your name
- [ ] Replace "Your Name" in all documentation files

### ✅ Meta Data
- [ ] Update `index.html` title tag
- [ ] Update `index.html` meta description
- [ ] Update `index.html` theme-color if needed
- [ ] Replace `public/favicon.svg` with your icon
- [ ] Add Open Graph image (optional): `public/og-image.jpg`

### ✅ Assets
- [ ] Add footage files to `public/footage/` (or keep demo mode)
- [ ] Optimize video file sizes (< 10MB per clip recommended)
- [ ] Add poster images for each video (optional)
- [ ] Test that all assets load correctly

### ✅ Security
- [ ] No sensitive data (API keys, passwords) in code
- [ ] `.env.local` is in `.gitignore`
- [ ] No commit history contains secrets
- [ ] `.gitignore` excludes `node_modules`, `dist`, `.env*`

---

## GitHub Setup Checklist

### ✅ Repository Creation
- [ ] Created repository on GitHub
- [ ] Repository name matches project
- [ ] Added repository description
- [ ] Added topics/tags (portfolio, scroll-scrubbing, gsap, etc.)
- [ ] Set visibility (Public or Private)

### ✅ Local Git Setup
- [ ] Initialized Git: `git init`
- [ ] Added remote: `git remote add origin <url>`
- [ ] Verified remote: `git remote -v`

### ✅ First Commit
- [ ] Staged all files: `git add .`
- [ ] Created commit: `git commit -m "Initial commit: Phase 1 complete"`
- [ ] Created main branch: `git branch -M main`
- [ ] Pushed to GitHub: `git push -u origin main`

### ✅ Repository Settings
- [ ] Repository is public (if you want others to see it)
- [ ] README displays correctly on GitHub
- [ ] Added repository description and URL
- [ ] Added topics for discoverability

---

## Vercel Deployment Checklist

### ✅ Pre-Deployment
- [ ] Tested build locally: `npm run build`
- [ ] Tested preview: `npm run preview`
- [ ] Verified all pages/routes work
- [ ] Checked responsive design (mobile, tablet, desktop)
- [ ] Tested in multiple browsers

### ✅ Vercel Account Setup
- [ ] Created Vercel account (free tier)
- [ ] Logged in: `vercel login` (if using CLI)
- [ ] Verified authentication

### ✅ Deployment Method

**Option A: Vercel Dashboard (Recommended)**
- [ ] Connected GitHub repository to Vercel
- [ ] Configured build settings:
  - Framework: Vite
  - Build Command: `npm run build`
  - Output Directory: `dist`
  - Install Command: `npm install`
- [ ] Triggered first deployment
- [ ] Verified deployment succeeded

**Option B: Vercel CLI**
- [ ] Installed Vercel CLI: `npm install -g vercel`
- [ ] Ran `vercel` for preview deployment
- [ ] Ran `vercel --prod` for production deployment
- [ ] Verified deployment URL works

### ✅ Post-Deployment
- [ ] Site loads correctly at deployment URL
- [ ] All pages accessible
- [ ] Scroll scrubbing works smoothly
- [ ] Captions appear at correct positions
- [ ] All links work (email, GitHub, LinkedIn)
- [ ] Mobile version works
- [ ] No 404 errors on assets

---

## Custom Domain Checklist (Optional)

### ✅ Domain Setup
- [ ] Purchased/own a domain
- [ ] Added domain in Vercel dashboard
- [ ] Configured DNS records:
  - Option A: Vercel nameservers
  - Option B: CNAME and A records
- [ ] Waited for DNS propagation (up to 48 hours)
- [ ] HTTPS certificate issued automatically

### ✅ Domain Verification
- [ ] Domain resolves to Vercel: `nslookup yourdomain.com`
- [ ] HTTPS works: `https://yourdomain.com`
- [ ] www redirect works (if configured)
- [ ] SSL certificate is valid

---

## Environment Variables Checklist (If Needed)

### ✅ Setup
- [ ] Created `.env.local` from `.env.example`
- [ ] Added variables in Vercel dashboard
- [ ] Selected correct environment (Production/Preview)
- [ ] Redeployed after adding variables

### ✅ Verification
- [ ] Variables accessible in code: `import.meta.env.VITE_*`
- [ ] No errors related to missing variables
- [ ] Variables not exposed in client bundle (check DevTools)

---

## Performance Checklist

### ✅ Lighthouse Audit
- [ ] Ran Lighthouse in Chrome DevTools
- [ ] Performance score: 90+ ✅
- [ ] Accessibility score: 90+ ✅
- [ ] Best Practices score: 90+ ✅
- [ ] SEO score: 90+ ✅

### ✅ Performance Checks
- [ ] Initial load < 3 seconds
- [ ] Scroll scrubbing is smooth (60fps)
- [ ] No layout shifts (CLS < 0.1)
- [ ] Images/videos optimized
- [ ] No unnecessary console logs in production

---

## Accessibility Checklist

### ✅ Basic Checks
- [ ] Keyboard navigation works (Tab, Space, Arrow keys)
- [ ] Focus indicators visible
- [ ] Alt text on images (if any)
- [ ] Sufficient color contrast
- [ ] Reduced motion fallback works (`prefers-reduced-motion`)

### ✅ Screen Reader
- [ ] Tested with screen reader (optional but recommended)
- [ ] Heading hierarchy makes sense
- [ ] Links have descriptive text
- [ ] No empty links or buttons

---

## Social Sharing Checklist (Optional)

### ✅ Open Graph Tags
- [ ] Added OG tags to `index.html`:
  ```html
  <meta property="og:title" content="Your Name — Portfolio">
  <meta property="og:description" content="Cinematic scroll-driven portfolio">
  <meta property="og:image" content="https://yoursite.com/og-image.jpg">
  <meta property="og:url" content="https://yoursite.com">
  ```
- [ ] Created OG image (1200x630px recommended)
- [ ] Tested with [OpenGraph.xyz](https://www.opengraph.xyz/)

### ✅ Twitter Cards
- [ ] Added Twitter tags to `index.html`:
  ```html
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Your Name — Portfolio">
  <meta name="twitter:description" content="Cinematic scroll-driven portfolio">
  <meta name="twitter:image" content="https://yoursite.com/og-image.jpg">
  ```
- [ ] Tested with [Twitter Card Validator](https://cards-dev.twitter.com/validator)

---

## Analytics Checklist (Optional)

### ✅ Vercel Analytics
- [ ] Enabled Web Analytics in Vercel dashboard
- [ ] Added analytics script to `index.html`
- [ ] Verified tracking works

### ✅ Third-Party Analytics
- [ ] Installed analytics package (Plausible, Fathom, etc.)
- [ ] Added tracking code
- [ ] Tested events are being recorded
- [ ] Added to privacy policy (if required)

---

## Final Verification

### ✅ Live Site Check
- [ ] Visit deployment URL
- [ ] Scroll through entire experience
- [ ] Click all links
- [ ] Test on mobile device
- [ ] Test in different browsers:
  - [ ] Chrome
  - [ ] Firefox
  - [ ] Safari
  - [ ] Edge
- [ ] Share with friends for feedback

### ✅ Monitoring
- [ ] Check Vercel dashboard for errors
- [ ] Monitor analytics (if enabled)
- [ ] Watch for 404s or broken links
- [ ] Check build logs if issues arise

---

## Post-Launch

### ✅ Promotion
- [ ] Share on social media
- [ ] Add to resume/LinkedIn
- [ ] Submit to portfolio showcases (optional)
- [ ] Add to Awwwards/CSS Design Awards (optional)

### ✅ Maintenance
- [ ] Set up dependabot for dependency updates (GitHub)
- [ ] Monitor Vercel dashboard for issues
- [ ] Keep dependencies up to date: `npm update`
- [ ] Address any user feedback

---

## Troubleshooting

**Build fails on Vercel?**
- Check build logs in Vercel dashboard
- Verify `package-lock.json` is committed
- Ensure Node version matches `.nvmrc`

**Footage not loading?**
- Verify files are in `public/footage/`
- Check file paths in `App.jsx`
- Ensure files are not too large (< 100MB)

**Custom domain not working?**
- Wait 24-48 hours for DNS propagation
- Verify DNS records are correct
- Check [whatsmydns.net](https://www.whatsmydns.net/)

---

## Quick Commands

```bash
# Local testing
npm run dev          # Development server
npm run build        # Production build
npm run preview      # Preview build locally

# Git
git status           # Check changes
git add .            # Stage all changes
git commit -m "msg"  # Commit changes
git push             # Push to GitHub

# Vercel
vercel               # Deploy to preview
vercel --prod        # Deploy to production
vercel ls            # List deployments
vercel logs <url>    # View logs
```

---

## Resources

- [Deployment Guide](./DEPLOYMENT.md) — Full step-by-step guide
- [Setup Guide](./SETUP.md) — Add footage to your site
- [Contributing](./CONTRIBUTING.md) — How to contribute
- [Changelog](./CHANGELOG.md) — Version history

---

**Ready to deploy? Go through this checklist and check off each item! 🚀**
