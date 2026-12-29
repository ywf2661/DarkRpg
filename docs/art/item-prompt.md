# 아이템 그림 프롬프트

18칸짜리 그림 **한 장**으로 장비 16개(지금 6개, 설계안의 새 장비 10개)와 회복 아이템 2개를 모두 만든다. 첨부: `art/map/icons.png`. 저장: `art/sheets/items.png`. **적용됨 (2026-12-28)**: `python -I tools/slice_items.py art/sheets/items.png prototype/sprites/items.webp`로 자른다. 칸 순서는 `prototype/autobattle.html`의 `GEAR`, `ITEMS`에 적힌 순서와 같아야 한다. 투명 배경 대신 체크무늬가 그려져 나와도 자를 때 지워진다.

장비의 뜻과 효과는 `docs/design/2026-12-27-gear.md`. 이름과 수치는 게임이 쓴다.

| | 1칸 | 2칸 | 3칸 | 4칸 | 5칸 | 6칸 |
|---|---|---|---|---|---|---|
| 1줄 | 녹슨 장검 | 해진 망토 | 찌그러진 흉갑 | 빛바랜 묵주 | 징 박힌 장화 | 쇠사슬 허리띠 |
| 2줄 | 묘지기의 삽 | 성수 적신 천 | 가라앉은 창날 | 위병의 방패 조각 | 정원사의 낫 | 깃털 망토 |
| 3줄 | 시들지 않는 꽃 | 녹슨 곁쇠 | 의사의 가면 | 광대의 방울 | 회복약 | 붕대 |

```text
Create ONE sprite sheet with 18 separate item icons for a 2D dark-fantasy pixel-art game, arranged in a strict grid of 6 columns and 3 rows.

REFERENCE
- Image 1 (map icons of this game): copy ONLY its rendering style: chunky pixel art, visible square pixels, thick near-black outline, muted colors, worn and gritty texture. Do NOT copy its objects.

THE 18 ITEMS, left to right, top to bottom. One item per cell, exactly in this order.
Row 1
1. RUSTED LONGSWORD: one straight longsword, laid diagonally with the point to the upper right. Chipped grey blade with orange-brown rust, plain crossguard, worn leather grip.
2. WORN CLOAK: one empty, hooded travel cloak seen from the front, hanging as if from an invisible peg. Faded brown wool, one patch, badly torn hem, small brass clasp.
3. DENTED BREASTPLATE: one steel breastplate seen from the front, with one big, obvious dent in the chest and short leather straps at the shoulders.
4. FADED ROSARY: one closed loop of thick, pale, worn wooden beads with a small bone cross hanging at the bottom.
5. STUDDED BOOTS: one pair of tall brown leather boots standing side by side, with large iron studs on the toes and shafts.
6. CHAIN BELT: one heavy belt made of thick iron chain links, closed into an oval, with a big square iron buckle in front. No hook.
Row 2
7. GRAVEDIGGER'S SHOVEL: one short spade, laid diagonally with the blade to the lower right. Wooden shaft with a T-shaped handle, broad iron blade caked with grave dirt.
8. HOLY-WATER CLOTH: one folded square of ivory linen, soaking wet, with a small dull gold cross stitched on it and three pale blue water drops hanging from its lower edge.
9. SUNKEN SPEARHEAD: one broad, leaf-shaped spearhead pointing straight up, on a short, broken stub of shaft. Old bronze covered in blue-green verdigris.
10. GUARD'S SHIELD FRAGMENT: the broken-off upper corner of a tall, rectangular wooden tower shield. Thick planks, a riveted iron rim on the two intact sides, long, jagged splinters on the broken side.
11. GARDENER'S SICKLE: one hand sickle with a big, strongly curved, rusty blade and a short wooden handle, with one thin, dry vine wound around the handle.
12. FEATHER MANTLE: one short, wide shoulder cape made completely of large, overlapping slate-grey and dirty-white feathers, seen from the front, empty. No hood. Its outline is jagged with feather tips.
Row 3
13. UNFADING FLOWER: one star-shaped purple flower in full bloom, seen from the front, with a pale yellow center, a short, dark, thorny stem and two leaves. The freshest, most vivid thing on the sheet.
14. RUSTY SKELETON KEY: one long, old iron key, laid diagonally with the teeth to the lower left. Big round ring, thin shank, crude hand-filed teeth, orange-brown rust.
15. DOCTOR'S MASK: one empty plague doctor's mask in three-quarter view, the long, curved beak pointing to the right. Worn tan leather, stitched seams, round dull glass eyepieces, loose straps.
16. JESTER'S BELLS: three round brass bells tied together in a tight cluster with a torn red and bone-white ribbon.
17. HEALING POTION: one small, round-bellied glass bottle with a cork, filled with deep red liquid, with one simple pale highlight on the glass.
18. BANDAGE: one thick roll of off-white linen bandage seen from the side, with a short loose end and one small, faded red stain. Clearly a round roll, not a folded cloth.

STYLE
- All items come from the same hand: the same pixel size, the same outline thickness, light from the upper left, the same grim, muted mood.
- The game shows the items very small (32 to 48 pixels) on nearly black panels. Give every item one big, simple, unmistakable silhouette and a mid-tone main color. No item may be mostly black or very dark. Avoid tiny details.
- Items that could be confused must differ clearly in outline: cloak (2) and feather mantle (12), wet cloth (8) and bandage (18), sword (1) and spearhead (9).
- No glow, no magic effects, no sparkles.

LAYOUT RULES (very important)
- Canvas: wide landscape, 2:1 (for example 1774 x 887), as large as possible. All 18 cells are squares of exactly the same size.
- Each item sits in the center of its own cell. Its longest side fills about 75% of the cell. Wide, empty gaps on all sides. No item touches or crosses the edge of its cell.
- Each item is one connected shape, or pieces that touch each other.
- Only the objects themselves. No person, hand, head, mannequin or creature wears or holds them.
- Fully transparent background (real alpha). No grid lines, slots, frames, badges, numbers, letters, labels, shadows or ground.
```

## 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 칸이 밀리거나 개수가 다름 | `The sheet must have exactly 18 items in a strict grid of 6 columns x 3 rows of equal square cells, in the order of my list. Redraw the whole sheet in the same style and put one item in the center of each cell.` |
| 옆 칸과 겹침 | `Keep every item identical, but shrink each one to 60% of its cell, so that there is a wide empty gap between all neighbours.` |
| 한 칸만 마음에 안 듦 | `Keep all other cells exactly as they are. Redraw only the item in row 2, column 4: a bigger, simpler broken corner of a wooden tower shield.` |
| 너무 어두움 | `Keep every design identical, but make the main color of each dark item a clear mid-tone, so that it reads on a nearly black background.` |
| 너무 자잘함 | `Keep the same items and layout, but simplify every item: bigger pixels, fewer details, one bold silhouette that is readable at 32 pixels.` |
| 사람이나 손이 그려짐 | `Remove every person, hand, head and mannequin. Show only the empty objects themselves.` |
| 배경·선·숫자가 그려짐 | `Same image without background, grid lines, slots, numbers, letters and frames. Fully transparent background (real alpha), no checkerboard pattern drawn in.` |

## 확인할 것

- 18개가 순서대로 있는가
- 32픽셀로 줄여 검은 바탕에 놓아도 무엇인지 알아볼 수 있는가
- 망토 둘, 천과 붕대가 서로 헷갈리지 않는가
