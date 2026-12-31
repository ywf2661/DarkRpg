# 첫 화면의 인물 그림 다섯 장(docs/art/title-heroes-prompt.md)을 한 사람씩 자른다. 사용: python -I tools/slice_title.py
# art/sheets/title_1~5.png → prototype/sprites/title/<그림 이름>.webp (700×700, 허리가 맨 아래, 머리가 가로 한가운데: 게임이 뒤집어도 머리 자리가 그대로다)
# 배경이 투명하지 않고 체크무늬가 그려진 장이면 무늬를 지운다. 인물은 모두 검은 테두리로 둘러싸여 있어서 안쪽은 다치지 않는다
import os
import numpy as np
from PIL import Image
S = 700
# 장마다 (배율, [(이름, 시트에서 머리 한가운데의 x)], 위로 올릴 만큼). 5번 장은 앞줄에서 손과 코등이가 화면 아래로 잘리지 않게 올린다. 4번과 5번 장은 사람이 크게 나와서 줄인다
SHEETS = {1: (1, [('knight', 300), ('spearman', 814), ('archer', 246), ('priest', 837)]),
          2: (1, [('blood_oath', 376), ('headsman', 822), ('duelist', 292), ('paladin', 837)]),
          3: (1, [('lantern', 307), ('leech_doctor', 806), ('plague_host', 361), ('bugler', 783)]),
          4: (.72, [('gambler', 468), ('hunter', 1252)]),
          5: (.497, [('paladin_caliber', 665)], 44)}
def label(m):
    """이어진 덩어리마다 번호를 매긴다(0은 빈 곳). 줄마다 이어진 구간을 찾아 윗줄 구간과 묶는다"""
    up, runs, prev = [], [], []
    def root(i):
        while up[i] != i: up[i] = up[up[i]]; i = up[i]
        return i
    for y, line in enumerate(m):
        e = np.flatnonzero(np.diff(np.r_[0, line.astype(np.int8), 0])); cur = []; k = 0
        for a, b in zip(e[::2].tolist(), e[1::2].tolist()):
            i = len(up); up.append(i); cur.append((a, b, i)); runs.append((y, a, b, i))
            while k < len(prev) and prev[k][1] <= a: k += 1
            for c, d, j in prev[k:]:
                if c >= b: break
                up[root(j)] = root(i)
        prev = cur
    out = np.zeros(m.shape, int)
    for y, a, b, i in runs: out[y, a:b] = root(i) + 1
    return out
def clear(a):
    """그려진 체크무늬를 지운다"""
    rgb = a[..., :3].astype(int); v = rgb.mean(2); gray = rgb.max(2) - rgb.min(2) <= 14
    lo = np.percentile(np.r_[v[:60].ravel(), v[-60:].ravel()], 1); lab = label(gray & (v > lo - 14))
    bg = lab == np.bincount(lab[lab > 0]).argmax()   # 가장 큰 밝은 회색 덩어리가 배경이다(흰 머리·붕대·유리병은 떨어져 있어서 남는다)
    for _ in range(2):                    # 테두리에 남는 밝은 띠를 깎는다
        near = bg.copy(); near[1:] |= bg[:-1]; near[:-1] |= bg[1:]; near[:, 1:] |= bg[:, :-1]; near[:, :-1] |= bg[:, 1:]
        bg |= near & (v > 70) & gray
    a[bg] = 0; return a
def grow(m):
    q = np.pad(m, 1); return m | q[:-2, 1:-1] | q[2:, 1:-1] | q[1:-1, :-2] | q[1:-1, 2:]
def specks(c):
    """체크무늬를 지우고 남은 부스러기를 지운다. 인물은 검은 테두리 안에 있으므로, 테두리 바깥에 붙은 밝은 회색과
    머리카락 틈처럼 새까만 테두리에만 둘러싸인 흰 점이 흔적이다. 칼날이나 붕대는 테두리 안쪽에 있어서 다치지 않는다"""
    n = 0; ys = np.nonzero(c[..., 3].any(1))[0]; foot = ys.max() - 6   # 맨 아래는 테두리 없이 잘린 옷이라 건드리지 않는다
    while True:
        rgb = c[..., :3].astype(int); v = rgb.mean(2); out = c[..., 3] == 0
        rim = grow(out)   # 바깥에 바로 닿은 밝은 점은 색이 조금 섞였어도 흔적이다
        lab = label(~out & ((v > 80) & (rgb.max(2) - rgb.min(2) <= 26) | rim & (v > 110))); edge = grow(rim); deep = edge
        for _ in range(8): deep = grow(deep)
        bad = np.zeros(out.shape, bool)
        for i in np.unique(lab[deep & (lab > 0)]):
            m = lab == i
            if m.sum() > 400 or np.nonzero(m)[0].max() >= foot: continue
            ring = grow(grow(m)) & ~grow(m) & ~out
            if (m & edge).any() or v[m].max() > 170 and v[ring].mean() < 8: bad |= m
        if not bad.any(): break
        n += int(bad.sum()); c[bad] = 0
    # 맨 바깥 한 겹은 검은 테두리와 체크무늬가 섞인 회색이라, 어두운 화면에서 가는 점선으로 보인다. 둘레에서 가장 어두운 색으로 덮는다
    out = c[..., 3] == 0; v = c[..., :3].astype(int).mean(2); v[out] = 999; src = c.copy()
    for y, x in zip(*np.nonzero(grow(out) & ~out)):
        if y >= foot: continue
        y0, x0 = max(0, y - 1), max(0, x - 1); w = v[y0:y + 2, x0:x + 2]; i, j = np.unravel_index(w.argmin(), w.shape); c[y, x] = src[y0 + i, x0 + j]
    return n
os.makedirs('prototype/sprites/title', exist_ok=True)
for n, (k, people, *up) in SHEETS.items():
    a = np.array(Image.open(f'art/sheets/title_{n}.png').convert('RGBA'))
    drawn = a[..., 3].min() == 255   # 투명하지 않고 체크무늬가 그려진 장
    if drawn: a = clear(a)
    a[a[..., 3] < 60] = 0; h, w = a.shape[:2]; rows = (len(people) + 1) // 2; lab = label(a[..., 3] > 0)
    for i, (name, head) in enumerate(people):
        y0, x0 = i // 2 * h // rows, i % 2 * w // 2; cell = lab[y0:y0 + h // rows, x0:x0 + w // 2]   # 칸에서 가장 큰 덩어리가 그 사람이다. 옆 칸으로 나간 화살까지 함께 온다
        keep = lab == np.bincount(cell[cell > 0]).argmax(); c = a.copy(); c[~keep] = 0
        if drawn: print(name, '부스러기', specks(c)); keep = c[..., 3] > 0
        ys, xs = np.nonzero(keep); y1 = ys.max() + 1; p = Image.fromarray(c).crop((xs.min(), ys.min(), xs.max() + 1, y1))
        p = p.resize((round(p.width * k), round(p.height * k)), Image.LANCZOS) if k != 1 else p
        out = Image.new('RGBA', (S, S)); x = round(S / 2 - (head - xs.min()) * k); out.paste(p, (x, S - p.height - sum(up)))
        assert x >= 0 and x + p.width <= S and p.height <= S, (name, x, p.size)
        out.save(f'prototype/sprites/title/{name}.webp', quality=88, method=4); print(name, p.size, x)
