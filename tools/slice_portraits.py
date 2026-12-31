# 초상화 시트(5×3칸)를 한 사람에 한 장씩 자른다(대화에 나오는 사람만 먼저 받으려고). 순서는 docs/art/portraits-prompt.md, prototype/talk.js의 faces와 같다
# 사용: python -I tools/slice_portraits.py art/sheets/portraits.png prototype/sprites → face_<그림 이름>.webp 열다섯 장
# 한 사람짜리 그림이면 한 칸으로 줄인다: python -I tools/slice_portraits.py art/sheets/portrait-gatekeeper.png prototype/sprites/face_gatekeeper.webp
#   옆으로 삐져나온 것(검) 때문에 얼굴이 작아지면 끝에 칸 너비를 적는다: … portrait-paladin-caliber.png prototype/sprites/face_paladin_caliber.webp 331
import sys, os
import numpy as np
from PIL import Image
FACES = 'knight spearman archer priest blood_oath bugler gambler hunter headsman duelist lantern paladin leech_doctor plague_host necromancer'.split()
W, H = 300, 328                                       # 게임용 한 칸
XS, YS = [0, 320, 623, 922, 1220, 1536], [0, 328, 657, 1024]  # 받은 시트의 칸 경계(간격이 고르지 않다)
a = np.array(Image.open(sys.argv[1]).convert('RGBA'))
a[a[..., 3] < 200] = 0                                # 배경에 남은 옅은 얼룩
if a.shape[0] == a.shape[1]:                          # 정사각형이면 한 사람짜리
    W = int((sys.argv + [W])[3])
    p = Image.fromarray(a); p = p.crop(p.getbbox()); k = min(W / p.width, H / p.height); p = p.resize((round(p.width * k), round(p.height * k)), Image.LANCZOS)
    out = Image.new('RGBA', (W, H)); out.paste(p, ((W - p.width) // 2, H - p.height)); out.save(sys.argv[2], quality=88, method=6); sys.exit()
assert a.shape[:2] == (YS[-1], XS[-1]), a.shape
for i, name in enumerate(FACES):
    r, c = divmod(i, 5); p = Image.fromarray(a[YS[r]:YS[r+1], XS[c]:XS[c+1]]); p = p.crop(p.getbbox()); assert p.width <= W, (name, p.size)
    out = Image.new('RGBA', (W, H)); out.paste(p, ((W - p.width) // 2, H - p.height)); out.save(os.path.join(sys.argv[2], f'face_{name}.webp'), quality=88, method=6)
