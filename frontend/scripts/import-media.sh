#!/bin/zsh
# Render çıktılarını (PlanAnimasyon/out/site) siteye WebP olarak alır.
#   scripts/import-media.sh [kaynak]   varsayılan: ../../PlanAnimasyon/out/site
set -e
cd "$(dirname "$0")/.."
SRC=${1:-../../PlanAnimasyon/out/site}
FF=${FFMPEG:-$HOME/.claude/skills/yumurta-stili/.bin/ffmpeg}
for d in asama asama-m oda; do
  [ -d "$SRC/$d" ] || continue
  mkdir -p public/media/$d
  for f in $SRC/$d/*.jpg; do
    out=public/media/$d/$(basename ${f%.jpg}).webp
    "$FF" -y -loglevel error -i "$f" -c:v libwebp -quality 80 -compression_level 6 "$out"
  done
done
du -sh public/media/* 2>/dev/null
