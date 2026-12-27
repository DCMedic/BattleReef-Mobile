set -euo pipefail
cd "$PROJECT"
export NODE_ENV=production
scheme=BattleReef
sdk=iphonesimulator
devices="iPhone iPad"
if [ "${EXPO_TV:-0}" = 1 ]; then
  scheme=BattleReefTV
  sdk=appletvsimulator
  devices=AppleTV
  if ! xcrun simctl list runtimes available | grep -q tvOS; then xcodebuild -downloadPlatform tvOS; fi
fi
xcodebuild -version
npx expo prebuild --platform ios --no-install --clean
cd ios
pod install > "$RUNNER_TEMP/pods.log" 2>&1 || { tail -80 "$RUNNER_TEMP/pods.log"; exit 1; }
xcodebuild -workspace "$scheme.xcworkspace" -scheme "$scheme" -configuration Release -sdk "$sdk" -arch arm64 -derivedDataPath "$RUNNER_TEMP/build" CODE_SIGNING_ALLOWED=NO ONLY_ACTIVE_ARCH=YES build > "$RUNNER_TEMP/xcode.log" 2>&1 || { grep -i 'error:' "$RUNNER_TEMP/xcode.log" | tail -30; tail -20 "$RUNNER_TEMP/xcode.log"; exit 1; }
app="$RUNNER_TEMP/build/Build/Products/Release-$sdk/$scheme.app"
id=$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$app/Info.plist")
test -f "$app/main.jsbundle"
for model in $devices; do
  device=$(xcrun simctl list devices available -j | python3 -c 'import json,sys;print(next(d["udid"] for devices in reversed(list(json.load(sys.stdin)["devices"].values())) for d in devices if d["name"].replace(" ","").startswith(sys.argv[1])))' "$model")
  xcrun simctl bootstatus "$device" -b
  xcrun simctl install "$device" "$app"
  result=$(xcrun simctl launch "$device" "$id")
  sleep 12
  xcrun simctl spawn "$device" launchctl list | grep -F "$id" | grep -w "${result##* }"
  echo "Launch verified on $model"
  xcrun simctl shutdown "$device"
done
ditto -c -k --keepParent "$app" "$RUNNER_TEMP/package.zip"
