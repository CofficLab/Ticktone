#!/bin/zsh
# Render Ticktone App Store posters (zh-Hans, zh-Hant, ja and en).
# Poster sources live in ../src; outputs are written next to this script.
#   mac-hans/ mac-hant/ mac-ja/ mac-en/         2880 × 1800   (macOS 16:10)
#   ios-hans/ ios-hant/ ios-ja/ ios-en/         1320 × 2868   (iPhone 6.9", optional large-display slot)
#   ios-medium-hans/ ios-medium-hant/ ios-medium-ja/ ios-medium-en/  1206 × 2622  (iPhone 6.3", required ASC slot)
#   ipad-hans/ ipad-hant/ ipad-ja/ ipad-en/      2064 × 2752   (iPad 13")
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
    "file://$PWD/../src/${srcdir}/${name}.html" 2>/dev/null
}

posters=(01-overview 02-tempo 03-signature 04-accent 05-practice 06-presets)

for name in $posters; do
  render "$name" hans/mac mac-hans 2880 1800
  echo "rendered mac-hans/${name}.png"
done

for name in $posters; do
  render "$name" hans/ios ios-hans 1320 2868
  echo "rendered ios-hans/${name}.png"
done

for name in $posters; do
  render "$name" hans/ipad ipad-hans 2064 2752
  echo "rendered ipad-hans/${name}.png"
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

for name in $posters; do
  render "$name" hant/mac mac-hant 2880 1800
  echo "rendered mac-hant/${name}.png"
done

for name in $posters; do
  render "$name" hant/ios ios-hant 1320 2868
  echo "rendered ios-hant/${name}.png"
done

for name in $posters; do
  render "$name" hant/ipad ipad-hant 2064 2752
  echo "rendered ipad-hant/${name}.png"
done

for name in $posters; do
  render "$name" ja/mac mac-ja 2880 1800
  echo "rendered mac-ja/${name}.png"
done

for name in $posters; do
  render "$name" ja/ios ios-ja 1320 2868
  echo "rendered ios-ja/${name}.png"
done

for name in $posters; do
  render "$name" ja/ipad ipad-ja 2064 2752
  echo "rendered ipad-ja/${name}.png"
done

# App Store Connect requires the "iPhone with Dynamic Island (medium display)" slot
# (1179x2556 or 1206x2622). The 1320x2868 renders only fit the optional large-display
# slot, so derive a 1206x2622 set from them.
python3 - <<'PY'
from pathlib import Path
from PIL import Image

for src, dst in (("ios-hans", "ios-medium-hans"), ("ios-hant", "ios-medium-hant"), ("ios-ja", "ios-medium-ja"), ("ios-en", "ios-medium-en")):
    dst_dir = Path(dst)
    dst_dir.mkdir(exist_ok=True)
    for p in sorted(Path(src).glob("*.png")):
        Image.open(p).convert("RGB").resize((1206, 2622), Image.LANCZOS).save(
            dst_dir / p.name, optimize=True
        )
        print(f"rendered {dst_dir}/{p.name}")
PY
