param(
  [string]$ApiUrl = "http://localhost:4000/api"
)

$ErrorActionPreference = "Stop"

Write-Host "Installing Node dependencies..."
& "C:\Program Files\nodejs\npm.cmd" install

Write-Host "Building web workspaces..."
$env:VITE_API_URL = $ApiUrl
& "C:\Program Files\nodejs\npm.cmd" run build

Write-Host "Running Node tests..."
& "C:\Program Files\nodejs\npm.cmd" test

Write-Host "Checking Flutter dependencies..."
Push-Location apps/mobile
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" pub get
Pop-Location

Write-Host "Production build prep complete."
