#!/bin/bash
# Bounded one-frame verification renders from the Phase 14 bundle. Usage: jobs14.sh <joblist>  (lines: comp frame outname)
SP="/c/Users/PANDAV~1/AppData/Local/Temp/claude/829d5b2674927328/a0d37479-1c01-4ca8-90c9-6326c1dfd622/scratchpad"
cd "/c/Users/Pandav Monika/OneDrive/Desktop/launch video/11_Remotion"
LOG="${JOBLOG:-$SP/p14/logs/jobs14.log}"; : > "$LOG"
while read -r comp frame out; do
  [ -z "$comp" ] && continue
  for attempt in 1 2; do
    tmp="$SP/p14/job_tmp"; rm -rf "$tmp"; mkdir -p "$tmp"
    timeout 180 npx remotion render "$SP/p14/bundle14" "$comp" "$tmp" --sequence --image-format=png --frames=$frame-$frame --concurrency=1 --log=error >/dev/null 2>&1 </dev/null
    rc=$?
    f=$(ls "$tmp"/*.png 2>/dev/null | head -1)
    if [ $rc -eq 0 ] && [ -n "$f" ]; then mkdir -p "$(dirname "$SP/p14/vr/$out")"; mv "$f" "$SP/p14/vr/$out"; echo "OK $comp $frame $out (attempt $attempt)" >> "$LOG"; break; fi
    echo "FAIL rc=$rc $comp $frame attempt $attempt" >> "$LOG"
  done
done < "$1"
echo DONE >> "$LOG"
