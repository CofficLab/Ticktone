#!/bin/zsh
# Render Ticktone App Store posters for every language.
# Poster sources live in ../src; outputs are written next to this script.
#   mac-<lang>/                 2880 × 1800   (macOS 16:10)
#   ios-<lang>/                 1320 × 2868   (iPhone 6.9", optional large-display slot)
#   ios-medium-<lang>/          1206 × 2622   (iPhone 6.3", required ASC slot)
#   ipad-<lang>/                2064 × 2752   (iPad 13")
# <lang> is one of hans hant ja en es de fr pt ko.
set -euo pipefail

cd "$(dirname "$0")"

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
# Isolated profile so renders don't collide with a running Chrome instance.
PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT

render() {
  local name="$1" srcdir="$2" outdir="$3" w="$4" h="$5"
  mkdir -p "$outdir"
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars \
    --user-data-dir="$PROFILE" --no-first-run --no-default-browser-check \
    --force-device-scale-factor=1 --window-size="${w},${h}" \
    --virtual-time-budget=4000 \
    --screenshot="${outdir}/${name}.png" \
    "file://$PWD/../src/${srcdir}/${name}.html" 2>/dev/null
}

posters=(01-overview 02-tempo 03-signature 04-accent 05-practice 06-presets)
langs=(hans hant ja en es de fr pt ko)

for lang in $langs; do
  for name in $posters; do
    render "$name" "$lang/mac" "mac-$lang" 2880 1800
    echo "rendered mac-$lang/${name}.png"
  done
  for name in $posters; do
    render "$name" "$lang/ios" "ios-$lang" 1320 2868
    echo "rendered ios-$lang/${name}.png"
  done
  for name in $posters; do
    render "$name" "$lang/ipad" "ipad-$lang" 2064 2752
    echo "rendered ipad-$lang/${name}.png"
  done
done

# App Store Connect requires the "iPhone with Dynamic Island (medium display)" slot
# (1179x2556 or 1206x2622). The 1320x2868 renders only fit the optional large-display
# slot, so derive a 1206x2622 set from them.
python3 - <<'PY'
from pathlib import Path
from PIL import Image

langs = ("hans", "hant", "ja", "en", "es", "de", "fr", "pt", "ko")
for lang in langs:
    src, dst = f"ios-{lang}", f"ios-medium-{lang}"
    dst_dir = Path(dst)
    dst_dir.mkdir(exist_ok=True)
    for p in sorted(Path(src).glob("*.png")):
        Image.open(p).convert("RGB").resize((1206, 2622), Image.LANCZOS).save(
            dst_dir / p.name, optimize=True
        )
        print(f"rendered {dst_dir}/{p.name}")
PY
