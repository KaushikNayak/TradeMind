# Netlify Deployment Guide for TradeMind

This guide will walk you through deploying the TradeMind application to Netlify.

## Prerequisites

1. A GitHub account
2. A Netlify account (free tier works)
3. Node.js 18+ installed locally (for testing builds)

## Step 1: Prepare Your Code

All necessary files for Netlify deployment have been added:
- `netlify.toml` - Netlify configuration
- `public/_redirects` - SPA routing support
- Build configuration in `package.json`

## Step 2: Push Code to GitHub

### Option A: If you already have a local git repository

```bash
# Check current remote
git remote -v

# If remote doesn't point to your GitHub repo, update it
git remote set-url origin https://github.com/KaushikNayak/TradeMind.git

# Add all files
git add .

# Commit changes
git commit -m "Prepare for Netlify deployment"

# Push to GitHub
git push -u origin main
# or
git push -u origin master
```

### Option B: If you need to initialize git

```bash
# Initialize git repository
git init

# Add remote repository
git remote add origin https://github.com/KaushikNayak/TradeMind.git

# Add all files
git add .

# Commit changes
git commit -m "Initial commit - TradeMind application"

# Push to GitHub
git branch -M main
git push -u origin main
```

### Option C: Using GitHub Desktop or VS Code

1. Open the project in VS Code or GitHub Desktop
2. Stage all changes
3. Commit with message "Prepare for Netlify deployment"
4. Push to the repository

## Step 3: Deploy to Netlify

### Method 1: Deploy via Netlify Dashboard (Recommended)

1. **Sign in to Netlify**
   - Go to [https://app.netlify.com](https://app.netlify.com)
   - Sign in with your GitHub account (recommended for easy integration)

2. **Add New Site**
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub" as your Git provider
   - Authorize Netlify to access your GitHub repositories if prompted

3. **Select Repository**
   - Search for and select `KaushikNayak/TradeMind`
   - Click on the repository

4. **Configure Build Settings**
   Netlify should auto-detect the settings from `netlify.toml`, but verify:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** 18 (or latest LTS)

5. **Environment Variables (Optional)**
   - Click "Show advanced" → "New variable"
   - Add `VITE_NEWS_API_KEY` with your NewsAPI key (if you have one)
   - Click "Add variable"
   - Note: Without this, the app will use fallback demo news

6. **Deploy Site**
   - Click "Deploy site"
   - Wait for the build to complete (usually 1-3 minutes)

7. **Site URL**
   - Once deployed, Netlify will provide a URL like: `https://random-name-123.netlify.app`
   - You can change this in Site settings → Domain settings

### Method 2: Deploy via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Initialize Site**
   ```bash
   netlify init
   ```
   - Follow prompts to link to existing site or create new one
   - Select your GitHub repository

4. **Deploy**
   ```bash
   netlify deploy --prod
   ```

## Step 4: Configure Custom Domain (Optional)

1. Go to Site settings → Domain settings
2. Click "Add custom domain"
3. Enter your domain name
4. Follow DNS configuration instructions
5. Netlify will provide SSL certificate automatically

## Step 5: Environment Variables Setup

If you want to use real news from NewsAPI:

1. Go to Site settings → Environment variables
2. Click "Add a variable"
3. Add:
   - **Key:** `VITE_NEWS_API_KEY`
   - **Value:** Your NewsAPI key from [newsapi.org](https://newsapi.org/)
4. Click "Save"
5. Trigger a new deployment (Deploys → Trigger deploy → Deploy site)

## Step 6: Verify Deployment

1. Visit your Netlify site URL
2. Test all features:
   - Navigation between pages
   - AI Hub search functionality
   - Latest News panel (right sidebar)
   - Watchlists, Portfolio, Alerts pages
   - Voice search (if supported in browser)

## Troubleshooting

### Build Fails

1. **Check build logs** in Netlify dashboard
2. **Common issues:**
   - Node version mismatch → Set NODE_VERSION in netlify.toml
   - Missing dependencies → Ensure package.json is committed
   - Build errors → Check console for specific errors

### Routing Issues (404 on refresh)

- Ensure `public/_redirects` file exists
- Verify `netlify.toml` has redirect rules
- Clear Netlify cache and redeploy

### Environment Variables Not Working

- Ensure variable name starts with `VITE_` for Vite projects
- Redeploy after adding environment variables
- Check variable is set in production environment

### News Not Loading

- Check if `VITE_NEWS_API_KEY` is set in Netlify
- Verify API key is valid
- Check browser console for CORS errors
- App will fallback to demo news if API key is missing

## Continuous Deployment

Once connected to GitHub:
- Every push to `main` branch automatically triggers a new deployment
- You can configure branch deployments in Site settings → Build & deploy
- Preview deployments are created for pull requests

## Performance Optimization

Netlify automatically:
- Optimizes assets
- Provides CDN distribution
- Enables HTTP/2
- Compresses files

For additional optimization:
- Enable "Asset optimization" in Site settings
- Use Netlify's image optimization if needed

## Support

- Netlify Docs: [https://docs.netlify.com](https://docs.netlify.com)
- Netlify Community: [https://community.netlify.com](https://community.netlify.com)

## Quick Reference

- **Repository:** https://github.com/KaushikNayak/TradeMind.git
- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
- **Node Version:** 18
- **Framework:** Vite + React

