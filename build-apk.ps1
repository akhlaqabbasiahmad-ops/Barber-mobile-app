# PowerShell script to generate keystore and build APK
$ErrorActionPreference = "Stop"

cd "D:\my work place\Burber APP\BurberAppFrontEnd"

Write-Host "Step 1: Generating Android credentials..."
# Try to generate credentials for preview profile
$process = Start-Process -FilePath "npx" -ArgumentList "eas-cli","credentials","--platform","android" -NoNewWindow -PassThru -RedirectStandardInput "input.txt" -Wait

Write-Host "Step 2: Starting build..."
npx eas-cli build --platform android --profile preview --message "Build APK with local videos"
