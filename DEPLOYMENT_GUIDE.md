# Deployment Guide

## Quick GitHub Pages Deployment

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `windborne-balloon-constellation` (or your preferred name)
3. Keep it **Public** (required for free GitHub Pages)
4. **DO NOT** initialize with README (we already have files)
5. Click "Create repository"

### Step 2: Push to GitHub

Run these commands in your terminal:

```bash
# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/windborne-balloon-constellation.git

# Rename branch to main (GitHub default)
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Click **Pages** in the left sidebar
4. Under "Source", select **main** branch
5. Click **Save**
6. Wait 1-2 minutes, then your site will be live at:
   `https://YOUR_USERNAME.github.io/windborne-balloon-constellation/`

---

## Alternative: Deploy to Vercel (Faster)

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"
6. Done! Your site is live in ~30 seconds

---

## Alternative: Deploy to Netlify

### Option A: Drag & Drop
1. Go to https://app.netlify.com/drop
2. Drag the entire project folder onto the page
3. Done! Instant deployment

### Option B: GitHub Connection
1. Go to https://app.netlify.com
2. Click "New site from Git"
3. Connect to GitHub
4. Select your repository
5. Click "Deploy site"

---

## Your Deployment URL

Once deployed, update these files:

1. **README.md** - Add your live URL in the "Live Demo" section
2. **Submission** - Use this URL in your POST request

## Testing Your Deployment

After deployment, verify:
- ✅ Map loads correctly
- ✅ Balloons appear on the map
- ✅ Time slider works
- ✅ Statistics update
- ✅ Animation plays
- ✅ No console errors

## Troubleshooting

**Issue: Map doesn't load**
- Check browser console for CORS errors
- Verify all file paths are relative (not absolute)

**Issue: No balloons appear**
- Check that the WindBorne API is accessible
- Open browser DevTools Network tab to verify API calls

**Issue: GitHub Pages shows 404**
- Wait 2-3 minutes after enabling Pages
- Check that repository is Public
- Verify you selected the correct branch (main)

