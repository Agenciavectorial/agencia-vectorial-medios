#!/usr/bin/env python3
"""Arma un caso completo: base.json + marcas.json -> plan.json -> capas -> video.mp4 + portada.
Uso: armar.py carpeta-del-caso musica.mp3"""
import json, os, subprocess, sys
d, mus = os.path.abspath(sys.argv[1]), sys.argv[2]
T = '/tmp/claude-0/s/749370703498/scratchpad/tools'
base = json.load(open(f'{d}/base.json'))
m = json.load(open(f'{d}/marcas.json'))
ini, fin = m['lista'], m['fin']
dur = round(fin - ini, 2)
marcas = [m[t['marca']] for t in base['tarjetas']] + [fin]
plan = {k: v for k, v in base.items() if k != 'tarjetas'}
plan['tarjetas'] = []
for i, t in enumerate(base['tarjetas']):
    a = round(3 + marcas[i] - ini + (0.3 if i == 0 else 0.4), 1)
    b = round(3 + marcas[i + 1] - ini - 0.3, 1)
    plan['tarjetas'].append({'t': t['t'], 'inicio': a, 'fin': b})
plan['cierre'] = '¿Quieres uno así para tu negocio?'
plan['boton'] = 'Escríbenos por WhatsApp'
plan['musica'] = os.path.basename(mus)
json.dump(plan, open(f'{d}/plan.json', 'w'), ensure_ascii=False, indent=1)
subprocess.run(['node', f'{T}/capas.cjs', f'{d}/plan.json', f'{d}/capas'], check=True)
subprocess.run(['python3', f'{T}/montar.py', d, f'{d}/grabacion.mp4', str(ini), str(dur), mus, f'{d}/video.mp4'], check=True)
