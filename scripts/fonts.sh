#!/usr/bin/env bash
# Builds the small font subsets in dist/fonts from Inter (SIL OFL) and DejaVu Sans Mono (Bitstream Vera license).
set -euo pipefail
cd "$(dirname "$0")/.."
U="U+0020-007E,U+00A0-00BB,U+00D7,U+0401,U+0410-044F,U+0451,U+2010-2027,U+2030,U+2116,U+2190-2193,U+2212,U+20BD,U+2116,U+2605,U+2713,U+00B0,U+00AB,U+00BB"
I=/usr/share/fonts/opentype/inter
for pair in "Inter-Regular:inter-400" "Inter-SemiBold:inter-600" "Inter-Bold:inter-700" "InterDisplay-Black:inter-display-900"; do
  src=${pair%%:*}; out=${pair##*:}
  pyftsubset "$I/$src.otf" --unicodes="$U" --layout-features='kern,liga,calt,tnum,case,ss01' --flavor=woff2 --output-file="dist/fonts/$out.woff2"
done
pyftsubset /usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf --unicodes="$U" --flavor=woff2 --output-file=dist/fonts/mono-700.woff2
ls -la dist/fonts
