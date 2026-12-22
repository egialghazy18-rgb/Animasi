#!/usr/bin/env python3
"""Render 02_emu (cahaya FULL) 1080x1920 60fps per potongan 10 detik; bisa dilanjutkan."""
import os, subprocess, shutil, sys, time, hashlib, pathlib, argparse
a = argparse.ArgumentParser(); a.add_argument('--segments', default='segments'); a.add_argument('--gl', default='angle-egl'); a.add_argument('--concurrency', default='2')
o = a.parse_args()
os.environ.update(VIDEO='02_emu', REMOTION_LOOK='full')
TOTAL = 4184; SIZE = 600
h = hashlib.md5()
for f in sorted(pathlib.Path('src').rglob('*')):
    if f.is_file(): h.update(f.read_bytes())
seg = pathlib.Path(o.segments) / h.hexdigest()[:8]; seg.mkdir(parents=True, exist_ok=True)
parts = []
for n, s in enumerate(range(0, TOTAL, SIZE)):
    part = seg / f'part{n:02d}.mp4'; parts.append(part)
    if part.exists(): print('lewati', part.name); continue
    t = time.time()
    subprocess.run(['npx', 'remotion', 'render', 'src/index.ts', 'Video', 'part_tmp.mp4', f'--frames={s}-{min(s + SIZE, TOTAL) - 1}', '--muted',
                    f'--gl={o.gl}', f'--concurrency={o.concurrency}', '--crf=17', '--timeout=240000'], check=True)
    shutil.move('part_tmp.mp4', part)
    left = TOTAL - min(s + SIZE, TOTAL)
    print(f'{part.name} selesai {time.time() - t:.0f} dtk, sisa kira-kira {(time.time() - t) / SIZE * left / 60:.0f} menit', flush=True)
pathlib.Path('list.txt').write_text(''.join(f"file '{p.resolve()}'\n" for p in parts))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'list.txt', '-i', 'public/voice.mp3', '-map', '0:v', '-map', '1:a',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', '69.72', '-movflags', '+faststart', 'perang-emu-full-1080p60.mp4'], check=True)
print('SELESAI: perang-emu-full-1080p60.mp4')
