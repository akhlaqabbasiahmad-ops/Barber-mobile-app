# Manual Steps to Generate APK with EAS Cloud Build

## Step 1: Open PowerShell or Command Prompt
Navigate to your project directory:
```powershell
cd "D:\my work place\Burber APP\BurberAppFrontEnd"
```

## Step 2: Generate Android Keystore (First Time Only)
Run this command and follow the prompts:
```powershell
npx eas-cli credentials --platform android
```

When prompted:
1. Select build profile: Type `preview` and press Enter
2. Select what you want to do: Type `1` (to set up a new keystore) and press Enter  
3. Generate a new Android Keystore?: Type `y` and press Enter

This will generate and store the keystore on Expo's servers.

## Step 3: Start the Build
Once credentials are set up, run:
```powershell
npx eas-cli build --platform android --profile preview --message "Build APK with local videos"
```

Or simply:
```powershell
npm run build:apk
```

## Step 4: Monitor Build Progress
- The build will start on Expo's cloud servers
- You'll get a URL to monitor the build progress
- When complete, you'll receive a download link for the APK

## Alternative: Use GitHub Actions (No Keystore Needed)
If you have the code on GitHub, you can use the GitHub Actions workflow:
1. Push your code to GitHub
2. Go to Actions tab
3. Run the "Build Android APK with Gradle" workflow
4. Download the APK from artifacts

## Troubleshooting
- If keystore generation fails, make sure you're logged in: `npx eas-cli login`
- Check your Expo account: https://expo.dev/accounts/akhlaq/projects/burber-shop
- View build status: https://expo.dev/accounts/akhlaq/projects/burber-shop/builds

