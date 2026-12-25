# 전투 결과 그림 프롬프트 (승리 · 전멸)

결과 창 가운데에 들어가는 코믹한 그림 두 장. 글자(「승리!」 등)와 숫자는 코드가 쓴다.

## 쓰는 법

1. 지피티에 `art/sheets/knight.png`(1번)와 `art/sheets/skeleton_warrior.png`(2번)를 **이 순서로 첨부**하고 아래 프롬프트를 하나씩 붙여 넣는다. 두 장은 따로 만든다.
2. 결과를 저장한다.
   - 승리: `art/result/victory.png`
   - 전멸: `art/result/defeat.png`
3. 저장했다고 알려 주면 게임용으로 줄여서 연결한다.
4. 2026-12-24에 넣었다. 게임용 사본은 투명한 여백을 잘라 내고 긴 변 520픽셀로 줄인 `prototype/result/victory.webp`, `prototype/result/defeat.webp`. 결과 창 코드는 `showResult()`.

---

## 1. 승리 — 기사가 해골 얼굴에 주먹을 꽂는 장면

```text
Create ONE comic illustration for a game's "VICTORY" result screen.

REFERENCES
- Image 1 (knight) and Image 2 (skeleton warrior): copy both characters' designs and the rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors.

SCENE (comic, slapstick, exaggerated, but still in the gloomy dark-fantasy palette)
- The knight from Image 1, seen from the side facing RIGHT, lands a huge straight punch with his gauntlet right into the skeleton's face.
- The skeleton from Image 2 is knocked backward to the right, its skull jolting loose from the neck, jaw flying open, a couple of teeth and small bone bits popping off, its rusty sword dropping from its hand.
- Classic comic impact: a big jagged white-and-yellow impact star exactly where the fist meets the skull, a few short speed lines behind the knight's arm.
- The knight looks determined and slightly smug; the skeleton looks shocked (wide empty eye sockets).

TECHNICAL RULES
- Square canvas (1024 x 1024), fully transparent background (real alpha). No scenery, floor, frame or vignette.
- Both characters fully inside the canvas with a small margin.
- No text, letters, words, numbers or speech bubbles anywhere (the game writes "VICTORY" itself).
```

## 2. 전멸 — 해골이 기사 투구를 쓰고 우쭐대는 장면

```text
Create ONE comic illustration for a game's "PARTY WIPED OUT" result screen.

REFERENCES
- Image 1 (knight) and Image 2 (skeleton warrior): copy both designs and the rendering style exactly: chunky dark-fantasy pixel art, visible square pixels, thick near-black outline, muted desaturated colors.

SCENE (darkly comic, slapstick, in the gloomy dark-fantasy palette)
- The skeleton from Image 2 stands in the center facing the viewer, proudly wearing the knight's dented helmet from Image 1, slightly too big and tilted over one eye socket. It holds the knight's shield like a trophy and gives a smug bony thumbs-up.
- At the skeleton's feet: a freshly dug grave mound with a crooked wooden cross; only the knight's armored legs stick straight up out of the dirt, boots pointing to the sky.
- A crow sits on top of the crooked cross.

TECHNICAL RULES
- Square canvas (1024 x 1024), fully transparent background (real alpha). No scenery beyond the grave mound and cross, no frame or vignette.
- Everything fully inside the canvas with a small margin.
- No text, letters, words, numbers or speech bubbles anywhere (no writing on the cross either).
```

## 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 배경이 투명하지 않음 | `Same image, fully transparent background (real alpha), no checkerboard pattern drawn in.` |
| 글자·말풍선이 생김 | `Same image, remove every letter, word, number and speech bubble.` |
| 기사·해골이 참고 그림과 다름 | `Keep the pose, but redraw the knight and skeleton to match Image 1 and Image 2 exactly (same armor, same bones, same colors).` |
| 너무 밝고 만화 같음 | `Keep the comic pose, but use the same dark, muted, desaturated pixel-art palette as the references.` |
| 픽셀이 뭉개짐 | `Redraw as chunky pixel art with clearly visible square pixels and thick dark outlines. No smooth gradients.` |
