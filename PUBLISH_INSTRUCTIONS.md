# Instructions for Publishing to GitHub

This document provides step-by-step instructions for publishing Planning Poker to GitHub.

## Prerequisites

- GitHub account
- Git installed locally
- Project files ready

## Step 1: Create GitHub Repository

1. Visit https://github.com/new
2. Fill in details:
   - Name: planning-poker
   - Description: A simple online planning poker application
   - Public: Yes
   - License: MIT License
3. Click "Create repository"

## Step 2: Verify Security

Before pushing:

```bash
# Verify .env is ignored
git check-ignore nextjs_space/.env

# Verify node_modules is ignored
git check-ignore nextjs_space/node_modules

# Check for exposed credentials
grep -r "postgresql://" . --exclude-dir=node_modules --exclude-dir=.next

# Verify .env.example exists
ls -la nextjs_space/.env.example
```

## Step 3: Initialize and Commit

```bash
cd planning-poker
git init
git add .
git commit -m "Initial commit: Add Planning Poker application"
```

## Step 4: Push to GitHub

```bash
# Add remote (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/planning-poker.git

# Ensure main branch
git branch -M main

# Push code
git push -u origin main
```

## Step 5: Configure Repository

1. Go to Settings
2. Add topics: planning-poker, agile, estimation, nextjs
3. Set description and website URL
4. Enable branch protection rules for main

## Verification

After publishing, check:
- .env file is NOT on GitHub
- README displays correctly
- No sensitive data exposed
- All files are present
- Issue templates work

## GitHub Actions

The CI/CD workflows will automatically:
- Check TypeScript compilation
- Build the application
- Scan for exposed credentials
- Run on every push

No additional setup needed!

---

Your Planning Poker app is now publicly available!
