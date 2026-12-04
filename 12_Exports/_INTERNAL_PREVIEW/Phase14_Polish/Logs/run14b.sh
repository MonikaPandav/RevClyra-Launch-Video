#!/bin/bash
SP="/c/Users/PANDAV~1/AppData/Local/Temp/claude/829d5b2674927328/a0d37479-1c01-4ca8-90c9-6326c1dfd622/scratchpad"
R="/c/Users/Pandav Monika/OneDrive/Desktop/launch video/11_Remotion"; FF="$R/node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
cd "$R"
L="$SP/p14/logs/run14b.log"; : > "$L"; step(){ echo "[$(date +%T)] $*" >> "$L"; }
step mainmp4; timeout 2700 npx remotion render "$SP/p14/bundle14" RevClyraMainFilm "$SP/p14/out/_INTERNAL_PREVIEW_RevClyra_MainFilm_Polished_v1.mp4" --codec=h264 --muted --concurrency=2 --overwrite > "$SP/p14/logs/mainmp4_14.log" 2>&1 </dev/null; step "mainmp4 rc=$?"
step silentmp4; timeout 2700 npx remotion render "$SP/p14/bundle14" RevClyraSilentExhibition "$SP/p14/out/_INTERNAL_PREVIEW_RevClyra_SilentExhibition_Polished_v1.mp4" --codec=h264 --muted --concurrency=2 --overwrite > "$SP/p14/logs/silentmp4_14.log" 2>&1 </dev/null; step "silentmp4 rc=$?"
step enc; mkdir -p "$SP/p14/enc"; timeout 1800 "$FF" -y -hide_banner -loglevel error -framerate 30 -i "$SP/p14/main/element-%04d.png" -c:v libx264 -profile:v high -preset slow -qp 18 -bf 0 -force_key_frames "expr:eq(n,3429)" -vf "scale=out_range=tv:out_color_matrix=bt709,format=yuv420p" -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart -an "$SP/p14/enc/delivery_trial_qp18_bf0_key3429_main.mp4" > "$SP/p14/logs/enc14.log" 2>&1 </dev/null; step "enc rc=$?"
step jobs; JOBLOG="$SP/p14/logs/jobs14.log" timeout 2400 "$SP/p14/jobs14.sh" "$SP/p14/joblist14.txt"; step "jobs rc=$?"
step DONE
