# 📤 Push Code to GitHub - Step by Step

Since the repository at [https://github.com/KaushikNayak/TradeMind.git](https://github.com/KaushikNayak/TradeMind.git) is currently empty, you'll be doing the initial push.

## 🎯 Quick Method (Using Script)

### For Windows (PowerShell):

1. Open PowerShell in the project directory:
   ```powershell
   cd "D:\IIMK\Live Projects\Kaushik - Wipro"
   ```

2. Run the script:
   ```powershell
   .\push-to-github.ps1
   ```

### For Mac/Linux (Bash):

1. Open terminal in the project directory
2. Make script executable:
   ```bash
   chmod +x push-to-github.sh
   ```
3. Run the script:
   ```bash
   ./push-to-github.sh
   ```

---

## 📝 Manual Method (Step by Step)

### Step 1: Open Terminal/Command Prompt

Navigate to your project directory:
```bash
cd "D:\IIMK\Live Projects\Kaushik - Wipro"
```

### Step 2: Initialize Git (if not already done)

```bash
git init
```

### Step 3: Add Remote Repository

```bash
git remote add origin https://github.com/KaushikNayak/TradeMind.git
```

If remote already exists, update it:
```bash
git remote set-url origin https://github.com/KaushikNayak/TradeMind.git
```

### Step 4: Add All Files

```bash
git add .
```

### Step 5: Commit Changes

```bash
git commit -m "TradeMind - Initial commit with Netlify deployment configuration"
```

### Step 6: Create Main Branch

```bash
git branch -M main
```

### Step 7: Push to GitHub

```bash
git push -u origin main
```

---

## 🔐 Authentication Options

### Option 1: Personal Access Token (Recommended)

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token (classic)
3. Select scopes: `repo` (full control of private repositories)
4. Copy the token
5. When prompted for password, paste the token instead

### Option 2: GitHub CLI

```bash
# Install GitHub CLI if not installed
# Then authenticate
gh auth login

# Push
git push -u origin main
```

### Option 3: SSH Key

1. Generate SSH key:
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```

2. Add to GitHub:
   - Copy public key: `cat ~/.ssh/id_ed25519.pub`
   - GitHub → Settings → SSH and GPG keys → New SSH key

3. Change remote to SSH:
   ```bash
   git remote set-url origin git@github.com:KaushikNayak/TradeMind.git
   ```

4. Push:
   ```bash
   git push -u origin main
   ```

### Option 4: GitHub Desktop / VS Code

- **GitHub Desktop**: Clone repository, copy files, commit, push
- **VS Code**: Use built-in Git extension, commit, push

---

## ✅ Verify Push

After pushing, verify at:
- **Repository**: https://github.com/KaushikNayak/TradeMind

You should see all your files including:
- `src/` directory
- `package.json`
- `netlify.toml`
- `public/_redirects`
- All other project files

---

## 🚨 Troubleshooting

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/KaushikNayak/TradeMind.git
```

### Error: "Authentication failed"
- Use Personal Access Token instead of password
- Or set up SSH keys
- Or use GitHub Desktop

### Error: "Permission denied"
- Verify repository exists and you have write access
- Check GitHub username is correct
- Try using SSH instead of HTTPS

### Error: "Large files"
If you have large files (>100MB), use Git LFS:
```bash
git lfs install
git lfs track "*.largefile"
git add .gitattributes
```

---

## 📋 Files That Will Be Pushed

✅ All source code (`src/`)
✅ Configuration files (`package.json`, `vite.config.js`, etc.)
✅ Netlify config (`netlify.toml`, `public/_redirects`)
✅ Documentation files
✅ Build configuration

❌ Not pushed (in `.gitignore`):
- `node_modules/`
- `dist/`
- `.env` files
- Build artifacts

---

## 🎯 After Successful Push

Once code is pushed to GitHub:

1. ✅ Go to https://app.netlify.com
2. ✅ Add new site → Import from Git
3. ✅ Select GitHub → TradeMind repository
4. ✅ Deploy! (Settings auto-detected)

See [NETLIFY_DEPLOY_STEPS.md](./NETLIFY_DEPLOY_STEPS.md) for detailed Netlify deployment guide.

---

## 💡 Quick Commands Reference

```bash
# Check status
git status

# See what will be committed
git status --short

# Add specific file
git add filename

# Commit with message
git commit -m "Your message"

# Push to GitHub
git push -u origin main

# Check remote
git remote -v

# View commit history
git log --oneline
```

---

**Need help?** Check the error message and refer to the troubleshooting section above.

