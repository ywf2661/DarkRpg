# 스킬 이펙트 그림 프롬프트

화약통, 폭발, 쇠뇌의 프롬프트는 `ranged-dealers-prompts.md`에 있다.

25칸짜리 그림 **한 장**으로 1~4스테이지의 기술 연출을 모두 만든다. 첨부: `art/sheets/knight.png`. 저장: `art/sheets/effects.png`. **적용됨 (2026-12-27)**: `python -I tools/slice_effects.py art/sheets/effects.png prototype/sprites/effects.png`로 자르고, 기술과 그림의 짝은 `prototype/autobattle.html`의 `FXART`·`FXOWN`에 적는다.

움직임(날아감, 커짐, 사라짐, 흔들림)과 빛 번짐은 게임이 만든다. 그림은 칸마다 한 장면이면 된다.

| 칸 | 이름 | 쓰는 곳 |
|---|---|---|
| 1줄 1칸 | 화살 | 궁수, 해골궁수, 잔가지꾼 |
| 1줄 2칸 | 저주 | 강령술사, 속삭임, 통곡, 석판, 기도, 어릿광대 |
| 1줄 3칸 | 성광 | 사제 |
| 1줄 4칸 | 금화 | 도박사 |
| 1줄 5칸 | 불씨 | 등불지기 |
| 2줄 1칸 | 역병 포자 | 역병숙주 |
| 2줄 2칸 | 바늘과 실 | 인형수집가 잭 |
| 2줄 3칸 | 깃털 | 울부짖는 깃털비 |
| 2줄 4칸 | 얼음 조각 | 얼어붙은 외침 |
| 2줄 5칸 | 갈고리 | 갈고리 사냥꾼, 갈고리병, 간병인 |
| 3줄 1칸 | 베기 | 기본 공격, 할퀴기 |
| 3줄 2칸 | 피의 일격 | 피의 맹세자 |
| 3줄 3칸 | 처형 | 사형집행인 |
| 3줄 4칸 | 찌르기 | 창병, 초병, 결투가 |
| 3줄 5칸 | 둔기 | 기사, 위병, 간병인 |
| 4줄 1칸 | 내리찍기 | 굴착꾼 |
| 4줄 2칸 | 저주 맞음 | 저주에 맞은 자리 |
| 4줄 3칸 | 역병 터짐 | 역병 피해, 전염 |
| 4줄 4칸 | 얼음 터짐 | 얼어붙은 외침에 맞은 자리 |
| 4줄 5칸 | 가위질 | 넝쿨진 칼날꽃 |
| 5줄 1칸 | 빛기둥 | 성광에 맞은 자리 |
| 5줄 2칸 | 치유 | 치유, 정화, 꿰매기 |
| 5줄 3칸 | 외침 | 경적, 도발, 앙코르 |
| 5줄 4칸 | 거미줄 | 숲망꾼 |
| 5줄 5칸 | 빗장 | 가두기, 감금 |

응수 자세는 「베기」를, 서약을 어긴 벌은 「저주」를 색만 바꿔 다시 쓴다.

```text
Create ONE sprite sheet with 25 separate visual effects for a 2D dark-fantasy pixel-art game, arranged in a strict grid of 5 columns and 5 rows.

REFERENCE
- Image 1 (a character of this game): copy ONLY its rendering style: chunky pixel art, visible square pixels, thick near-black outline, muted colors, gritty texture. Do NOT draw this character or any other person, hand or creature.

THE 25 EFFECTS, left to right, top to bottom. One effect per cell, exactly in this order.
Row 1
1. ARROW: one iron-tipped arrow flying to the right, with a very short pale speed trail.
2. CURSE BOLT: a dark violet wisp like a smoky flame, thick head on the right, ragged tail on the left. No face.
3. HOLY BOLT: a compact ivory-gold spark of light with a pointed head on the right and a short tail.
4. COIN: one old, thick gold coin seen at an angle, with two small glints touching it.
5. EMBER: a small orange lantern flame flying to the right, with a few sparks attached to its tail.
Row 2
6. SPORES: a lumpy, dull yellow-green clump of spores drifting to the right, a few smaller spores touching its tail.
7. NEEDLE: one long, rusty sewing needle pointing to the right, trailing a short curl of dull red thread.
8. FEATHERS: three torn slate-grey feathers flying to the right like darts, close together and overlapping.
9. ICE SHARD: one jagged, pale blue shard of ice pointing to the right, with two small splinters touching it.
10. HOOK: one big, rusty iron hook at the right end of a short, straight piece of chain with four links. Horizontal.
Row 3
11. SLASH: one clean, pale steel-white crescent sword slash, bulging to the right.
12. BLOOD SLASH: a rough, dark red crescent slash with ragged edges and a few thick drops attached.
13. EXECUTION: one huge, heavy, vertical axe cut coming down, crimson with a near-black core. The biggest and thickest cut on the sheet.
14. THRUST: a long, thin, horizontal spear thrust, a sharp white point on the right and a tapering streak on the left.
15. BLUNT HIT: a short, spiky, bone-white impact star with a few stone chips attached.
Row 4
16. GROUND SLAM: a low, wide burst of broken floor stones and brown dust thrown up from a flat bottom edge, seen from the side.
17. CURSE BURST: a violet smoke burst with curling, thorn-like tips.
18. PLAGUE BURST: dull yellow-green bubbles swelling and popping, joined in one cluster.
19. FROST BURST: a crown of jagged, pale blue ice crystals growing outward from the center.
20. SHEARS: two crossing, curved, rusty steel cuts that close like garden shears, meeting in the center.
Row 5
21. LIGHT COLUMN: a tall, narrow, ivory-gold column of light, brightest at the bottom, using the full height of its cell.
22. HEALING: a loose ring of rising ivory and pale mint sparks, like small drifting petals of light. No plus sign.
23. SHOUT: three thick, curved, brass-gold sound waves, one behind the other, opening to the right.
24. WEB: one round, torn, dirty-white spider web seen from the front.
25. BOLT: a heavy door bolt of dark wood and rusty iron, slammed shut across two iron brackets. Horizontal.

STYLE
- All effects come from the same hand: the same pixel size, the same dark outline, the same grim, muted mood. Colors are a little stronger than on the character, but never neon.
- Draw light and smoke as solid pixel shapes in two or three flat tones. No soft blur, no airbrush glow, no lens flare. The game adds glow and movement itself.
- Every effect must be recognizable at 64 pixels: one clear silhouette, not many tiny particles.

LAYOUT RULES (very important)
- Canvas: square, 1:1, as large as possible. All 25 cells have exactly the same size.
- Each effect sits in the center of its own cell and fills about 70% of it. Wide, empty gaps on all sides. No effect touches or crosses the edge of its cell.
- Effects 1 to 15 fly or strike toward the RIGHT.
- Each effect is one connected shape, or pieces that touch each other. Nothing drifts into a neighbouring cell.
- Fully transparent background (real alpha). No grid lines, frames, numbers, letters, labels, shadows or ground.
```

| 문제 | 이어서 보낼 문장 |
|---|---|
| 칸이 밀리거나 개수가 다름 | `The sheet must have exactly 25 effects in a strict 5 x 5 grid of equal cells, in the order of my list. Redraw the whole sheet with the same style and put one effect in the center of each cell.` |
| 옆 칸과 겹침 | `Keep every effect identical, but shrink each one to 60% of its cell, so that there is a wide empty gap between all neighbours.` |
| 한 칸만 마음에 안 듦 | `Keep all other cells exactly as they are. Redraw only the effect in row 3, column 3: a heavier, thicker, vertical axe cut.` |
| 빛이 뿌옇게 번짐 | `Remove all soft glow and blur. Draw light and smoke as solid pixel shapes with two or three flat tones and a dark outline.` |
| 사람이나 손이 그려짐 | `Remove every person, hand and creature. Show only the effects themselves.` |
| 선이나 숫자가 그려짐 | `Same image without grid lines, numbers, letters and frames. Fully transparent background (real alpha).` |
