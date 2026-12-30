# 수상한 조각 아이콘 프롬프트

정예와 보스에게서 나오는 재화 「수상한 조각」의 아이콘 **하나**. 보라색 수정 조각이다(사용자, 2026-12-30). 첨부: `art/sheets/boons.png`(지금 쓰는 강화 아이콘). 저장: `art/sheets/coin.png`. **받아서 게임에 넣었다(2026-12-30).** `python -I tools/slice_items.py art/sheets/coin.png prototype/sprites/coin.webp 1`로 자른다.

출전 준비 화면의 가진 양 옆, 강화를 고르는 창, 승리 결과 창에 나온다. 휴대폰에서는 20픽셀 안팎으로 작게 보이므로 덩어리 하나로 읽혀야 한다. 숫자와 이름은 게임이 쓴다.

「수상한」 느낌은 빛이나 연기가 아니라 **수정 속에 갇힌 검은 것**으로 낸다. 무엇인지는 게임에서 말하지 않는다. 보라색 아이템은 이미 꽃이 하나 있으므로, 꽃잎처럼 벌어진 모양은 피한다.

```text
Create ONE single icon for a 2D dark-fantasy pixel-art game: a suspicious shard of purple crystal.

REFERENCE
- Image 1 (icons of this game): copy its rendering style exactly: chunky pixel art, visible square pixels of the same size, thick near-black outline, muted colors, worn and gritty texture, light from the upper left. Do NOT copy its objects. The new icon must look like it belongs to the same set.

THE ICON
- One broken-off shard of purple crystal, standing upright and leaning slightly to the right. It is tall and angular, about twice as tall as it is wide, with a sharp, uneven point at the top and a jagged, snapped-off base at the bottom.
- One much smaller splinter grows out of its lower left side and is firmly attached to it. Nothing else.
- Four or five large, flat facets with hard edges: pale lilac on the upper left facet, clear mid-tone violet on the main facets, deep plum on the right side.
- Something is wrong with it: a thin, crooked, ink-black vein is trapped deep inside the crystal and runs from the broken base up to the middle, like a crack or a root. It is simple and bold, not detailed. It must not look like a face, an eye, a letter or a rune.
- A few chips are missing from the edges. It is dirty and old, not a polished jewel.

STYLE
- The game shows this icon very small (about 20 pixels) on nearly black panels. It needs one big, simple, unmistakable silhouette. The main color must be a clear mid-tone violet, never close to black.
- No glow, no light rays, no sparkles, no smoke, no floating fragments, no magic effects.
- Not a cut gemstone, not a diamond shape, not a crystal cluster, not a flower, not a potion.

LAYOUT RULES
- Square canvas, 1024 x 1024. The shard is centered and its height fills about 80% of the canvas, with empty space on all four sides.
- Draw it on a coarse pixel grid of about 48 x 48 large, equal square pixels.
- Exactly one object, all in one connected piece.
- Fully transparent background (real alpha). No ground, no shadow, no frame, no slot, no text, no numbers.
```

## 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 매끈한 보석처럼 보임 | `Same shard, but make it a rough, broken-off piece of raw crystal: uneven point, jagged snapped base, chipped edges, dirty surface. Not a cut gemstone.` |
| 빛이 번지거나 반짝임 | `Same icon, but remove all glow, sparkles, light rays and smoke. Only the solid crystal with its near-black outline.` |
| 너무 어두움 | `Keep the design identical, but make the main facets a clear mid-tone violet and the upper left facet pale lilac, so that it reads on a nearly black background.` |
| 여러 개가 뭉쳐 나옴 | `Only one large shard with one small splinter attached to its lower left side. Remove all other crystals and fragments.` |
| 너무 자잘함 | `Keep the same shard, but simplify it: bigger pixels, only four or five large facets, one bold silhouette that is readable at 20 pixels.` |
| 검은 줄이 얼굴이나 글자처럼 보임 | `Keep everything identical, but make the black vein inside a single plain crooked line, like a crack. It must not look like a face, an eye or a letter.` |
| 배경이 그려짐 | `Same image without any background, ground or shadow. Fully transparent background (real alpha), no checkerboard pattern drawn in.` |

## 확인할 것

- 20픽셀로 줄여 검은 바탕에 놓아도 보라색 수정 조각으로 보이는가
- 강화 아이콘 옆에 놓았을 때 픽셀 크기와 테두리 굵기가 비슷한가
- 한 덩어리인가
