# PowerShell script to push TradeMind to GitHub
# Run this script from the project root directory

Write-Host "🚀 Preparing to push TradeMind to GitHub..." -ForegroundColor Cyan

# Check if git is installed
try {
    $gitVersion = git --version
    Write-Host "✅ Git found: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Git is not installed. Please install Git first." -ForegroundColor Red
    exit 1
}

# Initialize git repository if not already initialized
if (-not (Test-Path .git)) {
    Write-Host "📦 Initializing git repository..." -ForegroundColor Yellow
    git init
    Write-Host "✅ Git repository initialized" -ForegroundColor Green
} else {
    Write-Host "✅ Git repository already initialized" -ForegroundColor Green
}

# Set remote origin
Write-Host "🔗 Setting remote origin..." -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin https://github.com/KaushikNayak/TradeMind.git
Write-Host "✅ Remote origin set" -ForegroundColor Green

# Add all files
Write-Host "📝 Adding all files..." -ForegroundColor Yellow
git add .
Write-Host "✅ Files staged" -ForegroundColor Green

# Commit changes
Write-Host "💾 Committing changes..." -ForegroundColor Yellow
$commitMessage = "TradeMind - Initial commit with Netlify deployment configuration"
git commit -m $commitMessage
Write-Host "✅ Changes committed" -ForegroundColor Green

# Create main branch and push
Write-Host "🌿 Creating main branch..." -ForegroundColor Yellow
git branch -M main
Write-Host "✅ Main branch created" -ForegroundColor Green

Write-Host "🚀 Pushing to GitHub..." -ForegroundColor Yellow
Write-Host "⚠️  You may be prompted for GitHub credentials" -ForegroundColor Yellow
Write-Host ""

try {
    git push -u origin main
    Write-Host ""
    Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host "🔗 Repository: https://github.com/KaushikNayak/TradeMind.git" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Yellow
    Write-Host "1. Go to https://app.netlify.com" -ForegroundColor White
    Write-Host "2. Add new site → Import from Git" -ForegroundColor White
    Write-Host "3. Select TradeMind repository" -ForegroundColor White
    Write-Host "4. Deploy!" -ForegroundColor White
} catch {
    Write-Host ""
    Write-Host "❌ Error pushing to GitHub" -ForegroundColor Red
    Write-Host "Possible issues:" -ForegroundColor Yellow
    Write-Host "- Authentication required (use Personal Access Token)" -ForegroundColor White
    Write-Host "- Repository permissions" -ForegroundColor White
    Write-Host ""
    Write-Host "Manual steps:" -ForegroundColor Yellow
    Write-Host "1. Run: git push -u origin main" -ForegroundColor White
    Write-Host "2. Or use GitHub Desktop/VS Code Git extension" -ForegroundColor White
}

