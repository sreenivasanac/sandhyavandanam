#!/bin/zsh
# Builds the copy of the site published as a Claude artifact (dist-artifact/). The artifact frame serves the page's own
# files from an unknown path, so asset URLs are made relative; it can't share M4A, so chant clips become MP3; and claude.ai
# wants a <meta name="claude:search"> description. Publish dist-artifact/ with the claude-artifacts publish_files tool.
set -euo pipefail
cd "${0:A:h}/.."
rm -rf dist-artifact
VITE_ARTIFACT=1 CAP=1 pnpm exec vite build --base ./ --outDir dist-artifact

# Content JSON and components use root paths (/audio, /img, /badges); point them at the page's own folder.
perl -pi -e 's#(["'"'"'`])/(audio|img|badges)/#$1./$2/#g; s#\.m4a\b#.mp3#g' dist-artifact/assets/*.js

for f in dist-artifact/audio/*.m4a; do
  ffmpeg -loglevel error -y -i "$f" -codec:a libmp3lame -q:a 5 "${f%.m4a}.mp3"
  rm "$f"
done

perl -0pi -e 's#(</title>)#$1\n    <meta name="claude:search" content="A step-by-step guide to the daily Sandhyavandanam prayer ritual of the Krishna Yajur Veda, Smarta and Sri Vaishnava traditions. Each screen shows one step with a picture, the mantra in a chosen script, its meaning and a chant button. Morning, noon and evening sandhya, a Gayatri japa counter and the day\x27s panchanga. Warm paper-coloured pages, like a manuscript." />#' dist-artifact/index.html
rm -f dist-artifact/robots.txt dist-artifact/sitemap.xml # search-engine files mean nothing inside an artifact
echo "dist-artifact:$(find dist-artifact -type f | wc -l | tr -d ' ') files, $(du -sh dist-artifact | cut -f1)"
