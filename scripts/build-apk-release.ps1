param(
  [Parameter(Mandatory = $true)]
  [string]$ApiUrl
)

$ErrorActionPreference = "Stop"
Push-Location apps/mobile
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" pub get
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" build apk --release "--dart-define=API_URL=$ApiUrl"
Pop-Location

Write-Host "APK release: apps/mobile/build/app/outputs/flutter-apk/app-release.apk"
