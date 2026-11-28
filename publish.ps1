# Uploads the site to GitHub and turns on GitHub Pages.
$ErrorActionPreference = 'Stop'
$gh = 'C:\Program Files\GitHub CLI\gh.exe'
$repo = 'waad-elrayan'

$user = & $gh api user --jq .login
Write-Host "Logged in as $user" -ForegroundColor Green

& $gh auth setup-git

$exists = $true
try { & $gh repo view "$user/$repo" --json name 2>$null | Out-Null; if ($LASTEXITCODE -ne 0) { $exists = $false } } catch { $exists = $false }

if (-not $exists) {
  & $gh repo create $repo --public --description 'Concept website for Waad Elrayan Real Estate - designed and developed by Yousef Badran' --source . --remote origin --push
} else {
  if (-not (git remote | Select-String -SimpleMatch 'origin')) { git remote add origin "https://github.com/$user/$repo.git" }
  git push -u origin main
}

Write-Host 'Turning on GitHub Pages...' -ForegroundColor Cyan
& $gh api -X POST "repos/$user/$repo/pages" -f 'source[branch]=main' -f 'source[path]=/' 2>$null | Out-Null
& $gh api "repos/$user/$repo/pages" --jq .html_url

Write-Host ''
Write-Host "DONE: https://$user.github.io/$repo/" -ForegroundColor Green
Write-Host 'The link may take 1-2 minutes to work the first time.'
