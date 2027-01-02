set -euo pipefail
cd "$PROJECT"
expected_version=$(node -p "require('./app.json').expo.version")
expected_code=$(node -p "require('./app.json').expo.android.versionCode")
export NODE_ENV=production
node <<'JS'
const fs=require('node:fs'), config=require('./app.json');
config.expo.android.package+='.lab';
config.expo.name+=' Lab';
config.expo.scheme='battlereef-lab';
fs.writeFileSync('app.json',JSON.stringify(config));
JS
npx expo prebuild --platform android --no-install --clean
cd android
# One-time, disposable lab identity. Never use a public template key for installation.
rm -f app/debug.keystore
keytool -genkeypair -keystore app/debug.keystore -storepass android -keypass android -alias androiddebugkey -keyalg RSA -keysize 3072 -validity 180 -dname 'CN=BattleReef Lab'
./gradlew :app:assembleRelease -PreactNativeArchitectures=arm64-v8a --no-daemon --max-workers=2 --console=plain
cd app/build/outputs/apk/release
tools=$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1)
"$tools/apksigner" verify --print-certs app-release.apk
"$tools/aapt" dump badging app-release.apk | grep "^package:" | grep -F ".lab'" | grep -F "versionName='$expected_version'" | grep -F "versionCode='$expected_code'"
"$tools/aapt" dump permissions app-release.apk | tee permissions.txt
if grep -Eq 'RECORD_AUDIO|SYSTEM_ALERT_WINDOW|READ_EXTERNAL_STORAGE|WRITE_EXTERNAL_STORAGE' permissions.txt; then exit 1; fi
sha256sum app-release.apk > SHA256SUMS
zip -0 "$RUNNER_TEMP/package.zip" app-release.apk permissions.txt SHA256SUMS
