# SENDY — GitHub Build Bundle (Zero Coding)

Is bundle me **Excel/Sheets lock-file issues nahi hain** aur **GitHub Actions** se Android APK aur Desktop app build karne ke liye ready files hain.

## Kaise use karein (Sirf 4 steps)
1. GitHub par ek **New repository** banao (naam: `sendy-app`).
2. Is ZIP ke andar ki saari files (`package.json`, `capacitor.config.json`, `www/`, `.github/`) repo ke root me upload/push karo.
3. **Actions** tab me jao -> **Build SENDY Android APK** -> **Run workflow**.
4. Build complete hone par **Artifacts** se `SENDY-Android-APK` (`app-debug.apk`) download karo.

## LinkedIn Note
- LinkedIn abhi **Draft Mode / Approval Gate** me hai.
- App ke andar **Connect LinkedIn** button sirf baad me apna OAuth/Make auth URL jodne ke liye placeholder hai.
