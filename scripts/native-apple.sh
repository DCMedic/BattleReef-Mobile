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
  echo "$result"
  sleep 18
  pid=${result##* }
  if ! ps -p "$pid" -o command= | grep -F "$scheme.app/"; then
    xcrun simctl spawn "$device" log show --last 1m --style compact --predicate "process == '$scheme' AND (messageType == error OR messageType == fault)" | tail -35 || true
    find "$HOME/Library/Logs/DiagnosticReports" -name "$scheme*.ips" -exec head -c 4000 {} \; || true
    exit 1
  fi
  xcrun simctl io "$device" screenshot "$RUNNER_TEMP/$model.png"
  if [ "$sdk" = iphonesimulator ]; then
    for appearance in light dark; do
      xcrun simctl ui "$device" appearance "$appearance"
      sleep 2
      xcrun simctl io "$device" screenshot "$RUNNER_TEMP/$model-$appearance.png"
    done
    xcrun simctl ui "$device" content_size accessibility-extra-extra-extra-large
    sleep 3
    xcrun simctl io "$device" screenshot "$RUNNER_TEMP/$model-large.png"
    xcrun simctl ui "$device" content_size large
  fi
  xcrun simctl terminate "$device" "$id"
  restarted=$(xcrun simctl launch "$device" "$id")
  sleep 10
  ps -p "${restarted##* }" -o command= | grep -F "$scheme.app/"
  echo "Launch and restart verified on $model"
  xcrun simctl shutdown "$device"
done
ditto -c -k --keepParent "$app" "$RUNNER_TEMP/package.zip"
cd "$RUNNER_TEMP"
for model in $devices; do zip -q package.zip "$model"*.png; done
