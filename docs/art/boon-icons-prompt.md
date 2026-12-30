# 강화 아이콘 프롬프트

상태: **적용함** (2026-12-30)

12칸짜리 그림 **한 장**으로 골라 가는 강화 열두 가지의 아이콘을 모두 만든다. 첨부: `art/sheets/items.png`(지금 쓰는 아이템 그림). 저장: `art/sheets/boons.png`. 게임에 넣기: `python -I tools/slice_items.py art/sheets/boons.png prototype/sprites/boons.webp 4`

강화의 뜻과 효과는 `docs/design/2026-12-30-boons.md`. 이름, 수치, 단계 점은 게임이 쓴다. 칸 순서는 `prototype/autobattle.html`의 `BOON`에 적힌 순서와 같아야 한다.

| | 1칸 | 2칸 | 3칸 | 4칸 |
|---|---|---|---|---|
| 1줄 | 근접 피해: 엇갈린 도끼와 철퇴 | 원거리 피해: 화살을 건 활 | 치명타 피해: 단검이 박힌 해골 | 기절: 별이 도는 찌그러진 투구 |
| 2줄 | 앞줄 방어: 강철 방패 | 뒷줄 방어: 뾰족한 말뚝 울타리 | 회피: 뛰는 산토끼 | 체력: 쇠테를 두른 심장 |
| 3줄 | 버티기: 다 타고도 꺼지지 않은 초 | 치유: 약초를 빻는 절구 | 속도: 날개 달린 장화 한 짝 | 채비: 불룩한 배낭 |

이미 있는 아이템(장검, 망토, 흉갑, 묵주, 장화 한 켤레, 방패 조각, 회복약, 붕대)과 겹치지 않게 골랐다. 시계와 모래시계는 쓰지 않는다. 「마녀의 시계」는 이 게임에서 말하지 않는 것이다.

```text
Create ONE sprite sheet with 12 separate icons for a 2D dark-fantasy pixel-art game, arranged in a strict grid of 4 columns and 3 rows.

REFERENCE
- Image 1 (item icons of this game): copy its rendering style exactly: chunky pixel art, visible square pixels of the same size, thick near-black outline, muted colors, worn and gritty texture, light from the upper left. Do NOT copy its objects. The new icons must look like they were drawn by the same hand, on the same day.

THE 12 ICONS, left to right, top to bottom. One icon per cell, exactly in this order.
Row 1
1. CROSSED WEAPONS: one short battle axe and one flanged iron mace, crossed in a wide X with both heads at the top. Grey worn steel, handles wrapped in dark red leather.
2. BOW AND ARROW: one curved wooden short bow standing upright, string pulled back, with one arrow laid on it pointing to the right. Warm brown wood, grey arrowhead, dirty-white fletching.
3. PIERCED SKULL: one bone-white human skull seen from the front, with a short dagger driven into the top of it and one big crack running down to the eye socket. The dagger has a brass handle.
4. DENTED HELMET WITH STARS: one round iron helmet seen from the front, with a deep dent in its side, and three chunky, dull yellow stars in an arc on top of it, touching the helmet. No face inside.
Row 2
5. STEEL SHIELD: one complete, undamaged kite shield seen from the front. Dull blue-grey steel, a thick riveted rim, one simple raised cross-shaped ridge.
6. STAKE BARRICADE: one short, sturdy barricade of five thick wooden stakes with sharpened tips, standing side by side and tied together with two crossbeams and rope. Mid-brown wood, pale cut tips.
7. LEAPING HARE: one lean wild hare in a long leap to the right, seen from the side, ears laid back, legs stretched out. Tan and dusty-brown fur, pale belly.
8. IRON-BOUND HEART: one big, simple heart shape in deep, clear red, with one riveted iron band strapped across it diagonally.
Row 3
9. CANDLE STUB: one thick ivory candle burnt down almost to nothing, in a small round brass holder, with heavy wax drips down its side and one small, steady orange flame. The flame is a solid pixel shape with an outline, not a glow.
10. MORTAR AND PESTLE: one squat grey stone mortar with a wooden pestle leaning in it, overflowing with big, fresh green leaves.
11. WINGED BOOT: ONE single tall leather boot seen from the side, toe to the right, with one large, spread, off-white feathered wing at the heel. Light tan leather.
12. TRAVELER'S PACK: one bulging canvas backpack seen from the front, tightly strapped, with a rolled blanket tied on top and a small pan hanging at its side. Olive-grey canvas, brown leather straps.

STYLE
- All icons come from the same hand: the same pixel size, the same outline thickness, the same grim, muted mood as Image 1.
- The game shows the icons very small (24 to 36 pixels) on nearly black panels. Give every icon one big, simple, unmistakable silhouette and a mid-tone main color. No icon may be mostly black or very dark. Avoid tiny details.
- Every icon has its own main color, so that they can be told apart at a glance: 1 dark red and steel, 2 warm brown, 3 bone white, 4 iron grey with yellow, 5 blue-grey, 6 wood brown, 7 tan, 8 deep red, 9 ivory with orange, 10 green, 11 off-white and tan, 12 olive.
- No glow, no magic effects, no sparkles, no motion lines, no blood splashes.

LAYOUT RULES (very important)
- Canvas: landscape, 4:3 (for example 1536 x 1152), as large as possible. All 12 cells are squares of exactly the same size.
- Each icon sits in the center of its own cell. Its longest side fills about 75% of the cell. Wide, empty gaps on all sides. No icon touches or crosses the edge of its cell.
- Each icon is one connected shape, or pieces that touch each other. The stars of icon 4 must touch the helmet.
- Only the objects themselves. No person, hand or face, except the skull and the hare.
- No clocks, watches or hourglasses anywhere.
- Fully transparent background (real alpha). No grid lines, slots, frames, badges, numbers, letters, labels, shadows or ground.
```

## 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 칸이 밀리거나 개수가 다름 | `The sheet must have exactly 12 icons in a strict grid of 4 columns x 3 rows of equal square cells, in the order of my list. Redraw the whole sheet in the same style and put one icon in the center of each cell.` |
| 옆 칸과 겹침 | `Keep every icon identical, but shrink each one to 60% of its cell, so that there is a wide empty gap between all neighbours.` |
| 한 칸만 마음에 안 듦 | `Keep all other cells exactly as they are. Redraw only the icon in row 1, column 2: a bigger, simpler bow with one thick arrow.` |
| 아이템 그림과 결이 다름 | `Keep the same objects and layout, but redraw them in the exact style of Image 1: the same big square pixels, the same thick near-black outline, the same muted, gritty colors.` |
| 너무 어두움 | `Keep every design identical, but make the main color of each dark icon a clear mid-tone, so that it reads on a nearly black background.` |
| 너무 자잘함 | `Keep the same icons and layout, but simplify every icon: bigger pixels, fewer details, one bold silhouette that is readable at 24 pixels.` |
| 별이 투구에서 떨어짐 | `Keep all other cells exactly as they are. In row 1, column 4, move the three stars down so that each one touches the top of the helmet.` |
| 배경·선·숫자가 그려짐 | `Same image without background, grid lines, slots, numbers, letters and frames. Fully transparent background (real alpha), no checkerboard pattern drawn in.` |

투명 배경 대신 체크무늬가 그려져 나와도 자를 때 지울 수 있다.

## 확인할 것

- 12개가 순서대로 있는가
- 24픽셀로 줄여 검은 바탕에 놓아도 무엇인지 알아볼 수 있는가
- 앞줄 방어(방패)와 뒷줄 방어(울타리), 회피(토끼)와 속도(장화)가 한눈에 갈리는가
- 시계나 모래시계가 섞여 있지 않은가
