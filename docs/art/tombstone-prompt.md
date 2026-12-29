# 묘비 그림 프롬프트

1스테이지 보스 「망자의 군주」가 세우는 묘비(`docs/design/2026-12-29-tombstone.md`). 그림 **한 장**이면 된다. 첨부: `art/sheets/marks.png`(지금 쓰는 표식 그림, 화풍 참고용). 저장: `art/sheets/tombstone.png`. **적용됨 (2026-12-29)**: 투명한 가장자리를 잘라 내고 118×169로 줄여 `prototype/sprites/tombstone.png`에 넣었다.

이름과 「여기 잠들다」, 금 간 모습, 부서진 조각, 보랏빛, 솟고 가라앉는 움직임은 모두 게임이 만든다. 그래서 그림은 **글자도 금도 없는 빈 묘비**여야 한다.

게임은 넣은 그림의 크기 그대로 그린다. 이름은 위에서 42% 높이, 「여기 잠들다」는 63% 높이의 가운데에 새겨지고, 글자 크기는 테두리 홈 안쪽(그림 폭의 60%)에 맞춘다. 같은 그림을 폭 24로 줄여 이름이 새겨지는 사람의 머리 위에도 띄운다.

```text
Create ONE single object for a 2D dark-fantasy pixel-art game: an old, blank gravestone, seen straight from the front.

REFERENCE
- Image 1 (small marks and objects from this game): copy ONLY its rendering style: chunky pixel art, visible square pixels, thick near-black outline, muted colors, gritty texture. Do NOT copy any of its objects.

THE GRAVESTONE
- A thick, upright stone slab with a simple round top, standing on a low, slightly wider stone base. Nothing else.
- Proportions of the whole object, base included: 3 wide to 4 tall. The slab is wide and heavy, not slim.
- Perfectly upright, symmetrical, exactly front view. No perspective, no visible side, no tilt.
- Cold, blue-grey weathered stone, lit by faint moonlight from the upper left. The stone is a clear MID-TONE grey, lighter than a night sky, because the game shows it in front of a dark graveyard and carves dark letters into it.
- One thin, plain groove runs along the edge of the slab as a border.
- Age shows only at the edges: a few small chips on the outer rim, a little dark moss and some short dry grass at the foot of the base.

THE EMPTY FACE (most important)
- The front of the slab inside the groove is completely EMPTY and FLAT: one even grey, with only very faint stone grain.
- The game carves a name and an epitaph there. Leave the middle of the slab free, at least 75% of its width, from just below the round top down to the base.
- No letters, no numbers, no runes, no symbols, no cross, no skull, no carving, no cracks, no holes, no stains and no moss on this area.

STYLE
- Draw it as if on a grid about 112 pixels wide and 148 pixels tall: big square pixels, few details, three or four flat tones of grey.
- The outline is thick and near-black all the way around. The silhouette must still read as a gravestone when it is only 32 pixels tall.
- No glow, no magic, no purple light, no soft blur, no airbrush. The game adds light and cracks itself.

LAYOUT RULES
- Portrait canvas, 2:3. The gravestone stands in the center and fills about 85% of the canvas width, with empty space on all sides. Nothing touches the edge of the canvas.
- The bottom edge of the base is flat and horizontal.
- Fully transparent background (real alpha). No ground, no soil mound, no shadow on the ground, no fog, no other graves, no people, no hands, no frame, no text.
```

## 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 글자나 무늬가 새겨짐 | `Keep everything the same, but remove all letters, symbols and carvings from the front. The face of the stone must be completely empty and flat.` |
| 앞면에 금이나 얼룩이 있음 | `Keep everything the same, but make the front of the slab one even grey without cracks, stains or moss. Wear is allowed only at the outer edges.` |
| 돌이 너무 어두움 | `Keep everything the same, but make the stone one step lighter: a clear mid-tone blue-grey that stands out against a night background.` |
| 비스듬하거나 옆면이 보임 | `Redraw it exactly from the front: flat, upright and symmetrical, with no visible side and no perspective.` |
| 너무 길쭉함 | `Same style, but make the slab wider and heavier. The whole object, base included, must be 3 wide to 4 tall.` |
| 도트가 너무 잘고 사실적임 | `Same gravestone, but with bigger square pixels, fewer details and only three or four flat grey tones, as if drawn on a 112 x 148 pixel grid.` |
| 바닥이나 그림자가 딸려 나옴 | `Keep only the gravestone and its base. Remove the ground, the soil and the shadow.` |
| 배경이 투명하지 않음 | `Same image with a fully transparent background (real alpha).` |
