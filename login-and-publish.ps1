# Logs in to GitHub (if needed), then uploads the site and turns on GitHub Pages.
$gh = 'C:\Program Files\GitHub CLI\gh.exe'
& $gh auth status 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) {
  Write-Host 'Log in to GitHub: press Enter, paste the code in the browser, then Authorize.' -ForegroundColor Cyan
  & $gh auth login --hostname github.com --git-protocol https --web --scopes repo
  if ($LASTEXITCODE -ne 0) { Write-Host 'Login failed.' -ForegroundColor Red; exit 1 }
}
& "$PSScriptRoot\publish.ps1"
