# 「문 앞의 노인」 초상화 프롬프트

2스테이지 입장 대화(`docs/design/2026-12-30-gate-talk.md`)에 쓸 초상화 **한 장**이다. 「어둠의 회랑」의 문지기와 같은 사람으로 보여야 하고, 지금 쓰는 초상화 열다섯 장과 같은 그림체여야 한다. **그림 받음 (2026-12-30)**: `art/sheets/portrait-gatekeeper.png`. `tools/slice_portraits.py`로 줄여 `prototype/sprites/face_gatekeeper.webp`로 게임에 넣었다.

1. 지피티 새 대화에 그림 두 장을 **순서대로** 첨부한다.
   1. `art/sheets/gatekeeper.png` (「어둠의 회랑」의 문지기: 누구를 그릴지)
   2. `art/sheets/portraits.png` (지금 쓰는 초상화: 어떻게 그릴지)
2. 아래 프롬프트를 붙여 넣는다.
3. 결과를 `art/sheets/portrait-gatekeeper.png`로 저장한다(또는 dd 폴더에 넣는다).

- 눈은 두건 그늘에 완전히 묻는다. 「어둠의 회랑」에서 이 사람의 눈은 묘사하지 않기로 했다.
- 가슴에서 옷 속으로 들어가는 가는 사슬 하나만 넣었다. 품속의 회중시계 줄이다. 시계 자체가 보이면 정체가 드러나므로 그리지 않게 했다.

```text
Create ONE single character bust for the dialogue box of a 2D dark-fantasy pixel-art game.

REFERENCES
- Image 1 shows WHO to draw: the ragged old man who sits beside the gate. Keep his identity: the same dark, torn hooded cloak, the same long, thin, grey-white beard, the same gaunt, wrinkled face. Ignore the gate, the wall, the lamp and the ground.
- Image 2 shows HOW to draw: 15 portraits that are already in the game. The new bust must look like the 16th portrait of that same sheet: same pixel size, same outline, same framing, same light.

THE CHARACTER
- A very old, thin beggar. Deep, near-black, charcoal-grey hood with torn edges, frayed layers of the same cloth over the shoulders.
- The eyes are NOT visible: the upper half of the face lies completely in the shadow of the hood. No glint, no glow. Only the bridge of the nose, the hollow cheeks, the closed mouth and the beard catch the light.
- Long, thin, uneven, grey-white beard that falls down to the chest. It is the brightest part of the portrait.
- One thin, tarnished bronze chain runs across the chest and disappears under the cloak. Only the chain is visible. Do NOT draw a watch, pendant, key or any other object on it.
- He looks tired and patient, not evil, not magical. No runes, no gears, no purple, no glowing parts.

POSE
- Head, neck, shoulders and upper chest, three-quarter view, facing RIGHT, like all portraits in Image 2.
- The head is bowed slightly forward. Neutral expression, mouth closed. No hands.

STYLE
- Chunky pixel art exactly like Image 2: visible square pixels, thick near-black outline, muted and dirty colors, gritty texture.
- Not a smooth painting, not anime, not a photo. No soft blur.
- Cold, dim light from the upper right. The portrait is shown on a nearly black background: the cloak must be a dark GREY that stays clearly readable, with lighter edges on the hood and shoulders. Make it brighter than in Image 1.

LAYOUT RULES (very important)
- Canvas: square, as large as possible. One person only, centered, about 80% of the canvas height, with empty space on all sides except the bottom of the bust.
- The bust ends at the bottom in a straight, horizontal cut across the chest.
- Fully transparent background (real alpha). No frame, circle, scenery, shadow, text or letters.
```

## 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 눈이 보이거나 빛남 | `Same portrait, but cover the eyes completely with the black shadow of the hood. No glint and no glow.` |
| 시계나 목걸이가 보임 | `Same portrait, but remove the object on the chain. Only a plain, thin chain that disappears under the cloak.` |
| 너무 어두워 옷이 안 보임 | `Same portrait, but make the hood and cloak a lighter, dusty grey with clear lighter edges, so that they stay readable on a nearly black background.` |
| 매끈한 일러스트로 나옴 | `Same portrait, but as chunky pixel art exactly like Image 2: visible square pixels, thick near-black outlines, flat muted tones, no smooth shading.` |
| 왼쪽을 봄 | `Mirror the portrait so that he faces RIGHT. Keep everything else.` |
| 문이나 벽이 같이 나옴 | `Only the bust of the old man. Remove the gate, wall and ground. Fully transparent background (real alpha).` |
| 마법사처럼 보임 | `He must look like a poor, tired beggar, not a wizard. Plainer, more worn cloth, no ornaments.` |
