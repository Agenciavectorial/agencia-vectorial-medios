#!/usr/bin/env python3
"""Monta un video de caso: gancho (3 s) + celular con la grabación + cierre de la agencia + música.
Uso: montar.py carpeta grabacion.webm inicio_s duracion_s musica.mp3 salida.mp4
La carpeta debe tener plan.json y las capas de capas.cjs en carpeta/capas/."""
import json, subprocess, sys, os

d, rec, ini, dur, mus, salida = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), sys.argv[5], sys.argv[6]
A = os.environ.get('ACTIVOS') or os.path.join(os.path.dirname(os.path.abspath(__file__)), 'activos')
plan = json.load(open(os.path.join(d, 'plan.json')))
c = os.path.join(d, 'capas')
ac = plan.get('acento', '#6D28D9').lstrip('#')
PX, PY, PW, PH, B = 176, 290, 728, 1428, 14
SW, SH = PW - 2 * B, PH - 2 * B
INTRO = 3.0
cierre = os.path.join(A, 'cierre.mp4')
CD = 4.166667
total = INTRO + dur + CD

entradas = ['-ss', str(ini), '-t', str(dur), '-i', rec,                         # 0
            '-loop', '1', '-t', str(dur), '-i', f'{c}/mascara.png',               # 1
            '-loop', '1', '-t', str(dur), '-i', f'{c}/sombra.png',                # 2
            '-loop', '1', '-t', str(dur), '-i', f'{c}/marco.png',                 # 3
            '-loop', '1', '-t', str(dur), '-i', f'{c}/titulo.png',                # 4
            '-loop', '1', '-t', str(INTRO), '-i', f'{c}/intro.png',               # 5
            '-i', cierre,                                                          # 6
            '-i', mus]                                                             # 7
tar = plan.get('tarjetas', [])
for i in range(len(tar)):
    entradas += ['-loop', '1', '-t', str(dur), '-i', f'{c}/tarjeta-{i+1}.png']

f = []
f.append(f'[0:v]fps=30,setpts=PTS-STARTPTS,split=3[r1][r2][r3]')
# fondo: la misma grabación, desenfocada y teñida con el color del cliente
f.append(f'[r1]scale=1080:-2,crop=1080:1920,boxblur=28:2,eq=brightness=-0.12:saturation=1.2[bg0]')
f.append(f'color=c=0x{ac}@0.35:s=1080x1920:d={dur},fps=30[tinte]')
f.append(f'[bg0][tinte]overlay=format=auto[bg]')
f.append(f'[r2]scale={SW}:{SH}:flags=lanczos,format=rgba[fg0];[1:v]format=gray,scale={SW}:{SH}[m];[fg0][m]alphamerge[fg]')
f.append(f'[bg][2:v]overlay[s1];[s1][fg]overlay={PX+B}:{PY+B}[s2];[s2][3:v]overlay[s3];[s3][4:v]overlay[s4]')
ult = 's4'
for i, t in enumerate(tar):
    a, b = t['inicio'] - INTRO, t['fin'] - INTRO
    f.append(f'[{8+i}:v]format=rgba,fade=in:st={a}:d=0.25:alpha=1,fade=out:st={b-0.25}:d=0.25:alpha=1[t{i}]')
    f.append(f"[{ult}][t{i}]overlay=enable='between(t,{a},{b})'[o{i}]")
    ult = f'o{i}'
f.append(f'[{ult}]format=yuv420p,setsar=1[pant]')
# intro: primer cuadro de la grabación desenfocado + gancho
f.append(f'[r3]trim=end_frame=1,loop=loop={int(INTRO*30)}:size=1,setpts=N/30/TB,scale=1080:-2,crop=1080:1920,boxblur=36:2,eq=brightness=-0.28:saturation=1.1[ib0]')
f.append(f'color=c=0x{ac}@0.45:s=1080x1920:d={INTRO},fps=30[it]')
f.append(f'[ib0][it]overlay=format=auto[ib];[ib][5:v]overlay,trim=duration={INTRO},format=yuv420p,setsar=1[intro]')
f.append(f'[6:v]fps=30,format=yuv420p,setsar=1[cie]')
f.append(f'[intro][pant][cie]concat=n=3:v=1:a=0[v]')
voz = os.path.join(d, 'voz.mp3')
if os.path.exists(voz):
    # con voz: la música baja y la voz entra cuando termina el gancho
    entradas += ['-i', voz]
    nv = sum(1 for x in entradas if x == '-i') - 1
    f.append(f'[7:a]atrim=duration={total},asetpts=PTS-STARTPTS,volume=0.22,afade=t=in:d=0.5,afade=t=out:st={total-1.5}:d=1.5[mus]')
    f.append(f'[{nv}:a]adelay=300|300,apad,atrim=duration={total}[vz]')
    f.append('[mus][vz]amix=inputs=2:duration=first:normalize=0[a]')
else:
    f.append(f'[7:a]atrim=duration={total},asetpts=PTS-STARTPTS,afade=t=in:d=0.5,afade=t=out:st={total-1.5}:d=1.5[a]')

cmd = ['ffmpeg', '-v', 'error', '-y'] + entradas + ['-filter_complex', ';'.join(f), '-map', '[v]', '-map', '[a]',
       '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '30',
       '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', '-t', str(total), salida]
subprocess.run(cmd, check=True)
# portada: el gancho
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '1.5', '-i', salida, '-frames:v', '1', '-q:v', '3',
                os.path.join(os.path.dirname(salida), 'portada-video.jpg')], check=True)
print(salida, round(total, 2), 's')
