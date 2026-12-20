#!/bin/bash
# 캐시 무효화(?v=타임스탬프) 후 커밋 & push → GitHub Pages 반영
set -e
cd "$(dirname "$0")"
V=$(date +%Y%m%d%H%M%S)
sed -i -E "s/\?v=[0-9A-Z]+/?v=$V/g" index.html cv.html
git add -A
git commit -qm "${1:-update homepage}" || { echo "변경 없음"; exit 0; }
git push -q origin gh-pages
echo "✅ push 완료 (v=$V). 1분 내 https://hanlight910.github.io 반영"
