# GPT 시트(투명 배경, 가로 5포즈: 대기/공격/피격/회피/쓰러짐)를 게임용 스트립으로.
# 사용: python -I tools/slice_sheets.py <원본폴더> <출력폴더>
# 덩어리(연결 영역)별로 나눈 뒤 큰 덩어리 5개를 몸으로 보고, 떨어진 조각은 가까운 몸에 붙인다.
# <이름>_battle.png는 그 직업만의 전투 자세 3포즈다. 따로 내지 않고 <이름>.png의 뒤에 이어 붙인다(둘을 같은 폴더에 넣고 돌린다)
import sys, glob, os
from collections import deque
import numpy as np
from PIL import Image
SRC, DST = sys.argv[1], sys.argv[2]
SCALE, STEP = 4, 2           # 결과 1/4 축소, 라벨링은 1/2 해상도
# 시트마다 원본 해상도·원하는 덩치가 다를 때 축소 비율을 따로 준다(작을수록 크게 나옴)
SCALE_BY_NAME = {'gate_guard': 3.5, 'gate_hook': 2.75, 'whispers': 4.6, 'wail': 3.9,
                 'hook_brute': 1.4,    # 887px 시트 + 기사보다 약 1.3배 큰 덩치
                 'watcher': 2.1,       # 보스. 기사의 약 1.8배
                 'headsman': 3.7, 'lantern': 3.75,  # 1651px 시트. 사형집행인은 기사보다 조금 크게
                 'garden_bud': 4.4, 'feather_rain': 4.4, 'web_weaver': 3.5, 'thousand_prayers': 3.7,
                 'bladed_bloom': 2.5,  # 보스. 기사의 약 1.7배
                 'digger': 2.9, 'ward_nurse': 3.75, 'frozen_cry': 4.2, 'doll_jack': 3.3, 'plague_host': 4.2, 'paladin': 3.75, 'paladin_caliber': 3.75, 'leech_doctor': 4.25,
                 'bomber': 4.4, 'crossbowman': 4.15, 'crossbowman_battle': 5.7,  # 폭파공은 기사보다 조금 작게, 쇠뇌 사수는 모자까지 기사만큼
                 'warden': 2.6}        # 보스. 기사의 약 1.75배
os.makedirs(DST, exist_ok=True)

def label(m):
    h, w = m.shape; lab = np.zeros((h, w), int); n = 0
    for y, x in zip(*np.nonzero(m)):
        if lab[y, x]: continue
        n += 1; lab[y, x] = n; q = deque([(y, x)])
        while q:
            cy, cx = q.popleft()
            for ny in (cy-1, cy, cy+1):
                for nx in (cx-1, cx, cx+1):
                    if 0 <= ny < h and 0 <= nx < w and m[ny, nx] and not lab[ny, nx]:
                        lab[ny, nx] = n; q.append((ny, nx))
    return lab, n

for f in sorted(glob.glob(os.path.join(SRC, '*.png'))):
    name = os.path.splitext(os.path.basename(f))[0].lower().replace(' ', '_')
    im = Image.open(f).convert('RGBA')
    px = np.array(im); corners = px[[0, 0, -1, -1], [0, -1, 0, -1]]
    if corners[:, 3].min() == 255 and np.abs(corners.astype(int) - corners[0]).max() <= 3:
        # 배경이 안 지워진 시트: 모서리 색과 거의 같은 픽셀을 투명하게
        bg = corners[0, :3].astype(int)
        px[np.abs(px[:, :, :3].astype(int) - bg).max(axis=2) <= 8] = 0
        im = Image.fromarray(px); print(name, '배경색', tuple(bg), '제거')
    A = np.array(im)[:, :, 3]; N = 3 if name.endswith('_battle') else 5
    scale = SCALE_BY_NAME.get(name, SCALE)
    small = A[::STEP, ::STEP] > 40
    lab, n = label(small)
    areas = np.bincount(lab.ravel())[1:]
    order = np.argsort(-areas)
    bodies = [i + 1 for i in order[:N]]
    if len(bodies) < N or areas[order[N-1]] < areas[order[0]] * 0.08:
        print(name, f'!! 몸 {N}개를 못 찾음, 건너뜀'); continue
    cx = {b: np.nonzero(lab == b)[1].mean() for b in bodies}
    bodies.sort(key=lambda b: cx[b])
    owner = np.zeros(n + 1, int)
    for k, b in enumerate(bodies): owner[b] = k + 1
    for i in range(1, n + 1):             # 조각 → x 중심이 가장 가까운 몸
        if not owner[i]:
            x = np.nonzero(lab == i)[1].mean()
            owner[i] = min(range(N), key=lambda k: abs(cx[bodies[k]] - x)) + 1
            # 쓰러진 몸보다 위에 떠 있는 조각(옆 포즈가 쏜 화살, 티끌)은 시체 것이 아니므로 버림
            if N == 5 and owner[i] == 5 and np.nonzero(lab == i)[0].max() < np.nonzero(lab == bodies[4])[0].min(): owner[i] = 0
    frame_of = owner[lab].repeat(STEP, 0).repeat(STEP, 1)[:A.shape[0], :A.shape[1]]
    rgba = np.array(im); frames = []
    for k in range(1, N + 1):
        sel = (frame_of == k) & (A > 0)
        ys, xs = np.nonzero(sel)
        crop = rgba[ys.min():ys.max()+1, xs.min():xs.max()+1].copy()
        crop[~sel[ys.min():ys.max()+1, xs.min():xs.max()+1]] = 0
        ax = int(np.median(xs)) - xs.min()   # 몸통 기준점(가는 무기 영향 적음)
        frames.append((crop, ax))
    half = max(max(ax, c.shape[1] - ax) for c, ax in frames)
    ch = max(c.shape[0] for c, _ in frames); cw = half * 2
    strip = np.zeros((ch, cw * N, 4), np.uint8)
    for i, (c, ax) in enumerate(frames):  # 발바닥 기준, 기준점을 칸 가운데로
        x0 = i * cw + half - ax; y0 = ch - c.shape[0]
        strip[y0:y0+c.shape[0], x0:x0+c.shape[1]] = c
    out = Image.fromarray(strip).resize((N * round(cw / scale), round(ch / scale)), Image.BOX)
    if N == 3:                            # 방금 자른 다섯 포즈와 칸을 맞춰 한 줄로
        name = name[:-7]; assert os.path.exists(os.path.join(SRC, name + '.png')), name + '.png도 함께 넣는다'
        a = Image.open(os.path.join(DST, name + '.png')); parts = [(a, a.width // 5, 5), (out, out.width // 3, 3)]
        w, h = max(p[1] for p in parts), max(p[0].height for p in parts); w += w % 2; out = Image.new('RGBA', (w * 8, h)); x = 0
        for s, c, n in parts:
            for i in range(n): f = s.crop((i * c, 0, i * c + c, s.height)); out.paste(f, (x + (w - c) // 2, h - s.height)); x += w
    out.save(os.path.join(DST, name + '.png'))
    print(name, 'ok', out.size)
