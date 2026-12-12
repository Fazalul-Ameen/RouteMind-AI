$ErrorActionPreference = 'Stop'
$backend = Join-Path $PSScriptRoot '..\backend'
$frontend = Join-Path $PSScriptRoot '..\frontend'
Push-Location $backend
py -m venv .venv
& .\.venv\Scripts\python.exe -m pip install -r requirements.txt
Pop-Location
Push-Location $frontend
npm.cmd install
Pop-Location
Write-Host 'Setup complete. See docs/setup-guide.md.'
