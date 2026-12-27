# 이펙트 시트(투명 배경, 5×5칸)를 게임용 한 장으로. 순서와 뜻은 docs/art/effects-prompt.md
# 사용: python -I tools/slice_effects.py art/sheets/effects.png prototype/sprites/effects.png
# 줄·칸 사이의 빈틈을 찾아 나누고, 이펙트마다 게임에서 보일 크기로 줄여 CELL칸의 가운데에 놓는다.
import sys
import numpy as np
from PIL import Image
CELL = 168
# (이름, 긴 쪽 길이). 이름 순서는 autobattle.html의 FXN과 같아야 한다. '_'로 끝나면 바닥에 놓는 그림: 칸 아래에 붙인다
FX = [('arrow', 74), ('curse', 64), ('holy', 62), ('coin', 40), ('ember', 62),
      ('spore', 60), ('needle', 86), ('feather', 66), ('ice', 62), ('hook', 66),
      ('slash', 88), ('blood', 96), ('exec', 128), ('thrust', 118), ('blunt', 84),
      ('slam_', 124), ('curseHit', 92), ('plagueHit', 90), ('iceHit_', 108), ('shears', 104),
      ('light_', 166), ('heal', 92), ('shout', 76), ('web', 100), ('bolt', 92)]
im = Image.open(sys.argv[1]).convert('RGBA')
px = np.array(im); px[px[:, :, 3] < 60] = 0          # 거의 투명한 얼룩(붉고 노란 번짐)을 지움
im = Image.fromarray(px); A = px[:, :, 3] > 0

def cuts(line, n):
    """n칸으로 나누는 자리: 고르게 나눈 선 가까이에서 그림이 가장 적은 곳"""
    L = len(line); out = [0]
    for k in range(1, n):
        c = L * k // n; r = L // n // 3
        w = range(c - r, c + r); out.append(min(w, key=lambda i: (line[i], abs(i - c))))
    return out + [L]
ys = cuts(A.sum(1), 5); sheet = Image.new('RGBA', (CELL * 5, CELL * 5))
for r in range(5):
    band = A[ys[r]:ys[r + 1]]; xs = cuts(band.sum(0), 5)
    for c in range(5):
        name, size = FX[r * 5 + c]
        cell = im.crop((xs[c], ys[r], xs[c + 1], ys[r + 1])); cell = cell.crop(cell.getchannel('A').getbbox())
        k = size / max(cell.size); cell = cell.resize((round(cell.width * k), round(cell.height * k)), Image.BOX)
        y = CELL - cell.height if name.endswith('_') else (CELL - cell.height) // 2
        sheet.paste(cell, (c * CELL + (CELL - cell.width) // 2, r * CELL + y))
        print(name, cell.size, end=' | ')
sheet.save(sys.argv[2], optimize=True); print('\n', sheet.size)
