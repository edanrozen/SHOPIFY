#!/bin/bash
# w=man+dog (8s: wide 0-2.96, dial 2.96-5.04, exit 5.04-8), k=talking knee with its own lip-synced voice
# timeline: wide 0-1.3 | knee 1.3-6.15 | dial 6.15-7.5 | exit 7.5-10
N="fps=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,format=yuv420p"
L(){ echo "-loop 1 -t 10 -i $1.png"; }
ffmpeg -v error -y -i w.mp4 -i k.mp4 $(L open) $(L end) $(L c1) $(L c2) $(L open0) -filter_complex "
[0:v]split=3[w1][w2][w3];
[w1]trim=0.6:2.0,setpts=PTS-STARTPTS,eq=gamma=1.1,$N,trim=0:1.3[a];
[1:v]trim=0.2:5.2,setpts=PTS-STARTPTS,$N,trim=0:4.85[k];
[w2]trim=3.1:4.95,setpts=(PTS-STARTPTS)/1.3,$N,trim=0:1.35[d];
[w3]trim=5.5:8.04,setpts=PTS-STARTPTS,eq=gamma=1.12,$N,tpad=stop_mode=clone:stop_duration=0.5,trim=0:2.5[e];
[a][k][d][e]concat=n=4:v=1[v];
[v][2]overlay=enable='between(t,1.3,3.2)'[v0];[v0][6]overlay=enable='lt(t,1.29)'[v1];[v1][3]overlay=enable='gte(t,7.5)'[v2];
[v2][4]overlay=enable='between(t,1.45,3.4)'[v3];[v3][5]overlay=enable='between(t,3.41,6.14)'[vo];
[1:a]atrim=0.2:5.05,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-15:TP=-1.5,aresample=48000,adelay=1300:all=1[s1];
[0:a]asplit=3[x1][x2][x3];
[x1]atrim=0.6:1.9,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo[y1];
[x2]atrim=3.1:4.95,asetpts=PTS-STARTPTS,atempo=1.3,aresample=48000,aformat=channel_layouts=stereo,adelay=6150:all=1[y2];
[x3]atrim=5.5:8,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,adelay=7500:all=1[y3];
[s1][y1][y2][y3]amix=4:normalize=0:duration=longest,alimiter=limit=0.9,apad,atrim=0:10[ao]" -map "[vo]" -map "[ao]" -t 10 -c:v libx264 -crf 18 -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart out.mp4
