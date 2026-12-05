#!/usr/bin/env python3
"""Procedural 'liquid chrome' renders for Bridge of Minds Option D.
Metaball height field -> normals -> studio lighting with a blue chrome environment.
Usage: render.py <scene> <out> [--video secs] [--w W --h H]"""
import sys, subprocess, numpy as np
from PIL import Image

BLUE = np.array([30, 63, 225]) / 255.0
DEEP = np.array([6, 14, 70]) / 255.0
WHITE = np.ones(3)
BLACK = np.zeros(3)

SCENES = {
    # name: (background, balls[(cx, cy, r, ax, ay, phase)], env tilt, threshold)
    'hero':  ('black', [(.30,.55,.20,.10,.08,0),(.55,.45,.24,.08,.10,1.7),(.75,.60,.17,.09,.07,3.1),(.45,.70,.14,.12,.05,4.2),(.62,.30,.12,.07,.09,5.3)], 0.0, .55),
    'p1':    ('white', [(.40,.50,.22,.06,.05,0),(.62,.48,.20,.05,.07,2.0),(.52,.65,.13,.07,.04,4.0)], .6, .55),
    'p2':    ('blue',  [(.50,.50,.26,.03,.03,0),(.30,.35,.10,.07,.05,1.5),(.72,.68,.11,.06,.07,3.3)], 1.2, .52),
    'p3':    ('white', [(.35,.40,.15,.08,.06,0),(.60,.55,.18,.07,.08,1.2),(.45,.72,.12,.09,.05,2.6),(.72,.30,.10,.05,.09,4.1)], 1.8, .55),
    'p4':    ('black', [(.50,.52,.24,.05,.06,0),(.68,.38,.12,.08,.05,2.2)], 2.4, .55),
    'p5':    ('blue',  [(.25,.50,.14,.05,.10,0),(.45,.50,.14,.05,.10,1.0),(.65,.50,.14,.05,.10,2.0),(.85,.50,.12,.05,.10,3.0)], 3.0, .53),
    'p6':    ('white', [(.50,.45,.20,.10,.04,0),(.36,.62,.14,.06,.08,2.5),(.66,.64,.15,.07,.06,4.4)], 3.6, .55),
    'about': ('white', [(.45,.48,.22,.05,.06,0),(.62,.60,.16,.06,.05,2.0),(.33,.66,.10,.06,.07,4.0)], .9, .55),
    'menu':  ('blue',  [(.55,.50,.24,.06,.06,0),(.35,.40,.12,.07,.05,2.0)], 2.0, .55),
}

SCALE = {'hero': 1.3, 'p1': 1.25, 'p2': 1.35, 'p3': 1.0, 'p4': 1.15, 'p5': .95, 'p6': 1.2, 'about': 1.3, 'menu': 1.3}

def bg_color(name, X, Y):
    if name == 'white':
        g = 0.965 - 0.05 * Y
        return np.stack([g, g, g + .01], -1)
    if name == 'blue':
        t = (0.55 * Y + 0.45 * X)[..., None]
        return BLUE * (1 - t) + DEEP * t * 1.4
    t = (Y)[..., None]
    return np.zeros_like(X)[..., None] + np.array([.02, .02, .04]) * (1 - t)

def frame(scene, W, H, t, period):
    bg, balls, tilt, thr = SCENES[scene]
    S = SCALE.get(scene, 1.5) * (1.0 if W >= H else 1.25)
    aspect = W / H
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    X, Y = x / W, y / H
    h = np.zeros((H, W), np.float32)
    ph = 2 * np.pi * t / period
    for cx, cy, r, ax, ay, p in balls:
        bx = cx + ax * np.sin(ph + p)
        by = cy + ay * np.cos(ph * (1 if p % 2 < 1 else -1) + p * 1.3)
        d2 = ((X - bx) * aspect) ** 2 + (Y - by) ** 2
        h += np.exp(-d2 / ((r * S) ** 2 * .5))
    mask = np.clip((h - thr) / 0.035, 0, 1)
    gy, gx = np.gradient(h)
    k = 26.0 * (W / 640) * (S * S if W < H or scene != 'hero' else 1)
    n = np.stack([-gx * k, -gy * k, np.ones_like(h)], -1)
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    nx, ny, nz = n[..., 0], n[..., 1], n[..., 2]
    # environment bands (studio softboxes) reflected in chrome
    e = np.sin(nx * 4.2 + ny * 2.4 + tilt + ph * .5) * .5 + .5
    e2 = np.sin(ny * 6.0 - nx * 1.5 + tilt * 1.7) * .5 + .5
    L = np.array([-.45, -.6, .66]); L /= np.linalg.norm(L)
    diff = np.clip((n * L).sum(-1), 0, 1)
    R = 2 * nz[..., None] * n - np.array([0, 0, 1])
    spec = np.clip((R * L).sum(-1), 0, 1) ** 60
    fres = (1 - nz) ** 2
    base = DEEP[None, None] * (1 - e[..., None]) + BLUE[None, None] * e[..., None]
    col = base * (.35 + .9 * diff[..., None]) + WHITE * (e2[..., None] ** 8) * .55 + WHITE * spec[..., None] * 1.1
    col = col + fres[..., None] * (np.array([.55, .65, 1.0]) * .6)
    bgc = bg_color(bg, X, Y)
    # soft contact shadow on light backgrounds
    if bg == 'white':
        sh = np.clip((np.roll(np.roll(h, int(H * .05), 0), int(W * .02), 1) - thr + .25) / .4, 0, 1)
        bgc = bgc * (1 - .18 * sh[..., None])
    out = bgc * (1 - mask[..., None]) + col * mask[..., None]
    # film grain
    out += (np.random.rand(H, W, 1) - .5) * .035
    return (np.clip(out, 0, 1) * 255).astype(np.uint8)

if __name__ == '__main__':
    scene, out = sys.argv[1], sys.argv[2]
    args = sys.argv[3:]
    W = int(args[args.index('--w') + 1]) if '--w' in args else 1280
    H = int(args[args.index('--h') + 1]) if '--h' in args else 720
    if '--video' in args:
        secs = float(args[args.index('--video') + 1]); fps = 24; n = int(secs * fps)
        sw, sh = W // 2, H // 2
        p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{sw}x{sh}', '-r', str(fps), '-i', '-',
                              '-vf', f'scale={W}:{H}:flags=bicubic,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '27', '-movflags', '+faststart', '-an', out], stdin=subprocess.PIPE)
        for i in range(n):
            p.stdin.write(frame(scene, sw, sh, i / fps, secs).tobytes())
        p.stdin.close(); p.wait()
    else:
        Image.fromarray(frame(scene, W, H, 0.7, 4)).save(out, quality=86)
