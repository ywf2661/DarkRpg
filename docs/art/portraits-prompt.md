# 대화창 초상화 프롬프트

폭파공과 쇠뇌 사수의 초상화 프롬프트는 `ranged-dealers-prompts.md`에 있다.

15칸짜리 그림 **한 장**으로 영웅 열네 명과 사령술사(망자의 군주)의 초상화를 모두 만든다. 쓰임새: `docs/design/2026-12-29-party-talk.md`의 대화창. **그림 받음 (2026-12-29)**: `art/sheets/portraits.png`. `tools/slice_portraits.py`로 한 사람씩 잘라 `prototype/sprites/face_<이름>.webp` 열다섯 장으로 게임에 넣었다.

1. 지피티 새 대화에 `art/sheets/portrait-ref.png` **한 장만** 첨부한다. 지금 쓰는 캐릭터 열다섯 명을 초상화와 똑같은 순서로 늘어놓은 그림이다.
2. 아래 프롬프트를 붙여 넣는다.
3. 결과를 `art/sheets/portraits.png`로 저장한다(또는 dd 폴더에 넣는다).

| | 1칸 | 2칸 | 3칸 | 4칸 | 5칸 |
|---|---|---|---|---|---|
| 1줄 | 기사 | 창병 | 궁수 | 사제 | 피의 맹세자 |
| 2줄 | 나팔수 | 도박사 | 갈고리 사냥꾼 | 사형집행인 | 결투가 |
| 3줄 | 등불지기 | 성기사 | 거머리 의사 | 역병숙주 | 사령술사 |

- 표정은 모두 담담하게, 입은 다물게 했다. 같은 직업이 겁 많을 수도 무모할 수도 있어서, 감정이 실린 얼굴은 대사와 어긋난다.
- 궁수는 지금 얼굴이 두건 속에 완전히 묻혀 있다. 초상화에서는 코와 입, 턱만 보이게 했다. 눈은 그늘에 둔다.
- 사령술사는 1스테이지 보스 앞 대화에 쓸 것이다. 15칸을 채우려고 함께 뽑아 둔다.

```text
Create ONE portrait sheet with 15 separate character busts for the dialogue box of a 2D dark-fantasy pixel-art game, arranged in a strict grid of 5 columns and 3 rows.

REFERENCE
- Image 1 shows the 15 characters of this game, full body, in EXACTLY the same 5 x 3 order as the portraits you will draw. The character in each cell of Image 1 is the character of the same cell in the new sheet.
- Keep each character's identity: the same face, hair, headgear, clothes and colors. Draw them closer, from the chest up, with more detail in the face. Do not redesign them.

THE 15 PORTRAITS, left to right, top to bottom. One per cell, exactly in this order.
Row 1
1. KNIGHT: worn steel full helmet with a narrow, dark eye slit and small breathing holes, never opened. Dark blue cloth around the neck, a leather strap across the chest, dented and rusty steel shoulder plates.
2. SPEARMAN: a poor young foot soldier. Simple, round, dented iron helmet, gaunt and dirty face, tired eyes in the shadow of the rim. Ragged red-brown cloak, dull scale armor. The tip of a spear stands behind the shoulder.
3. ARCHER: deep, faded olive-green hood. The eyes are hidden in its shadow, but the nose, mouth and chin catch a little light. Brown leather under the cloak, white-feathered arrows in a quiver behind the back.
4. PRIEST: pale, thin face with sunken, dark-rimmed eyes and messy, short, dark grey hair. Faded violet-grey robe with a thick, ragged cowl. A plain wooden cross held against the chest.
5. BLOOD OATHKEEPER: broad, scarred fighter with messy black hair, a dark red headband with long, loose ends, hard cheekbones. Torn black sleeveless vest, bare pale shoulders with old scars.
Row 2
6. BUGLER: young military musician. Flat grey-blue cap with a short brim, a dark red scarf that covers nose and mouth, only the eyes are visible. Worn blue-grey uniform coat, a torn red and white banner behind the shoulder, the brass bell of a bugle at the lower edge.
7. GAMBLER: wide, crooked, black-brown tricorne hat with a frayed gold edge that shades the eyes, sharp nose. Shabby purple coat with a gold diamond pattern, a necklace of gold coins.
8. HOOK HUNTER: old, weathered poacher with a white beard, wearing a grey wolf pelt. The upper head of the wolf sits on his head like a hood. A heavy, rusty iron hook on a chain hangs over the shoulder.
9. HEADSMAN: huge, wide shoulders. The head is completely covered by a stained, grey-beige burlap sack with black eye holes and a torn, ragged collar tied with rope. Dark, layered, heavy cloth. No visible face.
10. DUELIST: fallen noble. Dark grey hair with silver strands tied back in a short ponytail, sharp and proud face, red scars across one eye. Faded wine-red coat with a ragged shoulder cape, dirty white ruffled cravat.
Row 3
11. LANTERN KEEPER: blind grave guide. Short, untidy, grey-white hair, a dirty white bandage tied over both eyes, grey skin. Ragged blue-grey hooded cloak, the hood is down. A small iron lantern with a warm orange flame hangs beside the shoulder.
12. PALADIN: messy, snow-white hair that falls over the forehead, calm and downcast eyes. A thin, spiked golden halo ring stands behind the head. Thick dark red scarf, one black-and-gold shoulder plate with a golden star on it, ivory cloth.
13. LEECH DOCTOR: young, exhausted doctor with messy dark grey hair and shadows under the eyes. A brown leather plague mask with a long beak and round glass eyes is pushed UP onto the forehead, the face is free. Brown leather coat with a high collar, dirty white apron with old stains.
14. PLAGUE HOST: the whole head is wrapped in dirty yellowish bandages, with tufts of dark hair sticking out. Only one eye is visible in a dark gap, with a faint amber glint. Thin black veins on the little skin that shows. Ragged brown hood lying around the neck, a small, cracked clay jar on a cord.
15. NECROMANCER: deep, pointed, dark violet hood with torn edges. Inside the hood there is only blackness with two faint violet glints. A necklace of small bones and a dull pendant. The most threatening of all.

POSE AND EXPRESSION
- Every bust: head, neck, shoulders and upper chest, three-quarter view, facing RIGHT.
- Upright, calm posture. Neutral, serious expression, mouth closed. No smile, no shout, no fear, no anger. (The words in the dialogue carry the emotion.)
- All heads have the same size and sit at the same height in their cells. The hat, hood, wolf head and halo may rise above that, but must stay inside the cell.

STYLE
- The same hand as Image 1: chunky pixel art, visible square pixels, thick near-black outline, muted and dirty colors, gritty texture, grim mood. All 15 portraits use the same pixel size.
- Not a smooth painting, not anime, not a photo. No soft blur.
- Cold, dim light from the upper right, so that the face is the clearest part. The portraits are shown at about 100 to 150 pixels on a nearly black background: keep faces and outer edges readable, never let them sink into black.

LAYOUT RULES (very important)
- Canvas: landscape, 3:2, as large as possible. All 15 cells have exactly the same size.
- Each bust is centered in its own cell and fills about 80% of its height. Clearly empty gaps between all neighbours. Nothing touches or crosses the edge of its cell.
- Every bust ends at the bottom in a straight, horizontal cut across the chest, at the same height in all cells.
- One person per cell. No weapons in front of the face, no raised hands.
- Fully transparent background (real alpha). No grid lines, frames, circles, scenery, shadows, names, numbers, letters or labels.
```

## 결과가 어긋날 때 이어서 보낼 말

| 문제 | 이어서 보낼 문장 |
|---|---|
| 사람 수나 순서가 다름 | `The sheet must have exactly 15 busts in a strict grid of 5 columns and 3 rows, in the same order as Image 1. Redraw the whole sheet in the same style.` |
| 머리나 어깨가 옆 칸과 겹침 | `Keep every portrait identical, but shrink each one to 70% of its cell, so that there is a wide empty gap between all neighbours.` |
| 얼굴 크기가 제각각 | `Keep the characters, but make all 15 heads the same size and place them at the same height in their cells.` |
| 매끈한 일러스트로 나옴 | `Same portraits, but as chunky pixel art exactly like Image 1: visible square pixels, thick near-black outlines, flat muted tones, no smooth shading.` |
| 한 명만 원래 모습과 다름 | `Redraw only row 2, cell 3. Copy the face, headgear, clothes and colors from the same cell of Image 1. Keep all other portraits unchanged.` (줄과 칸 번호를 바꿔 쓴다) |
| 왼쪽을 보는 사람이 있음 | `Every bust must face RIGHT in three-quarter view, like in Image 1. Mirror the ones that face left and keep everything else.` |
| 배경이 투명하지 않음 | `Same image with a fully transparent background (real alpha), without grid lines, frames, letters and shadows.` |
