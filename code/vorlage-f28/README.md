Arbeitsordner war /root/nami28 (flüchtig). Build: build28.sh (scene12.ts 1-368 + p_help + p_scenes + p_v7h + p_people + p28_head + tr + fx2d + p27v2_help + p28a/b/c/z → scene28.ts → esbuild). Libs per npm in den Arbeitsordner (flubber, bezier-easing, simplex-noise).
Render: node render.cjs <out> 2 <w> 4 [frames.json] (überspringt vorhandene PNG). Stimme: Take A, build_voice.py MARK, voice/voice.wav. Musik weihnacht_leicht_B.mp3, audio/ep28_audio.py, Limiter volume=2.6dB,alimiter=0.83.
Untertitel: SHOTY=0:1470,1:640,2:1330,3:1330,4:940,5:1190,6:1460,7:1460,8:1460,9:1460,10:1490,11:700 CUTS=2.08,3.70,6.62,8.50,12.50,16.50,21.72,24.50,27.70,29.62,32.15 python3 captions.py out/captions.ass 1125
Cover: cat scene28.ts thumbkit.ts cover28.ts > st28.ts (im Arbeitsordner!) → esbuild → cover.cjs.
