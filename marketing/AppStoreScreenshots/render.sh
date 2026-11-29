#!/bin/zsh
# Render Ticktone App Store posters (zh-Hans and en).
#   mac/    mac-en/    2880 × 1800   (macOS 16:10)
#   ios/    ios-en/    1320 × 2868   (iPhone 6.9")
#   ipad/   ipad-en/   2064 × 2752   (iPad 13")
set -euo pipefail

cd "$(dirname "$0")"

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

render() {
  local name="$1" srcdir="$2" outdir="$3" w="$4" h="$5"
  mkdir -p "$outdir"
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars \
    --force-device-scale-factor=1 --window-size="${w},${h}" \
    --virtual-time-budget=4000 \
    --screenshot="${outdir}/${name}.png" \
    "file://$PWD/src/${srcdir}/${name}.html" 2>/dev/null
}

posters=(01-overview 02-tempo 03-signature 04-accent 05-practice 06-presets)

for name in $posters; do
  render "$name" mac mac 2880 1800
  echo "rendered mac/${name}.png"
done

for name in $posters; do
  render "$name" ios ios 1320 2868
  echo "rendered ios/${name}.png"
done

for name in $posters; do
  render "$name" ipad ipad 2064 2752
  echo "rendered ipad/${name}.png"
done

for name in $posters; do
  render "$name" en/mac mac-en 2880 1800
  echo "rendered mac-en/${name}.png"
done

for name in $posters; do
  render "$name" en/ios ios-en 1320 2868
  echo "rendered ios-en/${name}.png"
done

for name in $posters; do
  render "$name" en/ipad ipad-en 2064 2752
  echo "rendered ipad-en/${name}.png"
done
