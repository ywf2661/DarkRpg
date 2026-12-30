# 아이콘 시트를 게임용 한 장으로. 순서와 뜻은 docs/art/item-prompt.md(아이템 6×3칸), docs/art/boon-icons-prompt.md(강화 4×3칸)
# 사용: python -I tools/slice_items.py art/sheets/items.png prototype/sprites/items.webp
#       python -I tools/slice_items.py art/sheets/boons.png prototype/sprites/boons.webp 4
#       python -I tools/slice_items.py art/sheets/coin.png prototype/sprites/coin.webp 1   (그림 하나짜리)
# 배경이 투명하지 않고 체크무늬가 그려진 시트면 무늬를 지운다. 아이템은 모두 검은 테두리로 둘러싸여 있어서 안쪽은 다치지 않는다.
import sys
from collections import deque
import numpy as np
from PIL import Image
COLS = int(sys.argv[3]) if len(sys.argv) > 3 else 6; ROWS = 3 if COLS > 1 else 1   # 한 줄의 칸 수, 줄 수
CELL, FIT = 160, 152                      # 칸 크기, 그 안에서 아이템의 긴 쪽 길이
im = Image.open(sys.argv[1]).convert('RGBA'); px = np.array(im); h, w = px.shape[:2]

if px[..., 3].min() == 255:
    rgb = px[..., :3].astype(int); lo, gray = rgb.min(2), rgb.max(2) - rgb.min(2) <= 10
    paper = gray & (lo >= 195); bg = np.zeros((h, w), bool); seen = bg.copy()
    for y, x in zip(*np.nonzero(paper)):  # 이어진 밝은 회색 덩어리마다
        if seen[y, x]: continue
        seen[y, x] = True; q = deque([(y, x)]); blob = []
        while q:
            cy, cx = q.popleft(); blob.append((cy, cx))
            for ny, nx in ((cy-1, cx), (cy+1, cx), (cy, cx-1), (cy, cx+1)):
                if 0 <= ny < h and 0 <= nx < w and paper[ny, nx] and not seen[ny, nx]:
                    seen[ny, nx] = True; q.append((ny, nx))
        ys, xs = np.array(blob).T
        if len(blob) > 80 and lo[ys, xs].std() > 8: bg[ys, xs] = True   # 체크무늬가 있는 것만 배경(유리병의 흰 빛은 남긴다)
    for _ in range(3):                    # 테두리에 남는 밝은 띠를 깎는다
        near = bg.copy(); near[1:] |= bg[:-1]; near[:-1] |= bg[1:]; near[:, 1:] |= bg[:, :-1]; near[:, :-1] |= bg[:, 1:]
        bg |= near & (gray & (lo > 60))
    px[bg] = 0
px[px[..., 3] < 60] = 0; im = Image.fromarray(px); A = px[..., 3] > 0

def runs(line, least=12):
    """그림이 있는 구간들. 짧은 부스러기는 버린다"""
    e = np.flatnonzero(np.diff(np.r_[0, line.astype(int), 0]))
    return [(a, b) for a, b in zip(e[::2], e[1::2]) if b - a >= least]
rows = runs(A.sum(1) > 2); assert len(rows) == ROWS, rows
sheet = Image.new('RGBA', (CELL * COLS, CELL * ROWS))
for r, (y0, y1) in enumerate(rows):
    cols = runs(A[y0:y1].sum(0) > 1); assert len(cols) == COLS, (r, cols)
    for c, (x0, x1) in enumerate(cols):
        cell = im.crop((x0, y0, x1, y1)); cell = cell.crop(cell.getchannel('A').getbbox())
        k = FIT / max(cell.size); cell = cell.resize((round(cell.width * k), round(cell.height * k)), Image.BOX)
        sheet.paste(cell, (c * CELL + (CELL - cell.width) // 2, r * CELL + (CELL - cell.height) // 2))
sheet.save(sys.argv[2], quality=90, method=6); print(sheet.size)
