param(
  [Parameter(Mandatory = $true)]
  [string]$ApiUrl
)

$ErrorActionPreference = "Stop"
Push-Location apps/mobile
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" pub get
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" build apk --debug "--dart-define=API_URL=$ApiUrl"
Pop-Location

Write-Host "APK debug: apps/mobile/build/app/outputs/flutter-apk/app-debug.apk"
