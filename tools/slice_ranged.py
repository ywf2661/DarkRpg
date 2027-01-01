# 폭파공과 쇠뇌 사수의 그림 한 장(docs/art/ranged-dealers-prompts.md)을 자른다. 사용: python -I tools/slice_ranged.py
# art/sheets/ranged.png → prototype/sprites/title/<이름>.webp 둘, face_<이름>.webp 둘, effects_ranged.webp 한 장(320픽셀 3×2칸)
# 그림을 다시 받으면 아래 상자(왼쪽, 위, 오른쪽, 아래)와 머리 가로 자리를 다시 잰다
import numpy as np
from PIL import Image
OUT, CELL = 'prototype/sprites/', 320
a = np.array(Image.open('art/sheets/ranged.png').convert('RGBA'))
def cut(box, k, low=200):
    """상자 안의 그림만 남기고 k배로. low보다 옅은 얼룩은 지운다"""
    x0, y0, x1, y1 = box; c = a[y0:y1, x0:x1].copy(); c[c[..., 3] < low] = 0
    p = Image.fromarray(c); b = p.getbbox(); p = p.crop(b)
    return p.resize((round(p.width * k), round(p.height * k)), Image.LANCZOS if k > .5 else Image.BOX), x0 + b[0]
# 첫 화면: 700×700, 허리가 맨 아래, 머리가 가로 한가운데. 두 사람이 옛 장보다 조금 작게 나와서 키운다
for name, box, head in (('bomber', (0, 40, 512, 640), 285), ('crossbowman', (512, 40, 1024, 640), 770)):
    p, x0 = cut(box, 1.08, 60); o = Image.new('RGBA', (700, 700)); x = round(350 - (head - x0) * 1.08); assert x >= 0 and x + p.width <= 700
    o.paste(p, (x, 700 - p.height)); o.save(f'{OUT}title/{name}.webp', quality=88, method=4); print(name, p.size, x)
# 초상화: 300×328. 얼굴 크기와 턱 높이를 다른 초상화에 맞춘다. 대화 화면에서는 위의 272줄만 보이고 그 아래는 대사 상자에 가려서, 몸이 280줄에서 끝나도 된다
for name, box in (('bomber', (0, 645, 512, 990)), ('crossbowman', (512, 645, 1024, 990))):
    p, _ = cut(box, .76); o = Image.new('RGBA', (300, 328)); o.paste(p, ((300 - p.width) // 2, 280 - p.height)); o.save(f'{OUT}face_{name}.webp', quality=88, method=6); print(name, p.size)
# 이펙트: (이름, 상자, 긴 쪽 길이). 순서는 autobattle.html의 FXN과 같아야 한다. '_'로 끝나면 바닥에 놓는 그림
FX = [('keg', (0, 1000, 290, 1250), 46), ('boom_', (290, 1000, 680, 1250), 300), ('smoke_', (680, 1000, 1024, 1250), 280),
      ('quarrel', (0, 1260, 330, 1460), 84), ('skewer', (330, 1260, 720, 1460), 130)]  # 마지막 칸(장전 손잡이)은 장전 자세가 생겨서 쓰지 않는다
sheet = Image.new('RGBA', (CELL * 3, CELL * 2))
for i, (name, box, size) in enumerate(FX):
    p, _ = cut(box, 1); p = p.resize([round(v * size / max(p.size)) for v in p.size], Image.BOX)
    sheet.paste(p, (i % 3 * CELL + (CELL - p.width) // 2, i // 3 * CELL + (CELL - p.height if name.endswith('_') else (CELL - p.height) // 2))); print(name, p.size, end=' | ')
sheet.save(OUT + 'effects_ranged.webp', quality=90, method=6); print()
