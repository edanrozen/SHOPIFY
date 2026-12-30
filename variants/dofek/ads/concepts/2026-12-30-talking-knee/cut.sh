#!/bin/bash
# a=bare talk, d=put on, k=brace talk, w=woman. P0/P1 = part of d used, SP = speed
P0=${P0:-0.3}; P1=${P1:-4.0}; T2=1.75; W0=${W0:-6.7}
SP=$(python3 -c "print(($P1-$P0)/$T2)")
N="fps=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,format=yuv420p"
# timeline: a 0-3.27 | d 3.27-5.02 | k 5.02-8.72 | w 8.72-10.0
ffmpeg -v error -y -i a.mp4 -i d.mp4 -i k.mp4 -i w.mp4 -i l1.mp3 -i l2.mp3 -loop 1 -t 10 -i open.png -loop 1 -t 10 -i end.png -loop 1 -t 10 -i c1.png -loop 1 -t 10 -i c2.png -loop 1 -t 10 -i c3.png -loop 1 -t 10 -i c4.png -loop 1 -t 10 -i c5.png -filter_complex "
[0:v]trim=0.27:3.6,setpts=PTS-STARTPTS,eq=gamma=1.18,$N,tpad=stop_mode=clone:stop_duration=1,trim=0:3.27[a];
[1:v]trim=$P0:$P1,setpts=(PTS-STARTPTS)/$SP,$N,trim=0:$T2[d];
[2:v]trim=0.25:4.0,setpts=PTS-STARTPTS,eq=gamma=1.18,$N,trim=0:3.15[k];
[3:v]trim=$W0:9.9,setpts=(PTS-STARTPTS)/1.38,$N,trim=0:1.83[w];
[a][d][k][w]concat=n=4:v=1[v];
[v][6]overlay=enable='lt(t,3.27)'[v1];[v1][7]overlay=enable='gte(t,8.17)'[v2];
[v2][8]overlay=enable='between(t,0,1.62)'[v3];[v3][9]overlay=enable='between(t,1.63,3.27)'[v4];
[v4][10]overlay=enable='between(t,5.02,6.2)'[v5];[v5][11]overlay=enable='between(t,6.21,8.16)'[v6];[v6][12]overlay=enable='gte(t,8.17)'[vo];
[4:a]aresample=48000,aformat=channel_layouts=stereo[s1];
[5:a]aresample=48000,aformat=channel_layouts=stereo,adelay=5020:all=1[s2];
[1:a]atrim=$P0:$P1,asetpts=PTS-STARTPTS,atempo=$SP,aresample=48000,aformat=channel_layouts=stereo,volume=0.9,adelay=3270:all=1[s3];
[3:a]atrim=0:4,asetpts=PTS-STARTPTS,aloop=2:192000,aresample=48000,aformat=channel_layouts=stereo,volume=0.35,atrim=0:10[s4];
[s1][s2][s3][s4]amix=4:normalize=0:duration=longest,alimiter=limit=0.9,atrim=0:10[ao]" -map "[vo]" -map "[ao]" -t 10 -c:v libx264 -crf 18 -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart out.mp4
ffprobe -v error -show_entries format=duration,size -of csv out.mp4
