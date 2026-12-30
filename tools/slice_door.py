# 회랑의 문이 열리는 그림을 만든다(docs/art/entrance-prompt.md). 사용: python -I tools/slice_door.py
# prototype/bg/entrance.webp → prototype/bg/entrance_door.webp. 왼쪽부터 세 조각이고, 조각마다 자리와 크기가 autobattle.html의 DOOR와 같아야 한다
#   앞: 문짝 자리만 뚫린 그림(돌기둥, 쇠창살 끝, 문턱, 노인). 문 안에 들어선 사람을 가린다
#   안: 아래로 이어진 계단과 어둠
#   문짝: 쇠창살 끝과 노인에게 가려 있던 곳을 나무결로 메운 것
import numpy as np
from PIL import Image, ImageDraw
SRC, OUT = 'prototype/bg/entrance.webp', 'prototype/bg/entrance_door.webp'
FX, FY, FW, FH = 1200, 420, 300, 270      # 앞 조각이 배경에서 놓이는 자리
X0, Y0, X1, Y1 = 1263, 434, 1430, 644     # 문짝이 들어찬 자리
BARS = [1275, 1304, 1334.7, 1366.7, 1399.3, 1431.7]   # 쇠창살 세로대의 한가운데
Z = 4                                     # 가림판은 네 배로 그려서 줄인다
bg = Image.open(SRC).convert('RGB')
W, H = X1 - X0, Y1 - Y0

# 뚫을 자리: 문짝에서 쇠창살 끝과 노인을 뺀 곳
hole = Image.new('L', (W * Z, H * Z), 255); d = ImageDraw.Draw(hole)
def poly(pts): d.polygon([((x - X0) * Z, (y - Y0) * Z) for x, y in pts], fill=0)
for c in BARS: poly([(c - 6, 430), (c + 6, 430), (c + 6, 452), (c + 7.5, 455), (c + 6.5, 461), (c + 1.5, 479), (c - 1.5, 479), (c - 6.5, 461), (c - 7.5, 455), (c - 6, 452)])
poly([(1431, 605), (1427, 618), (1424, 624), (1421, 634), (1417, 645), (1431, 645)])   # 노인의 소매와 무릎
hole = np.asarray(hole.resize((W, H), Image.LANCZOS))

front = np.dstack([np.asarray(bg.crop((FX, FY, FX + FW, FY + FH))), np.full((FH, FW), 255, np.uint8)])
front[Y0 - FY:Y1 - FY, X0 - FX:X1 - FX, 3] = 255 - hole

# 문짝: 쇠창살이 걸린 위쪽은 그 아래 나무결을 뒤집어 잇고 위로 갈수록 어둡게, 노인에게 가린 곳은 옆 널빤지로 메운다
leaf = np.asarray(bg.crop((X0, Y0, X1, Y1))).astype(float).copy()
cut = 482 - Y0
leaf[:cut] = leaf[cut:2 * cut][::-1] * np.linspace(.25, .95, cut)[:, None, None]
leaf[165:, W - 18:] = leaf[165:, W - 51:W - 33]

# 안: 문턱 바로 뒤에서 내려가는 계단 넷. 멀수록 좁고 어둡다
dark = np.array([9, 8, 11.]); inn = np.tile(dark, (H, W, 1)); rng = np.random.default_rng(7)
y = H
for i, h in enumerate([9, 7, 6, 5]):
    y -= h; pad = 4 + 9 * i; k = .8 * .66 ** i
    tread = leaf.mean() * k * np.array([1.05, 1, 1.05]) * (1 + .25 * rng.random((h, (W - 2 * pad) // 3 + 1, 1))).repeat(3, 1)[:, :W - 2 * pad]
    inn[y:y + h, pad:W - pad] = np.maximum(dark, tread + dark * .5); inn[y, pad:W - pad] *= 1.35; inn[y + h - 1, pad:W - pad] = dark * .6

sheet = np.zeros((FH, FW + 2 * W, 4), np.uint8); sheet[:, :FW] = front
for i, im in enumerate([inn, leaf]): x = FW + i * W; sheet[:H, x:x + W, :3] = im.clip(0, 255); sheet[:H, x:x + W, 3] = 255
Image.fromarray(sheet).save(OUT, lossless=True, exact=True)
print(OUT, sheet.shape[1::-1], '문짝', (X0, Y0, W, H))
