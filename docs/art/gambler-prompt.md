# 도박사 그림 프롬프트

## 쓰는 법

1. 지피티에 `art/sheets/base.png`(1번)와 `art/sheets/knight.png`(2번)를 **이 순서로 첨부**하고 아래 프롬프트를 붙여 넣는다.
2. 결과를 `art/sheets/gambler.png`로 저장한다. 다른 시트와 같은 1774×887, 투명 배경이면 가장 좋다.
3. 자르기: `gambler.png`만 든 폴더를 만들어 `python -I tools/slice_sheets.py <그 폴더> prototype/sprites`
4. `prototype/autobattle.html`의 `gambler`에서 `spr:'archer'` → `spr:'gambler'`, `pose:[0,2,3,1,4]` → `pose:[0,1,2,3,4]`로 바꾸고 `tint:'...'`는 지운다.

## 본 프롬프트

```text
Create a 2D game sprite sheet of ONE character in FIVE poses, side by side in a single horizontal row.

REFERENCES
- Image 1 (base mannequin): copy its layout exactly: same 5 poses in the same order, same body height, same head-to-body ratio, same spacing, same ground line.
- Image 2 (knight): copy its rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors, soft top-left light, gritty worn textures. Do not copy the knight's armor or gear.

CHARACTER: "The Gambler", a doomed drifter who bets on his own life in a plague-ridden medieval graveyard world.
- Thin, wiry, slightly hunched adult. Same height as the knight but clearly narrower.
- Dented, crooked tricorne hat with a frayed brim. Its shadow hides the eyes; only a gaunt jaw and a thin crooked smirk are visible.
- Tattered long jester's coat with a ragged hem, faded patchwork diamonds of dull plum purple and dirty mustard ochre. Threadbare dark breeches, worn leather boots.
- A heavy necklace of old tarnished gold coins on a cord. The coins are the brightest thing in the image; everything else stays dark and dirty.
- Front hand: one gold coin. Back hand: a short, plain, nicked dagger.
- Mood: weary, grim, reckless. NOT a cheerful clown: no bells, no face paint, no bright colors.

POSES, left to right, always facing RIGHT
1. IDLE: slouched stance, coin resting on the thumb of the front hand, dagger hanging low in the back hand.
2. ATTACK: deep forward lunge, front arm thrust out to the right, thumb flicking the coin, coat tails trailing behind, dagger drawn back ready to stab.
3. HIT: torso and head thrown back to the left, front arm flung up, hat slipping but still on the head, necklace swinging.
4. DODGE: weight on one leg, body twisted and ducked low, one hand holding the hat down, coat swirling close to the body.
5. DOWN: lying face-down flat on the ground, head to the right, hat fallen right against the head, dagger and two or three coins touching the body.

TECHNICAL RULES
- Canvas 2:1 landscape (1774 x 887), fully transparent background. No scenery, floor, shadow, frame, text, numbers or labels.
- Feet of poses 1-4 and the body of pose 5 rest on the same horizontal ground line, at about 83% of the canvas height.
- Standing figure about 45% of the canvas height.
- Clear empty gap between neighbouring poses. No part of one pose may touch or overlap another.
- Every coin, weapon and cloth piece touches or almost touches its own body. No flying coins, sparkles, motion lines, glow or smoke (the game draws those effects itself).
- Same outfit, colors, proportions and pixel size in all five poses.
```

## 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 광대처럼 밝고 우스꽝스러움 | `Make it much darker and more desaturated, like the knight reference. Remove any clown features. Only the coins may be bright.` |
| 자세끼리 붙음 | `Keep everything identical, but shrink the horizontal reach of each pose so there is a clear empty gap between all five figures.` |
| 기사보다 크거나 작음 | `Keep everything identical, but match the figure height and ground line of Image 2 exactly.` |
| 픽셀이 뭉개지고 매끈함 | `Redraw with the same large, crisp square pixels and thick dark outline as Image 2. No smooth gradients or painterly blur.` |
| 배경이 투명하지 않음 | `Same image, fully transparent background (real alpha), no checkerboard pattern drawn in.` |
| 동전·빛이 떠다님 | `Remove all floating coins, sparkles and effects. Keep only the coin in the hand and the necklace.` |

## 확인할 것

- 기사·궁수 옆에 작게 놓아도 **모자와 금화 목걸이만으로** 도박사인 걸 알아볼 수 있는가
- 궁수(초록 망토), 나팔수(남색 외투·붉은 깃발)와 색이 겹치지 않는가
