#!/bin/bash
# Bash script to push TradeMind to GitHub
# Run this script from the project root directory

echo "🚀 Preparing to push TradeMind to GitHub..."

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

echo "✅ Git found: $(git --version)"

# Initialize git repository if not already initialized
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already initialized"
fi

# Set remote origin
echo "🔗 Setting remote origin..."
git remote remove origin 2>/dev/null
git remote add origin https://github.com/KaushikNayak/TradeMind.git
echo "✅ Remote origin set"

# Add all files
echo "📝 Adding all files..."
git add .
echo "✅ Files staged"

# Commit changes
echo "💾 Committing changes..."
git commit -m "TradeMind - Initial commit with Netlify deployment configuration"
echo "✅ Changes committed"

# Create main branch and push
echo "🌿 Creating main branch..."
git branch -M main
echo "✅ Main branch created"

echo "🚀 Pushing to GitHub..."
echo "⚠️  You may be prompted for GitHub credentials"
echo ""

if git push -u origin main; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo "🔗 Repository: https://github.com/KaushikNayak/TradeMind.git"
    echo ""
    echo "Next steps:"
    echo "1. Go to https://app.netlify.com"
    echo "2. Add new site → Import from Git"
    echo "3. Select TradeMind repository"
    echo "4. Deploy!"
else
    echo ""
    echo "❌ Error pushing to GitHub"
    echo "Possible issues:"
    echo "- Authentication required (use Personal Access Token)"
    echo "- Repository permissions"
    echo ""
    echo "Manual steps:"
    echo "1. Run: git push -u origin main"
    echo "2. Or use GitHub Desktop/VS Code Git extension"
fi

