# 🚀 Step-by-Step Netlify Deployment Guide

## Prerequisites Checklist
- [ ] GitHub account
- [ ] Netlify account (sign up at https://app.netlify.com)
- [ ] Code pushed to GitHub repository

---

## Step 1: Push Code to GitHub

### If you haven't initialized git yet:

```bash
# Navigate to your project directory
cd "D:\IIMK\Live Projects\Kaushik - Wipro"

# Initialize git (if not already done)
git init

# Add remote repository
git remote add origin https://github.com/KaushikNayak/TradeMind.git

# Add all files
git add .

# Commit changes
git commit -m "Initial commit - TradeMind ready for Netlify deployment"

# Create and switch to main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

### If git is already initialized:

```bash
# Check current remote
git remote -v

# If remote is different, update it
git remote set-url origin https://github.com/KaushikNayak/TradeMind.git

# Add all new files
git add .

# Commit changes
git commit -m "Prepare for Netlify deployment - add config files"

# Push to GitHub
git push origin main
```

**Note:** If you get authentication errors, you may need to:
- Use a Personal Access Token instead of password
- Or use SSH: `git remote set-url origin git@github.com:KaushikNayak/TradeMind.git`

---

## Step 2: Sign In to Netlify

1. Go to **https://app.netlify.com**
2. Click **"Sign up"** or **"Log in"**
3. Choose **"Sign up with GitHub"** (recommended for easy integration)
4. Authorize Netlify to access your GitHub account

---

## Step 3: Create New Site from Git

1. In Netlify dashboard, click **"Add new site"**
2. Select **"Import an existing project"**
3. Choose **"GitHub"** as your Git provider
4. If prompted, authorize Netlify to access your repositories
5. Search for **"TradeMind"** or **"KaushikNayak/TradeMind"**
6. Click on the repository

---

## Step 4: Configure Build Settings

Netlify should auto-detect settings from `netlify.toml`, but verify:

### Basic Build Settings:
- **Branch to deploy:** `main` (or `master`)
- **Build command:** `npm run build`
- **Publish directory:** `dist`

### Advanced Settings (Click "Show advanced"):
- **Node version:** `18` (or leave default)
- **NPM version:** Leave default

**✅ These settings are already configured in `netlify.toml`**

---

## Step 5: Add Environment Variables (Optional)

If you want real news from NewsAPI:

1. Before deploying, click **"Show advanced"**
2. Click **"New variable"** under Environment variables
3. Add:
   - **Key:** `VITE_NEWS_API_KEY`
   - **Value:** Your NewsAPI key (get from https://newsapi.org/)
4. Click **"Add variable"**
5. Click **"Deploy site"**

**Note:** Without this variable, the app will use fallback demo news (still fully functional)

---

## Step 6: Deploy!

1. Click **"Deploy site"** button
2. Wait for build to complete (usually 1-3 minutes)
3. Watch the build logs in real-time
4. Once complete, you'll see: **"Site is live"**

---

## Step 7: Access Your Site

1. Netlify will provide a URL like: `https://random-name-123.netlify.app`
2. Click the URL to visit your site
3. Test all features:
   - ✅ Navigation works
   - ✅ AI Hub search
   - ✅ Latest News panel (right sidebar)
   - ✅ All pages load correctly
   - ✅ Routing works (try refreshing on a sub-page)

---

## Step 8: Customize Site Name (Optional)

1. Go to **Site settings** → **Change site name**
2. Enter a custom name (e.g., `trademind`)
3. Your new URL will be: `https://trademind.netlify.app`
4. Click **"Save"**

---

## Step 9: Set Up Custom Domain (Optional)

1. Go to **Site settings** → **Domain settings**
2. Click **"Add custom domain"**
3. Enter your domain (e.g., `trademind.com`)
4. Follow DNS configuration instructions
5. Netlify will automatically provide SSL certificate

---

## Step 10: Continuous Deployment

✅ **Already configured!** Every time you push to GitHub:
- Netlify automatically detects changes
- Triggers a new build
- Deploys the updated site

**To deploy updates:**
```bash
git add .
git commit -m "Your update message"
git push origin main
```

---

## Troubleshooting

### ❌ Build Fails

**Check build logs:**
1. Go to **Deploys** tab
2. Click on failed deploy
3. Check error messages

**Common fixes:**
- **Node version error:** Set `NODE_VERSION = "18"` in netlify.toml (already done)
- **Missing dependencies:** Ensure `package.json` is committed
- **Build command error:** Verify `npm run build` works locally

### ❌ 404 Errors on Page Refresh

**Solution:** Already fixed with `public/_redirects` file
- If still happening, clear Netlify cache
- Go to **Deploys** → **Trigger deploy** → **Clear cache and deploy site**

### ❌ Environment Variables Not Working

**Check:**
- Variable name must start with `VITE_` (already correct)
- Redeploy after adding variables
- Check variable is set for "Production" environment

### ❌ News Not Loading

**This is normal if:**
- No `VITE_NEWS_API_KEY` is set
- App will use fallback demo news
- Still fully functional!

**To fix:**
- Add `VITE_NEWS_API_KEY` in environment variables
- Redeploy site

---

## Quick Reference

| Item | Value |
|------|-------|
| **Repository** | https://github.com/KaushikNayak/TradeMind.git |
| **Build Command** | `npm run build` |
| **Publish Directory** | `dist` |
| **Node Version** | 18 |
| **Framework** | Vite + React |
| **Routing** | React Router v6 (SPA) |

---

## Success Checklist

After deployment, verify:
- [ ] Site loads at Netlify URL
- [ ] All pages accessible
- [ ] Navigation works
- [ ] AI Hub search functional
- [ ] Latest News panel visible (right sidebar)
- [ ] No console errors
- [ ] Routing works (refresh on sub-page)
- [ ] Mobile responsive (test on phone)

---

## Need Help?

- **Netlify Docs:** https://docs.netlify.com
- **Netlify Community:** https://community.netlify.com
- **Build Logs:** Check in Netlify dashboard under "Deploys"

---

## 🎉 Congratulations!

Your TradeMind application is now live on Netlify!

**Next Steps:**
- Share your site URL
- Monitor analytics (if enabled)
- Set up custom domain (optional)
- Continue developing with automatic deployments

