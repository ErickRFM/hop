param(
  [Parameter(Mandatory = $true)]
  [string]$ApiUrl
)

$ErrorActionPreference = "Stop"
Push-Location apps/mobile
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" pub get
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" build appbundle --release "--dart-define=API_URL=$ApiUrl"
Pop-Location

Write-Host "AAB release: apps/mobile/build/app/outputs/bundle/release/app-release.aab"
