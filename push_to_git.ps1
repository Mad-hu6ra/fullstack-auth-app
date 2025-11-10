# push_to_git.ps1
# Usage: run in PowerShell from the project root (or double-click in Explorer)
# Edit $remoteUrl below before running, or pass it as the first argument.

param(
  [string]$remoteUrl
)

if (-not $remoteUrl) {
  # try to read env var or prompt
  $remoteUrl = $env:GIT_REMOTE_URL
}

if (-not $remoteUrl) {
  Write-Host "No remote URL provided. You can pass it as an argument or set the GIT_REMOTE_URL environment variable." -ForegroundColor Yellow
  Write-Host "Example: .\push_to_git.ps1 -remoteUrl 'https://github.com/username/repo.git'"
  exit 1
}

# Check git availability
$git = Get-Command git -ErrorAction SilentlyContinue
if (-not $git) {
  Write-Error "git is not installed or not in PATH. Install Git for Windows: https://git-scm.com/download/win"
  exit 1
}

# Ensure we're in the repo root
$root = (Get-Location).Path
Write-Host "Working directory: $root"

# Initialize repo if needed
$inside = & git rev-parse --is-inside-work-tree 2>$null
if ($LASTEXITCODE -ne 0) {
  Write-Host "No git repository found — initializing a new repo..."
  git init
}

# Stage all changes
Write-Host "Staging all changes..."
git add .

# Commit
$commitMsg = "chore(frontend): UI and layout improvements (login, signup, home)"
Write-Host "Committing with message: $commitMsg"
# If nothing to commit, git commit will return non-zero; that's fine
git commit -m "$commitMsg" 2>$null

# Set branch to main
Write-Host "Ensuring branch 'main' exists and is checked out..."
git branch -M main 2>$null

# Add/set remote
$existing = (& git remote -v) -join "`n"
if ($existing -match "origin") {
  Write-Host "Existing remote(s):`n$existing" -ForegroundColor Cyan
  Write-Host "Updating origin to: $remoteUrl"
  git remote remove origin 2>$null
}

git remote add origin $remoteUrl

# Push
Write-Host "Pushing to origin main (will prompt for credentials if needed)..." -ForegroundColor Green
git push -u origin main

Write-Host "Done." -ForegroundColor Green
