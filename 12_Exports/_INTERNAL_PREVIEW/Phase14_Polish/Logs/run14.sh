#!/bin/bash
SP="/c/Users/PANDAV~1/AppData/Local/Temp/claude/829d5b2674927328/a0d37479-1c01-4ca8-90c9-6326c1dfd622/scratchpad"
cd "/c/Users/Pandav Monika/OneDrive/Desktop/launch video/11_Remotion"
L="$SP/p14/logs/run14.log"; : > "$L"; step(){ echo "[$(date +%T)] $*" >> "$L"; }
step bundle; timeout 300 npx remotion bundle src/index.ts --out-dir="$SP/p14/bundle14" > "$SP/p14/logs/bundle14.log" 2>&1 </dev/null; step "bundle rc=$?"
step mainseq; timeout 2700 npx remotion render "$SP/p14/bundle14" RevClyraMainFilm "$SP/p14/main" --sequence --image-format=png --concurrency=2 > "$SP/p14/logs/mainseq14.log" 2>&1 </dev/null; step "mainseq rc=$?"
step silentseq; timeout 2700 npx remotion render "$SP/p14/bundle14" RevClyraSilentExhibition "$SP/p14/silent" --sequence --image-format=png --concurrency=2 > "$SP/p14/logs/silentseq14.log" 2>&1 </dev/null; step "silentseq rc=$?"
step DONE
